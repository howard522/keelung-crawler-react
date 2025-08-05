import React, { useState, useEffect } from 'react';
import ZoneButtons from './components/ZoneButtons';
import SightCards from './components/SightCards';

const zones = ["七堵", "中山", "中正", "仁愛", "安樂", "信義", "暖暖"];
const apiBase = "http://localhost:8080/SightAPI?zone=";

function App() {
  const [activeZone, setActiveZone] = useState(zones[0]);
  const [sights, setSights] = useState([]);

  useEffect(() => {
    fetch(apiBase + encodeURIComponent(activeZone))
      .then(res => res.json())
      .then(data => setSights(data))
      .catch(err => console.error(err));
  }, [activeZone]);

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">基隆市景點</h1>
      <ZoneButtons
        zones={zones}
        activeZone={activeZone}
        onZoneClick={setActiveZone}
      />
      <SightCards sights={sights} />
    </div>
  );
}

export default App;
