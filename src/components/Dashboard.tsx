import React from 'react';
import { AlertTriangle, Shield, TrendingUp, Users, Activity, Eye, Target } from 'lucide-react';
import { Entity, RiskPattern, Recommendation } from '../utils/mockData';

interface DashboardProps {
  entities: Entity[];
  patterns: RiskPattern[];
  recommendations: Recommendation[];
}

const Dashboard: React.FC<DashboardProps> = ({ entities, patterns, recommendations }) => {
  const highRiskEntities = entities.filter(e => e.riskScore >= 35);
  const mediumRiskEntities = entities.filter(e => e.riskScore >= 20 && e.riskScore < 35);
  const lowRiskEntities = entities.filter(e => e.riskScore < 20);
  
  const averageRiskScore = entities.length > 0 
    ? Math.round(entities.reduce((sum, e) => sum + e.riskScore, 0) / entities.length)
    : 0;

  const criticalPatterns = patterns.filter(p => p.severity === 'Critical');
  const urgentRecommendations = recommendations.filter(r => r.priority === 'High');

  const riskDistribution = [
    { label: 'High Risk', count: highRiskEntities.length, color: 'bg-red-500', percentage: (highRiskEntities.length / entities.length) * 100 },
    { label: 'Medium Risk', count: mediumRiskEntities.length, color: 'bg-yellow-500', percentage: (mediumRiskEntities.length / entities.length) * 100 },
    { label: 'Low Risk', count: lowRiskEntities.length, color: 'bg-green-500', percentage: (lowRiskEntities.length / entities.length) * 100 }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Entities</p>
              <p className="text-2xl font-bold text-gray-900">{entities.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">High Risk</p>
              <p className="text-2xl font-bold text-gray-900">{highRiskEntities.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Risk Score</p>
              <p className="text-2xl font-bold text-gray-900">{averageRiskScore}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Critical Patterns</p>
              <p className="text-2xl font-bold text-gray-900">{criticalPatterns.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
          <div className="space-y-4">
            {riskDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold text-gray-900 w-8">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent High-Risk Entities */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">High-Risk Entities</h3>
          <div className="space-y-3">
            {highRiskEntities.slice(0, 5).map((entity) => (
              <div key={entity.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-500 w-2 h-2 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{entity.name}</p>
                    <p className="text-xs text-gray-600">{entity.type} • {entity.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-red-600">{entity.riskScore}</span>
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Critical Patterns */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical Risk Patterns</h3>
          <div className="space-y-3">
            {criticalPatterns.slice(0, 4).map((pattern) => (
              <div key={pattern.id} className="p-3 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors duration-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{pattern.name}</h4>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                    {pattern.severity}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{pattern.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Impact: {pattern.impact}</span>
                  <span>Confidence: {pattern.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgent Recommendations */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Urgent Recommendations</h3>
          <div className="space-y-3">
            {urgentRecommendations.slice(0, 4).map((rec) => (
              <div key={rec.id} className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{rec.title}</h4>
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                    {rec.priority}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{rec.description}</p>
                <div className="text-xs text-gray-500">
                  Category: {rec.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;