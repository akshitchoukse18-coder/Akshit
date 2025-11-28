import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { HISTORICAL_DATA } from '../services/historicalData';

const TrendAnalysis: React.FC = () => {
  // Transform data for Recharts: Array of { year: '2019', Arithmetic: 14, Algebra: 9... }
  const years = ['2019', '2020', '2021', '2022', '2023', '2024'];
  
  const chartData = years.map(year => {
    const point: any = { year };
    HISTORICAL_DATA.forEach(h => {
        // Only include major topics to keep chart clean
        if (h.avgWeightage > 10) {
            point[h.topic] = h.yearlyTrend[year] || 0;
        }
    });
    return point;
  });

  const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800">5-Year Topic Trends (IPMAT Indore)</h3>
        <p className="text-sm text-slate-500">Number of questions per topic from 2019 to 2024.</p>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="year" stroke="#64748b" />
            <YAxis stroke="#64748b" label={{ value: 'Questions', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
            />
            <Legend verticalAlign="top" height={36}/>
            {HISTORICAL_DATA.filter(h => h.avgWeightage > 10).map((topic, index) => (
                <Line 
                    key={topic.topic}
                    type="monotone" 
                    dataKey={topic.topic} 
                    stroke={COLORS[index % COLORS.length]} 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 p-4 bg-slate-50 rounded-lg text-sm text-slate-600">
        <p><strong>Insight:</strong> Notice the consistent high weightage of Arithmetic and Reading Comprehension. These are non-negotiable for a high score.</p>
      </div>
    </div>
  );
};

export default TrendAnalysis;