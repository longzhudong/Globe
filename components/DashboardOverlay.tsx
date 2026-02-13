import React from 'react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { GeoFeatureProperties, ChartDataPoint, VisualizationMode } from '../types';

interface DashboardOverlayProps {
  selectedCountry: GeoFeatureProperties | null;
  mode: VisualizationMode;
  setMode: (mode: VisualizationMode) => void;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']; // Blue, Green, Amber, Red

const DashboardOverlay: React.FC<DashboardOverlayProps> = ({ selectedCountry, mode, setMode }) => {
  const economy = selectedCountry?.economyData;

  const data: ChartDataPoint[] = economy ? [
    { name: 'Consumption', value: economy.composition.consumption, fill: COLORS[0] },
    { name: 'Investment', value: economy.composition.investment, fill: COLORS[1] },
    { name: 'Gov. Spending', value: economy.composition.government, fill: COLORS[2] },
    { name: 'Net Exports', value: economy.composition.netExports, fill: COLORS[3] },
  ] : [];

  const chartData = data.map(d => ({...d, value: Math.abs(d.value)}));

  const getGradient = () => {
    switch(mode) {
        case 'total': return 'linear-gradient(90deg, #0d0887 0%, #cc4778 50%, #f0f921 100%)'; // Plasma
        case 'ppp': return 'linear-gradient(90deg, #000004 0%, #b63679 50%, #fcfdbf 100%)'; // Magma
        case 'perCapita': return 'linear-gradient(90deg, #440154 0%, #21918c 50%, #fde725 100%)'; // Viridis
        default: return '';
    }
  }

  const getMaxValueLabel = () => {
    switch(mode) {
        case 'total': return "$28T+";
        case 'ppp': return "$35T+";
        case 'perCapita': return "$100k+";
        default: return "";
    }
  }

  const getDescription = () => {
      switch(mode) {
          case 'total': return "Height represents Total Nominal GDP (Trillions USD).";
          case 'ppp': return "Height represents GDP based on Purchasing Power Parity (Int$ Trillions).";
          case 'perCapita': return "Height represents GDP Per Capita (Nominal USD), showing standard of living.";
          default: return "";
      }
  }

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-6">
      
      {/* Header / Control Panel */}
      <div className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/10 rounded-xl p-6 max-w-md animate-fade-in shadow-2xl flex flex-col gap-4">
        <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
            <span className={
                mode === 'total' ? "text-blue-500" : 
                mode === 'ppp' ? "text-amber-500" :
                "text-emerald-500"
            }>Global</span> EconVis 3D
            </h1>
            <p className="text-gray-400 mt-2 text-sm leading-relaxed">
            {getDescription()}
            </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-gray-800/50 p-1 rounded-lg border border-white/5">
            <button 
                onClick={() => setMode('total')}
                className={`flex-1 py-2 text-xs font-medium rounded-md transition-all duration-200 ${
                    mode === 'total' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
                Nominal
            </button>
            <button 
                onClick={() => setMode('ppp')}
                className={`flex-1 py-2 text-xs font-medium rounded-md transition-all duration-200 ${
                    mode === 'ppp' 
                    ? 'bg-amber-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
                PPP Adj.
            </button>
            <button 
                onClick={() => setMode('perCapita')}
                className={`flex-1 py-2 text-xs font-medium rounded-md transition-all duration-200 ${
                    mode === 'perCapita' 
                    ? 'bg-emerald-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
                Per Capita
            </button>
        </div>
        
        {/* Legend for Height */}
        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Low</span>
            <span>{getMaxValueLabel()}</span>
          </div>
          <div 
            className="h-3 w-full rounded-full"
            style={{ background: getGradient() }}
          ></div>
        </div>
      </div>

      {/* Detail Panel */}
      {economy ? (
        <div className="pointer-events-auto self-end bg-slate-900/90 backdrop-blur-lg border border-slate-700/50 rounded-xl p-6 w-full max-w-sm shadow-2xl transition-all duration-300 transform translate-y-0 opacity-100">
          <div className="flex items-baseline justify-between mb-4 border-b border-slate-700 pb-2">
            <h2 className="text-2xl font-bold text-white truncate pr-2">{economy.name}</h2>
            <div className="text-right">
                <span className={`font-mono text-lg block ${mode === 'total' ? 'text-blue-400 font-bold' : 'text-gray-400'}`}>
                    ${economy.gdpTrillion.toFixed(2)}T <span className="text-xs text-gray-500">Nom</span>
                </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className={`bg-slate-800/50 p-3 rounded-lg border ${mode === 'ppp' ? 'border-amber-500/30' : 'border-transparent'}`}>
              <span className="text-xs text-gray-400 uppercase block">GDP PPP</span>
              <span className={`font-mono ${mode === 'ppp' ? 'text-amber-400 font-bold' : 'text-white'}`}>
                ${economy.gdpPppTrillion.toFixed(2)}T
              </span>
            </div>
            <div className={`bg-slate-800/50 p-3 rounded-lg border ${mode === 'perCapita' ? 'border-emerald-500/30' : 'border-transparent'}`}>
              <span className="text-xs text-gray-400 uppercase block">Per Capita</span>
              <span className={`font-mono ${mode === 'perCapita' ? 'text-emerald-400 font-bold' : 'text-white'}`}>
                ${economy.gdpPerCapita.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="h-48 w-full relative">
            <h3 className="text-xs text-gray-400 uppercase absolute top-0 left-0">GDP Composition</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value: number, name: string) => [`${value}%`, name]}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend 
                    layout="vertical" 
                    verticalAlign="middle" 
                    align="right"
                    iconSize={8}
                    wrapperStyle={{ fontSize: '10px', color: '#94a3b8' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none pr-16">
              <span className="text-white/20 text-xs font-bold">GDP</span>
            </div>
          </div>
          
          <div className="mt-2 text-xs text-gray-500 text-center italic">
            *Net exports may be negative
          </div>

        </div>
      ) : (
        <div className="pointer-events-auto self-end bg-slate-900/50 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4 w-full max-w-sm opacity-60">
            <p className="text-gray-400 text-sm text-center">Hover over a country to see economic details.</p>
        </div>
      )}

      <div className="absolute bottom-6 left-6 pointer-events-none">
        <div className="text-white/30 text-xs">
          <p>Source: IMF/World Bank Estimates (Approx 2023)</p>
          <p>Tip: Left click to rotate, scroll to zoom.</p>
        </div>
      </div>

    </div>
  );
};

export default DashboardOverlay;