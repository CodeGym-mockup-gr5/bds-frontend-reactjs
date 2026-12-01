import { ArrowUpRightIcon, PinIcon } from '../../../components/Icons';
import blockStyles from './DetailBlock.module.css';
import styles from './ViTriBanDo.module.css';

const MAP_ZOOM = 15;
const MAP_EMBED_URL = 'https://maps.google.com/maps';
const MAP_SEARCH_URL = 'https://www.google.com/maps/search/';

export default function ViTriBanDo({ diaChi }) {
  const address = diaChi?.trim();
  if (!address) {
    return null;
  }

  const query = encodeURIComponent(address);
  const embedUrl = `${MAP_EMBED_URL}?q=${query}&z=${MAP_ZOOM}&output=embed`;
  const openUrl = `${MAP_SEARCH_URL}?api=1&query=${query}`;

  return (
    <section className={blockStyles.block} aria-labelledby="vi-tri-ban-do">
      <div className={styles.header}>
        <h2 id="vi-tri-ban-do" className={blockStyles.title}>
          Vị trí
        </h2>
        <a className={styles.openLink} href={openUrl} target="_blank" rel="noopener noreferrer">
          Mở trong Google Maps
          <ArrowUpRightIcon size={16} />
        </a>
      </div>

      <p className={styles.address}>
        <PinIcon size={16} className={styles.pin} />
        <span>{address}</span>
      </p>

      <div className={styles.mapFrame}>
        <iframe
          className={styles.map}
          title={`Bản đồ vị trí ${address}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <p className={styles.note}>
        Vị trí trên bản đồ được xác định theo địa chỉ nên có thể chưa chính xác tuyệt đối.
      </p>
    </section>
  );
}
