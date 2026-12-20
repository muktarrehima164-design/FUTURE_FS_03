import { BUSINESS, DEMO_NOTES } from '../../utils/constants.js';

function MapEmbed() {
  return (
    <div className="card-surface p-4">
      <h5 className="mb-3">Find Us</h5>
      <p className="text-muted-custom mb-3">
        We are located near Kemissie Secondary School in Kemissie.
      </p>
      <div className="ratio ratio-16x9 rounded overflow-hidden border">
        <iframe
          title="Teqwa location map (demo)"
          src={BUSINESS.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="placeholder-note mt-2 mb-0">{DEMO_NOTES.map}</p>
    </div>
  );
}

export default MapEmbed;
