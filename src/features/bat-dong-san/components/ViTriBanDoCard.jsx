import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PinIcon } from '../../../components/Icons';
import {
  OSM_ATTRIBUTION,
  OSM_TILE_URL,
  PINNED_MAP_ZOOM,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsViewUrl,
  createRealiaPinIcon,
  hasValidCoordinates,
} from '../utils/mapLinks';
import styles from './ViTriBanDoCard.module.css';

function createPopupElement(diaChi, googleMapsUrl) {
  const container = document.createElement('div');
  container.className = styles.popupContent;

  const addressEl = document.createElement('p');
  addressEl.className = styles.popupAddress;
  addressEl.textContent = diaChi || 'Vị trí bất động sản';
  container.appendChild(addressEl);

  if (googleMapsUrl) {
    const linkEl = document.createElement('a');
    linkEl.className = styles.popupLink;
    linkEl.href = googleMapsUrl;
    linkEl.target = '_blank';
    linkEl.rel = 'noopener noreferrer';
    linkEl.textContent = 'Mở Google Maps';
    container.appendChild(linkEl);
  }

  return container;
}

export default function ViTriBanDoCard({ batDongSan }) {
  const mapContainerRef = useRef(null);
  const viDo = batDongSan?.viDo;
  const kinhDo = batDongSan?.kinhDo;
  const diaChi = batDongSan?.diaChi;
  const hasCoords = hasValidCoordinates(viDo, kinhDo);

  const viewUrl = buildGoogleMapsViewUrl({ viDo, kinhDo, diaChi });
  const directionsUrl = buildGoogleMapsDirectionsUrl({ viDo, kinhDo, diaChi });

  useEffect(() => {
    if (!hasCoords || !mapContainerRef.current) {
      return undefined;
    }

    const lat = Number(viDo);
    const lng = Number(kinhDo);
    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: PINNED_MAP_ZOOM,
      scrollWheelZoom: false,
    });

    L.tileLayer(OSM_TILE_URL, {
      attribution: OSM_ATTRIBUTION,
    }).addTo(map);

    const marker = L.marker([lat, lng], {
      icon: createRealiaPinIcon(L),
    }).addTo(map);

    marker.bindPopup(createPopupElement(diaChi, viewUrl));

    return () => {
      map.remove();
    };
  }, [hasCoords, viDo, kinhDo, diaChi, viewUrl]);

  return (
    <section className={styles.card} aria-labelledby="vi-tri-ban-do">
      <div className={styles.header}>
        <h2 id="vi-tri-ban-do" className={styles.title}>
          Vị trí trên bản đồ
        </h2>
        {diaChi && (
          <p className={styles.address}>
            <PinIcon size={16} className={styles.pinIcon} />
            <span>{diaChi}</span>
          </p>
        )}
      </div>

      {hasCoords ? (
        <>
          <div
            ref={mapContainerRef}
            className={styles.mapContainer}
            aria-label="Bản đồ vị trí bất động sản"
          />
          <div className={styles.actions}>
            {viewUrl && (
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryLink}
              >
                Mở Google Maps
              </a>
            )}
            {directionsUrl && (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLink}
              >
                Chỉ đường
              </a>
            )}
          </div>
        </>
      ) : (
        <>
          <p className={styles.fallbackNote}>Tin đăng chưa có tọa độ ghim trên bản đồ.</p>
          {viewUrl && (
            <div className={styles.actions}>
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLink}
              >
                Tìm địa chỉ trên Google Maps
              </a>
            </div>
          )}
        </>
      )}
    </section>
  );
}
