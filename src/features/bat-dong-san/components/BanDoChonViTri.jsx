import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AlertIcon, PinIcon } from '../../../components/Icons';
import {
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
  OSM_ATTRIBUTION,
  OSM_TILE_URL,
  PINNED_MAP_ZOOM,
  createRealiaPinIcon,
  geocodeAddress,
  hasValidCoordinates,
  roundCoordinate,
} from '../utils/mapLinks';
import styles from './BanDoChonViTri.module.css';

export default function BanDoChonViTri({
  diaChi = '',
  viDo = null,
  kinhDo = null,
  error = '',
  disabled = false,
  onChangeCoordinates,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const abortControllerRef = useRef(null);
  const onChangeRef = useRef(onChangeCoordinates);
  const disabledRef = useRef(disabled);
  const hasCoords = hasValidCoordinates(viDo, kinhDo);
  const [isSearching, setIsSearching] = useState(false);
  const [searchStatus, setSearchStatus] = useState('');

  useEffect(() => {
    onChangeRef.current = onChangeCoordinates;
  }, [onChangeCoordinates]);

  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  useEffect(() => {
    if (!mapContainerRef.current) return undefined;

    const initialCenter = hasValidCoordinates(viDo, kinhDo)
      ? [Number(viDo), Number(kinhDo)]
      : DEFAULT_MAP_CENTER;
    const initialZoom = hasValidCoordinates(viDo, kinhDo) ? PINNED_MAP_ZOOM : DEFAULT_MAP_ZOOM;

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      scrollWheelZoom: false,
    });

    L.tileLayer(OSM_TILE_URL, {
      attribution: OSM_ATTRIBUTION,
    }).addTo(map);

    map.on('click', (event) => {
      if (disabledRef.current || !onChangeRef.current) return;
      setSearchStatus('');
      onChangeRef.current(roundCoordinate(event.latlng.lat), roundCoordinate(event.latlng.lng));
    });

    mapInstanceRef.current = map;

    return () => {
      abortControllerRef.current?.abort();
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
    // Khởi tạo map một lần; cập nhật marker thực hiện ở effect bên dưới
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (!hasCoords) {
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }
      return;
    }

    const latLng = [Number(viDo), Number(kinhDo)];
    if (!markerRef.current) {
      const marker = L.marker(latLng, {
        icon: createRealiaPinIcon(L),
        draggable: !disabled,
      }).addTo(map);

      marker.on('dragend', () => {
        if (disabledRef.current || !onChangeRef.current) return;
        const pos = marker.getLatLng();
        setSearchStatus('');
        onChangeRef.current(roundCoordinate(pos.lat), roundCoordinate(pos.lng));
      });

      markerRef.current = marker;
    } else {
      markerRef.current.setLatLng(latLng);
      if (markerRef.current.dragging) {
        if (disabled) {
          markerRef.current.dragging.disable();
        } else {
          markerRef.current.dragging.enable();
        }
      }
    }
  }, [hasCoords, viDo, kinhDo, disabled]);

  const handleFindByAddress = async () => {
    if (disabled || isSearching || !String(diaChi).trim()) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsSearching(true);
    setSearchStatus('');

    try {
      const result = await geocodeAddress(diaChi, { signal: controller.signal });
      if (!result) {
        setSearchStatus(
          'Không tìm thấy tọa độ cho địa chỉ này. Bạn có thể bấm trực tiếp trên bản đồ để ghim vị trí.',
        );
        return;
      }

      onChangeCoordinates?.(result.viDo, result.kinhDo);
      mapInstanceRef.current?.setView([result.viDo, result.kinhDo], PINNED_MAP_ZOOM);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setSearchStatus(
          'Không thể tra cứu địa chỉ lúc này. Bạn có thể bấm trực tiếp trên bản đồ để ghim vị trí.',
        );
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearPin = () => {
    if (disabled) return;
    setSearchStatus('');
    onChangeCoordinates?.(null, null);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerRow}>
        <span className={styles.label}>Ghim vị trí trên bản đồ (không bắt buộc)</span>
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.actionButton}
            disabled={disabled || isSearching || !String(diaChi).trim()}
            onClick={handleFindByAddress}
          >
            <PinIcon size={14} />
            <span>{isSearching ? 'Đang tìm...' : 'Tìm theo địa chỉ'}</span>
          </button>
          {hasCoords && (
            <button
              type="button"
              className={styles.clearButton}
              disabled={disabled}
              onClick={handleClearPin}
            >
              Xóa ghim
            </button>
          )}
        </div>
      </div>

      <div
        ref={mapContainerRef}
        className={`${styles.mapBox} ${error ? styles.mapBoxError : ''}`}
        aria-label="Chọn vị trí bất động sản trên bản đồ"
        data-invalid={error ? 'true' : undefined}
      />

      <p className={styles.coordsCaption}>
        {hasCoords
          ? `Vĩ độ: ${viDo} · Kinh độ: ${kinhDo} (có thể kéo ghim để tinh chỉnh)`
          : 'Bấm lên bản đồ để ghim vị trí hoặc nhập địa chỉ rồi bấm "Tìm theo địa chỉ".'}
      </p>

      {searchStatus && (
        <p className={styles.statusText} role="status">
          {searchStatus}
        </p>
      )}

      {error && (
        <p className={styles.errorCaption} role="alert">
          <AlertIcon size={14} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
