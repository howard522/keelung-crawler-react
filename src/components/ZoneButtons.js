import React from 'react';

function ZoneButtons({ zones, activeZone, onZoneClick }) {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
      {zones.map(zone => (
        <button
          key={zone}
          type="button"
          className={`btn ${
            activeZone === zone ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => onZoneClick(zone)}
        >
          {zone}
        </button>
      ))}
    </div>
  );
}

export default ZoneButtons;
