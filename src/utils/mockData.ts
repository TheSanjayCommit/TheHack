export interface Entity {
  id: string;
  name: string;
  type: 'User' | 'System' | 'Service';
  department: string;
  riskScore: number;
  lastActivity: string;
  anomalies: string[];
}

export interface RiskPattern {
  id: string;
  name: string;
  description: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  impact: number;
  confidence: number;
  affectedEntities: number;
  lastDetected: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  riskReduction: number;
  createdAt: string;
  expectedImpact: string;
  steps: string[];
}

const departments = ['IT Security', 'Finance', 'HR', 'Operations', 'Development', 'Marketing', 'Sales'];
const anomalyTypes = [
  'Unusual login times', 'Multiple failed logins', 'Data access anomaly', 
  'Network behavior change', 'Privilege escalation', 'File access pattern',
  'Email anomalies', 'USB activity', 'Download patterns', 'VPN usage'
];

const patternCategories = [
  'Access Control', 'Network Security', 'Data Protection', 
  'Behavioral Analysis', 'Authentication', 'Privilege Management'
];

const recommendationCategories = [
  'Access Control', 'Network Security', 'Policy Update', 
  'Monitoring', 'Training', 'Configuration'
];

export function generateMockData() {
  const entities: Entity[] = [];
  const patterns: RiskPattern[] = [];
  const recommendations: Recommendation[] = [];

  // Generate entities
  for (let i = 1; i <= 50; i++) {
    const riskScore = Math.floor(Math.random() * 46) + 5; // 5-50
    const anomalyCount = Math.floor(Math.random() * 4) + 1;
    const selectedAnomalies = [];
    
    for (let j = 0; j < anomalyCount; j++) {
      const randomAnomaly = anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)];
      if (!selectedAnomalies.includes(randomAnomaly)) {
        selectedAnomalies.push(randomAnomaly);
      }
    }

    entities.push({
      id: `ENT-${String(i).padStart(4, '0')}`,
      name: `Entity ${i}`,
      type: ['User', 'System', 'Service'][Math.floor(Math.random() * 3)] as Entity['type'],
      department: departments[Math.floor(Math.random() * departments.length)],
      riskScore,
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      anomalies: selectedAnomalies
    });
  }

  // Generate patterns
  for (let i = 1; i <= 25; i++) {
    const severityOptions = ['Critical', 'High', 'Medium', 'Low'] as const;
    const severity = severityOptions[Math.floor(Math.random() * severityOptions.length)];
    
    patterns.push({
      id: `PAT-${String(i).padStart(4, '0')}`,
      name: `Risk Pattern ${i}`,
      description: `Detected anomalous behavior pattern involving ${anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)].toLowerCase()} across multiple entities.`,
      severity,
      category: patternCategories[Math.floor(Math.random() * patternCategories.length)],
      impact: Math.floor(Math.random() * 10) + 1,
      confidence: Math.floor(Math.random() * 30) + 70,
      affectedEntities: Math.floor(Math.random() * 15) + 1,
      lastDetected: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
    });
  }

  // Generate recommendations
  const recommendationTitles = [
    'Implement Multi-Factor Authentication',
    'Update Firewall Rules',
    'Review Access Permissions',
    'Enable Advanced Logging',
    'Conduct Security Training',
    'Implement Network Segmentation',
    'Update Password Policies',
    'Enable Real-time Monitoring',
    'Review Privileged Accounts',
    'Implement Data Loss Prevention',
    'Update Security Configurations',
    'Enable Behavioral Analytics',
    'Review Network Access',
    'Implement Endpoint Protection',
    'Update Incident Response Plan'
  ];

  for (let i = 1; i <= 20; i++) {
    const priorityOptions = ['High', 'Medium', 'Low'] as const;
    const statusOptions = ['Pending', 'In Progress', 'Completed'] as const;
    const priority = priorityOptions[Math.floor(Math.random() * priorityOptions.length)];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    const title = recommendationTitles[Math.floor(Math.random() * recommendationTitles.length)];
    
    const steps = [
      'Review current configuration settings',
      'Identify affected systems and users',
      'Implement proposed changes in test environment',
      'Validate changes with security team',
      'Deploy to production environment',
      'Monitor for effectiveness and issues'
    ];

    recommendations.push({
      id: `REC-${String(i).padStart(4, '0')}`,
      title,
      description: `Recommendation to enhance security posture by addressing identified vulnerabilities and improving overall risk management.`,
      priority,
      category: recommendationCategories[Math.floor(Math.random() * recommendationCategories.length)],
      status,
      riskReduction: Math.floor(Math.random() * 40) + 10,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      expectedImpact: 'This recommendation will significantly reduce the risk of insider threats and improve overall security posture.',
      steps: steps.slice(0, Math.floor(Math.random() * 4) + 3)
    });
  }

  return { entities, patterns, recommendations };
}