import React, { useState, useEffect } from 'react';
import DataInput from './components/DataInput';
import Dashboard from './components/Dashboard';
import { QuestionData } from './types';
import { BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [mockData, setMockData] = useState<QuestionData[] | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ipmat_mock_data');
    if (saved) {
      try {
        setMockData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data");
      }
    }
  }, []);

  const handleDataLoaded = (data: QuestionData[]) => {
    setMockData(data);
    localStorage.setItem('ipmat_mock_data', JSON.stringify(data));
  };

  const handleReset = () => {
    setMockData(null);
    localStorage.removeItem('ipmat_mock_data');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <BarChart3 size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">IPMAT<span className="text-blue-600">Analyzer</span></span>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Strategic Exam Analytics
          </div>
        </div>
      </header>

      <main className="py-8">
        {!mockData ? (
          <DataInput onDataLoaded={handleDataLoaded} />
        ) : (
          <Dashboard data={mockData} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} IPMAT Analyzer. Optimized for Indore Exam Pattern.
        </div>
      </footer>
    </div>
  );
};

export default App;
