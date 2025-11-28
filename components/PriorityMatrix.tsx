import React from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Cell, ReferenceLine, Label } from 'recharts';
import { TopicPerformance } from '../types';

interface PriorityMatrixProps {
  data: TopicPerformance[];
}

const PriorityMatrix: React.FC<PriorityMatrixProps> = ({ data }) => {
  const COLORS = {
    'Critical': '#ef4444', // Red-500
    'Maintain': '#22c55e', // Green-500
    'Low Yield': '#94a3b8', // Slate-400
    'Bonus': '#3b82f6', // Blue-500
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded text-sm">
          <p className="font-bold text-slate-800">{d.topic}</p>
          <p className="text-slate-600">Type: <span style={{color: COLORS[d.quadrant as keyof typeof COLORS]}} className="font-semibold">{d.quadrant}</span></p>
          <p className="text-slate-600">Accuracy: {d.accuracy.toFixed(1)}%</p>
          <p className="text-slate-600">Weightage: {d.historicalWeightage}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800">Strategic Priority Matrix</h3>
        <p className="text-sm text-slate-500">Maps your accuracy against 5-year IPMAT historical trends.</p>
      </div>
      
      <div className="h-[400px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <XAxis 
              type="number" 
              dataKey="accuracy" 
              name="Accuracy" 
              unit="%" 
              domain={[0, 100]} 
              label={{ value: 'Your Accuracy', position: 'bottom', offset: 0 }}
            />
            <YAxis 
              type="number" 
              dataKey="historicalWeightage" 
              name="Weightage" 
              unit="%" 
              domain={[0, 50]} 
              label={{ value: 'Exam Weightage (Hist.)', angle: -90, position: 'insideLeft' }}
            />
            <ZAxis type="number" dataKey="totalQuestions" range={[60, 400]} name="Questions" />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            
            {/* Quadrant Dividers */}
            <ReferenceLine x={70} stroke="#cbd5e1" strokeDasharray="3 3">
                <Label value="High Accuracy Zone" position="insideTopRight" fill="#94a3b8" fontSize={12} />
            </ReferenceLine>
            <ReferenceLine y={15} stroke="#cbd5e1" strokeDasharray="3 3">
                <Label value="High Weightage Zone" position="insideTopRight" fill="#94a3b8" fontSize={12} />
            </ReferenceLine>

            <Scatter name="Topics" data={data} fill="#8884d8">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.quadrant]} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>

        {/* Quadrant Labels Overlay (Absolute positioning for visual aid) */}
        <div className="absolute top-4 left-16 text-xs font-bold text-red-500 opacity-50">CRITICAL</div>
        <div className="absolute top-4 right-8 text-xs font-bold text-green-600 opacity-50">MAINTAIN</div>
        <div className="absolute bottom-12 left-16 text-xs font-bold text-slate-400 opacity-50">LOW YIELD</div>
        <div className="absolute bottom-12 right-8 text-xs font-bold text-blue-500 opacity-50">BONUS</div>
      </div>

      <div className="flex flex-wrap gap-4 mt-4 justify-center">
        {Object.entries(COLORS).map(([key, color]) => (
          <div key={key} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
            <span className="text-sm text-slate-600">{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriorityMatrix;
