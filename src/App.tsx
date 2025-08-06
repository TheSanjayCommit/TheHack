import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, TrendingUp, Users, Eye, Settings, BarChart3, Activity } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EntityList from './components/EntityList';
import RiskAnalysis from './components/RiskAnalysis';
import Recommendations from './components/Recommendations';
import Patterns from './components/Patterns';
import { generateMockData, Entity, RiskPattern, Recommendation } from './utils/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [entities, setEntities] = useState<Entity[]>([]);
  const [patterns, setPatterns] = useState<RiskPattern[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const data = generateMockData();
    setEntities(data.entities);
    setPatterns(data.patterns);
    setRecommendations(data.recommendations);
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      const updatedData = generateMockData();
      setEntities(updatedData.entities);
      setLastUpdate(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'entities', label: 'Entities', icon: Users },
    { id: 'analysis', label: 'Risk Analysis', icon: TrendingUp },
    { id: 'patterns', label: 'Patterns', icon: Eye },
    { id: 'recommendations', label: 'Recommendations', icon: Settings }
  ];

  const highRiskCount = entities.filter(e => e.riskScore >= 35).length;
  const mediumRiskCount = entities.filter(e => e.riskScore >= 20 && e.riskScore < 35).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CyberGuard Intelligence</h1>
                <p className="text-sm text-gray-600">Predictive Risk Scoring Assessment</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Activity className="h-4 w-4" />
                <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
              </div>
              <div className="flex space-x-2">
                {highRiskCount > 0 && (
                  <div className="flex items-center bg-red-50 text-red-700 px-3 py-1 rounded-full">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{highRiskCount} High Risk</span>
                  </div>
                )}
                {mediumRiskCount > 0 && (
                  <div className="flex items-center bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{mediumRiskCount} Medium Risk</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex space-x-8 border-b border-gray-200 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="animate-fadeIn">
          {activeTab === 'dashboard' && (
            <Dashboard entities={entities} patterns={patterns} recommendations={recommendations} />
          )}
          {activeTab === 'entities' && (
            <EntityList entities={entities} />
          )}
          {activeTab === 'analysis' && (
            <RiskAnalysis entities={entities} />
          )}
          {activeTab === 'patterns' && (
            <Patterns patterns={patterns} />
          )}
          {activeTab === 'recommendations' && (
            <Recommendations recommendations={recommendations} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;