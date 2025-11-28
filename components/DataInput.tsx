import React, { useState } from 'react';
import { Upload, FileText, Play, Link, Loader2 } from 'lucide-react';
import { SAMPLE_DATA } from '../services/analysisService';
import { QuestionData } from '../types';

interface DataInputProps {
  onDataLoaded: (data: QuestionData[]) => void;
}

const DataInput: React.FC<DataInputProps> = ({ onDataLoaded }) => {
  const [jsonInput, setJsonInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validateAndLoad = (data: any) => {
      if (!Array.isArray(data)) {
        throw new Error("Data must be an array of questions.");
      }
      // Simple check for first item
      if (data.length > 0 && (!data[0].topic || !data[0].status)) {
        throw new Error("Missing required fields (topic, status) in data.");
      }
      onDataLoaded(data);
  };

  const handleJsonParse = () => {
    try {
      if (!jsonInput.trim()) {
        setError("Please enter JSON data.");
        return;
      }
      const parsed = JSON.parse(jsonInput);
      validateAndLoad(parsed);
    } catch (e: any) {
      setError(e.message || "Invalid JSON format. Please check your syntax.");
    }
  };

  const handleUrlFetch = async () => {
    if (!urlInput.trim()) {
        setError("Please enter a valid URL.");
        return;
    }
    setLoading(true);
    setError(null);
    try {
        const response = await fetch(urlInput);
        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.statusText}`);
        }
        const data = await response.json();
        validateAndLoad(data);
    } catch (e: any) {
        setError(`Error fetching URL: ${e.message}. Note: CORS policies often block direct browser requests to external APIs. Try pasting the JSON directly if this fails.`);
    } finally {
        setLoading(false);
    }
  };

  const loadSample = () => {
    onDataLoaded(SAMPLE_DATA);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">Import Mock Data</h2>
        <p className="text-slate-500">Load your exam performance to unlock strategic insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* JSON Paste Section */}
        <div className="space-y-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                <FileText size={18} /> Paste JSON
            </h3>
            <textarea
                value={jsonInput}
                onChange={(e) => {
                    setJsonInput(e.target.value);
                    setError(null);
                }}
                className="w-full h-48 p-3 font-mono text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                placeholder='[ { "id": "1", "section": "QA(SA)", "topic": "Algebra", ... } ]'
            />
            <button
                onClick={handleJsonParse}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
                Analyze JSON
            </button>
        </div>

        {/* URL Fetch Section */}
        <div className="space-y-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                <Link size={18} /> Fetch from URL
            </h3>
            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 mb-2">
                Paste a link to a raw JSON file (e.g., from GitHub Gist or your LMS API).
            </div>
            <input 
                type="url"
                value={urlInput}
                onChange={(e) => {
                    setUrlInput(e.target.value);
                    setError(null);
                }}
                placeholder="https://api.example.com/my-result.json"
                className="w-full p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <button
                onClick={handleUrlFetch}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
                Fetch Data
            </button>
             <button
                onClick={loadSample}
                className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
                <Play size={18} />
                Load Sample Data
            </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm flex items-start gap-2">
            <span className="font-bold">Error:</span> {error}
        </div>
      )}

      <div className="text-center pt-4 border-t border-slate-100">
        <p className="text-xs text-slate-400">
            Ensure your JSON array contains: <code className="bg-slate-100 px-1 rounded">section</code>, <code className="bg-slate-100 px-1 rounded">topic</code>, <code className="bg-slate-100 px-1 rounded">difficulty</code>, <code className="bg-slate-100 px-1 rounded">status</code>.
        </p>
      </div>
    </div>
  );
};

export default DataInput;