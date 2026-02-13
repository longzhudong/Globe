import React, { useEffect, useState, useRef, useMemo } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';
import * as d3 from 'd3';
import { fetchGeoJsonData } from '../services/mockData';
import { GeoFeatureProperties, VisualizationMode } from '../types';

interface EconomicGlobeProps {
  onHover: (data: GeoFeatureProperties | null) => void;
  mode: VisualizationMode;
}

const EconomicGlobe: React.FC<EconomicGlobeProps> = ({ onHover, mode }) => {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [countries, setCountries] = useState<any>({ features: [] });
  const [hoveredPolygon, setHoveredPolygon] = useState<GeoFeatureProperties | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Color scale for Total Nominal GDP (Plasma: Purple -> Yellow)
  const colorScaleGdp = useMemo(() => 
    d3.scaleSequential(d3.interpolatePlasma).domain([0, 28]), 
  []);

  // Color scale for GDP PPP (Magma: Dark -> Orange/Yellow)
  const colorScalePpp = useMemo(() => 
    d3.scaleSequential(d3.interpolateMagma).domain([0, 36]), 
  []);

  // Color scale for GDP Per Capita (Viridis: Purple -> Green -> Yellow)
  // Adjusted domain to 0 -> 90k
  const colorScaleCapita = useMemo(() => 
    d3.scaleSequential(d3.interpolateViridis).domain([0, 90000]), 
  []);

  // Resize Observer to handle embedding in iframes or divs
  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({ width, height });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    fetchGeoJsonData().then(data => {
      setCountries(data);
    });
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      globeEl.current.pointOfView({ altitude: 2.5 });
    }
  }, []);

  // Interaction handlers
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handlePolygonHover = (polygon: any | null) => {
    setHoveredPolygon(polygon ? polygon.properties : null);
    onHover(polygon ? polygon.properties : null);
    
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = !polygon;
    }
  };

  // Dynamic Accessors
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getAltitude = (d: any) => {
    switch(mode) {
        case 'total': return d.properties.altitudeGdp;
        case 'ppp': return d.properties.altitudePpp;
        case 'perCapita': return d.properties.altitudeCapita;
        default: return 0.01;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getColor = (d: any) => {
    if (d === hoveredPolygon) return '#ffffff';
    if (!d.properties.economyData) return '#374151'; // No data color

    switch(mode) {
        case 'total': return colorScaleGdp(d.properties.economyData.gdpTrillion);
        case 'ppp': return colorScalePpp(d.properties.economyData.gdpPppTrillion);
        case 'perCapita': return colorScaleCapita(d.properties.economyData.gdpPerCapita);
        default: return '#374151';
    }
  };

  const getAtmosphereColor = () => {
    switch(mode) {
        case 'total': return "#3b82f6"; // Blue
        case 'ppp': return "#f59e0b"; // Amber/Orange
        case 'perCapita': return "#10b981"; // Green
    }
  }

  return (
    <div ref={containerRef} className="w-full h-full cursor-move bg-black">
      {dimensions.width > 0 && (
        <Globe
          ref={globeEl}
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          
          polygonsData={countries.features}
          polygonAltitude={getAltitude}
          polygonCapColor={getColor}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          polygonSideColor={(d: any) => {
               const baseColor = getColor(d);
               if (baseColor === '#ffffff') return 'rgba(255, 255, 255, 0.5)';
               if (baseColor === '#374151') return 'rgba(55, 65, 81, 0.5)';
               
               const c = d3.color(baseColor as string);
               return c ? c.darker(0.6).toString() : '#000';
          }}
          polygonStrokeColor={() => '#111'}
          
          onPolygonHover={handlePolygonHover}
          polygonsTransitionDuration={400} // Smooth transition between modes
          
          atmosphereColor={getAtmosphereColor()}
          atmosphereAltitude={0.15}
        />
      )}
    </div>
  );
};

export default EconomicGlobe;