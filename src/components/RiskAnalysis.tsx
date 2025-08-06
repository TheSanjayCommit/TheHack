import React, { useState } from 'react';
import { TrendingUp, BarChart3, Activity, AlertCircle } from 'lucide-react';
import { Entity } from '../utils/mockData';

interface RiskAnalysisProps {
  entities: Entity[];
}

const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ entities }) => {
  const [timeRange, setTimeRange] = useState('7d');

  // Generate trend data
  const generateTrendData = () => {
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const baseRisk = Math.random() * 15 + 20;
      data.push({
        date: date.toISOString().split('T')[0],
        averageRisk: Math.round(baseRisk + Math.sin(i * 0.3) * 5),
        highRiskCount: Math.floor(Math.random() * 8) + 2,
        totalIncidents: Math.floor(Math.random() * 5) + 1
      });
    }
    return data;
  };

  const trendData = generateTrendData();
  const maxRisk = Math.max(...trendData.map(d => d.averageRisk));

  // Risk score distribution
  const riskBuckets = [
    { range: '0-10', count: entities.filter(e => e.riskScore <= 10).length, color: 'bg-green-500' },
    { range: '11-20', count: entities.filter(e => e.riskScore > 10 && e.riskScore <= 20).length, color: 'bg-green-400' },
    { range: '21-30', count: entities.filter(e => e.riskScore > 20 && e.riskScore <= 30).length, color: 'bg-yellow-400' },
    { range: '31-40', count: entities.filter(e => e.riskScore > 30 && e.riskScore <= 40).length, color: 'bg-orange-500' },
    { range: '41-50', count: entities.filter(e => e.riskScore > 40).length, color: 'bg-red-500' }
  ];

  const maxCount = Math.max(...riskBuckets.map(b => b.count));

  // Top risk factors
  const riskFactors = [
    { factor: 'Unusual Login Times', impact: 85, entities: 23 },
    { factor: 'Data Access Anomalies', impact: 78, entities: 18 },
    { factor: 'Network Behavior Changes', impact: 72, entities: 15 },
    { factor: 'Privilege Escalation', impact: 90, entities: 8 },
    { factor: 'File Access Patterns', impact: 65, entities: 31 },
    { factor: 'Email Anomalies', impact: 58, entities: 12 }
  ];

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Risk Analysis</h2>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Trend Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Risk Score Trend</h3>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-2">
            {trendData.slice(-7).map((data, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="text-xs text-gray-500 w-16">
                  {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(data.averageRisk / maxRisk) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700 w-8">{data.averageRisk}</span>
                <span className="text-xs text-red-600 w-12">
                  {data.highRiskCount} high
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Risk Score Distribution</h3>
            <BarChart3 className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-3">
            {riskBuckets.map((bucket, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 w-12">{bucket.range}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div
                    className={`${bucket.color} h-4 rounded-full transition-all duration-300`}
                    style={{ width: `${maxCount > 0 ? (bucket.count / maxCount) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700 w-8">{bucket.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Factors Analysis */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Risk Factors</h3>
          <AlertCircle className="h-5 w-5 text-orange-600" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {riskFactors.map((factor, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors duration-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-900">{factor.factor}</h4>
                <span className="text-xs text-gray-500">{factor.entities} entities</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">Risk Impact</span>
                  <span className="font-medium text-gray-900">{factor.impact}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      factor.impact >= 80 ? 'bg-red-500' : 
                      factor.impact >= 70 ? 'bg-orange-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${factor.impact}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ML Model Insights */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Machine Learning Insights</h3>
          <Activity className="h-5 w-5 text-purple-600" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <h4 className="text-sm font-medium text-purple-900 mb-2">Isolation Forest</h4>
            <p className="text-xs text-purple-700 mb-3">Anomaly detection accuracy</p>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-purple-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full w-4/5"></div>
              </div>
              <span className="text-sm font-bold text-purple-900">87%</span>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Random Forest</h4>
            <p className="text-xs text-blue-700 mb-3">Risk prediction confidence</p>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
              <span className="text-sm font-bold text-blue-900">92%</span>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h4 className="text-sm font-medium text-green-900 mb-2">False Positives</h4>
            <p className="text-xs text-green-700 mb-3">Reduction over time</p>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-green-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full w-3/4"></div>
              </div>
              <span className="text-sm font-bold text-green-900">-23%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;