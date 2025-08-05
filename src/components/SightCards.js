import React from 'react';

function SightCards({ sights }) {
  return (
    <div className="row g-4">
      {sights.map((sight, idx) => (
        <div key={idx} className="col-12 col-md-4">
          <div className="card h-100">
            <img
              src={sight.photoURL}
              className="card-img-top"
              alt={sight.sightName}
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{sight.sightName}</h5>
              <h6 className="card-subtitle mb-2 text-muted">
                {sight.category}
              </h6>
              <button
                className="btn btn-sm btn-primary mt-auto"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${idx}`}
                aria-expanded="false"
                aria-controls={`collapse${idx}`}
              >
                顯示詳細
              </button>
              <div className="collapse mt-3" id={`collapse${idx}`}>
                <p>{sight.description}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    sight.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link"
                >
                  地址：{sight.address}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SightCards;
