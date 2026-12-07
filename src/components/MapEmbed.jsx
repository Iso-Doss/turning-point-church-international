import { CHURCH } from '../content.js';

// Carte Google Maps intégrée (sans clé d'API) à partir des coordonnées du site.
export default function MapEmbed({ geo, title, className = '', interactive = true }) {
  const coords = geo === 'lome' ? CHURCH.links.geoLome : CHURCH.links.geoCotonou;
  if (!coords) return null;
  return (
    <iframe
      className={`map-embed ${className}`}
      title={title}
      src={`https://maps.google.com/maps?q=${coords}&z=16&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      tabIndex={interactive ? 0 : -1}
      style={interactive ? undefined : { pointerEvents: 'none' }}
    />
  );
}
