import React, { useState } from 'react';
import EconomicGlobe from './components/EconomicGlobe';
import DashboardOverlay from './components/DashboardOverlay';
import { GeoFeatureProperties, VisualizationMode } from './types';

const App: React.FC = () => {
  const [hoveredCountry, setHoveredCountry] = useState<GeoFeatureProperties | null>(null);
  const [mode, setMode] = useState<VisualizationMode>('total');

  return (
    <div className="relative w-full h-full bg-black overflow-hidden font-sans">
      {/* 3D Layer */}
      <div className="absolute inset-0 z-0">
        <EconomicGlobe onHover={setHoveredCountry} mode={mode} />
      </div>

      {/* UI Overlay Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <DashboardOverlay 
          selectedCountry={hoveredCountry} 
          mode={mode}
          setMode={setMode}
        />
      </div>
    </div>
  );
};

export default App;