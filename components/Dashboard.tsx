import React, { useState } from 'react';
import { QuestionData, TopicPerformance, ExamStats } from '../types';
import { analyzeExam } from '../services/analysisService';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ReferenceLine } from 'recharts';
import PriorityMatrix from './PriorityMatrix';
import TrendAnalysis from './TrendAnalysis';
import { AlertTriangle, CheckCircle, Target, Zap, Bot, TrendingUp, BookOpen, Clock } from 'lucide-react';
import { generateStrategyAdvice } from '../services/geminiService';

interface DashboardProps {
  data: QuestionData[];
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, onReset }) => {
  const { stats, topicAnalysis } = analyzeExam(data);
  const [activeTab, setActiveTab] = useState<'overview' | 'strategy' | 'trends'>('overview');
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);

  const handleGetAdvice = async () => {
    if (!process.env.API_KEY) {
      setApiKeyMissing(true);
      return;
    }
    setLoadingAi(true);
    try {
      const advice = await generateStrategyAdvice(stats, topicAnalysis);
      setAiAdvice(advice);
    } catch (e) {
      setAiAdvice("Failed to generate advice. Please try again.");
    } finally {
      setLoadingAi(false);
    }
  };

  const COLORS = ['#3b82f6', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analysis Report</h1>
          <p className="text-slate-500">Mock Exam • {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
             <button 
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${activeTab === 'overview' ? 'bg-slate-800 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
             >
                Performance
             </button>
             <button 
                onClick={() => setActiveTab('strategy')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${activeTab === 'strategy' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
             >
                Strategic Gap
             </button>
              <button 
                onClick={() => setActiveTab('trends')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${activeTab === 'trends' ? 'bg-purple-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
             >
                Exam Trends
             </button>
        </div>
        <button onClick={onReset} className="text-sm text-slate-500 hover:text-red-500 underline">
            Upload New Data
        </button>
      </div>

      {activeTab === 'overview' && (
        <>
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Net Score</p>
                            <h3 className="text-3xl font-bold text-slate-900">{stats.totalScore}</h3>
                        </div>
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <Target size={24} />
                        </div>
                    </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Accuracy</p>
                            <h3 className="text-3xl font-bold text-slate-900">{stats.accuracy.toFixed(1)}%</h3>
                        </div>
                        <div className={`p-2 rounded-lg ${stats.accuracy > 80 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                            <CheckCircle size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Silly Mistakes</p>
                            <h3 className="text-3xl font-bold text-red-600">{stats.sillyMistakes}</h3>
                        </div>
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                            <AlertTriangle size={24} />
                        </div>
                    </div>
                    <p className="text-xs text-red-400 mt-1">Easy questions marked wrong</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Attempt Rate</p>
                            <h3 className="text-3xl font-bold text-slate-900">{stats.attemptRate.toFixed(1)}%</h3>
                        </div>
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                            <Zap size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Sectional Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Sectional Performance</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={Object.keys(stats.sectionStats).map(key => ({ name: key, ...stats.sectionStats[key] }))}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" />
                                <Tooltip cursor={{fill: '#f1f5f9'}} />
                                <Legend />
                                <Bar dataKey="score" name="Score" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                                <Bar dataKey="accuracy" name="Accuracy %" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Time Investment (Top Topics)</h3>
                    <div className="h-64 flex items-center justify-center">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={topicAnalysis.slice(0, 5)} // Top 5 topics
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="avgTime"
                                    nameKey="topic"
                                >
                                    {topicAnalysis.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value: number) => `${value.toFixed(0)}s avg`} />
                                <Legend layout="vertical" verticalAlign="middle" align="right" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </>
      )}

      {activeTab === 'trends' && (
          <div className="space-y-6">
              <TrendAnalysis />
              
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-full h-fit text-blue-600">
                      <BookOpen size={24} />
                  </div>
                  <div>
                      <h4 className="font-bold text-blue-900 text-lg">Historical Context (2019-2024)</h4>
                      <p className="text-blue-800 mt-2">
                          IPMAT Indore has consistently favored <strong>Arithmetic</strong> (Time Speed Distance, Time & Work) and <strong>Reading Comprehension</strong>. 
                          Algebra weightage fluctuates but remains critical for high scorers.
                          Geometry questions have become slightly more conceptual in recent years.
                      </p>
                  </div>
              </div>
          </div>
      )}

      {activeTab === 'strategy' && (
          <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Priority Matrix */}
                  <PriorityMatrix data={topicAnalysis} />

                  {/* Gap Analysis Chart */}
                  <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-lg font-bold text-slate-800 mb-2">Strategic Gap Analysis</h3>
                      <p className="text-sm text-slate-500 mb-6">Comparison: Your Attempt Rate vs. Historical Exam Weightage</p>
                      
                      <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart 
                                layout="vertical" 
                                data={topicAnalysis.sort((a,b) => b.historicalWeightage - a.historicalWeightage).slice(0, 8)}
                                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} stroke="#e2e8f0" />
                                <XAxis type="number" domain={[0, 100]} stroke="#64748b" />
                                <YAxis dataKey="topic" type="category" width={120} stroke="#64748b" tick={{fontSize: 12}} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="historicalWeightage" name="Exam Weightage %" fill="#3b82f6" barSize={15