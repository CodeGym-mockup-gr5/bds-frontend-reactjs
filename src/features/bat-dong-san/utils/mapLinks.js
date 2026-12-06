import styles from './mapLinks.module.css';

export const DEFAULT_MAP_CENTER = [16.0544, 108.2022];
export const DEFAULT_MAP_ZOOM = 13;
export const PINNED_MAP_ZOOM = 16;

export const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

const REALIA_PIN_SVG = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40">',
  '<path d="M15 0C6.716 0 0 6.716 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.716 23.284 0 15 0z"',
  ' fill="currentColor" stroke="#FFFFFF" stroke-width="2"/>',
  '<circle cx="15" cy="14" r="5" fill="#FFFFFF"/>',
  '</svg>',
].join('');

export function hasValidCoordinates(viDo, kinhDo) {
  if (viDo === null || viDo === undefined || viDo === '') return false;
  if (kinhDo === null || kinhDo === undefined || kinhDo === '') return false;
  const lat = Number(viDo);
  const lng = Number(kinhDo);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

export function roundCoordinate(value) {
  return Math.round(Number(value) * 1e7) / 1e7;
}

export function buildGoogleMapsViewUrl({ viDo, kinhDo, diaChi }) {
  if (hasValidCoordinates(viDo, kinhDo)) {
    return `https://www.google.com/maps/search/?api=1&query=${Number(viDo)},${Number(kinhDo)}`;
  }
  const address = String(diaChi ?? '').trim();
  if (address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }
  return '';
}

export function buildGoogleMapsDirectionsUrl({ viDo, kinhDo, diaChi }) {
  if (hasValidCoordinates(viDo, kinhDo)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${Number(viDo)},${Number(kinhDo)}`;
  }
  const address = String(diaChi ?? '').trim();
  if (address) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  }
  return '';
}

export function createRealiaPinIcon(L) {
  return L.divIcon({
    className: styles.realiaMapPin,
    html: REALIA_PIN_SVG,
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -36],
  });
}

export async function geocodeAddress(diaChi, { signal } = {}) {
  const trimmed = String(diaChi ?? '').trim();
  if (!trimmed) return null;

  const url =
    `https://nominatim.openstreetmap.org/search?format=json&countrycodes=vn&limit=1&q=` +
    `${encodeURIComponent(trimmed)}`;

  const response = await fetch(url, {
    signal,
    headers: { 'Accept-Language': 'vi' },
  });

  if (!response.ok) {
    throw new Error(`Nominatim request failed with status ${response.status}`);
  }

  const results = await response.json();
  if (!Array.isArray(results) || results.length === 0) {
    return null;
  }

  const first = results[0];
  if (!hasValidCoordinates(first?.lat, first?.lon)) {
    return null;
  }

  return {
    viDo: roundCoordinate(first.lat),
    kinhDo: roundCoordinate(first.lon),
  };
}
