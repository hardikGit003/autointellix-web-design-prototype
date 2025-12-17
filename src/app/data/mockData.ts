// Mock data for AutoIntelliX system

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  mileage: number;
  riskScore: number;
  status: 'healthy' | 'warning' | 'critical';
  lastService: string;
  nextService: string;
  owner?: string;
}

export interface SensorMetric {
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  threshold: number;
}

export interface PredictedIssue {
  component: string;
  probability: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  estimatedDays: number;
  description: string;
}

export interface ServiceRecord {
  id: string;
  type: 'recommended' | 'scheduled' | 'completed';
  service: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  estimatedCost: number;
  aiRecommended?: boolean;
}

export interface Alert {
  id: string;
  vehicleId: string;
  vehicle: string;
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  probability: number;
  timestamp: string;
  acknowledged: boolean;
}

export interface MaintenanceHistory {
  id: string;
  date: string;
  service: string;
  cost: number;
  mileage: number;
  notes: string;
}

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    make: 'Tesla',
    model: 'Model 3',
    year: 2022,
    vin: '5YJ3E1EA1KF234567',
    licensePlate: 'ABC-1234',
    mileage: 24500,
    riskScore: 15,
    status: 'healthy',
    lastService: '2024-11-15',
    nextService: '2025-02-15',
    owner: 'John Smith'
  },
  {
    id: 'v2',
    make: 'BMW',
    model: 'X5',
    year: 2021,
    vin: '5UXCR6C0XM9K12345',
    licensePlate: 'XYZ-5678',
    mileage: 48200,
    riskScore: 62,
    status: 'warning',
    lastService: '2024-10-20',
    nextService: '2025-01-20',
    owner: 'Sarah Johnson'
  },
  {
    id: 'v3',
    make: 'Toyota',
    model: 'Camry',
    year: 2020,
    vin: '4T1B11HK5LU234567',
    licensePlate: 'DEF-9012',
    mileage: 65800,
    riskScore: 89,
    status: 'critical',
    lastService: '2024-09-10',
    nextService: '2024-12-10',
    owner: 'Michael Chen'
  },
  {
    id: 'v4',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    vin: 'WDD2050761F234567',
    licensePlate: 'GHI-3456',
    mileage: 12300,
    riskScore: 8,
    status: 'healthy',
    lastService: '2024-12-01',
    nextService: '2025-03-01',
    owner: 'Emily Davis'
  }
];

export const mockSensorMetrics: SensorMetric[] = [
  { name: 'Engine Temperature', value: 92, unit: '°C', status: 'normal', threshold: 110 },
  { name: 'Oil Pressure', value: 45, unit: 'PSI', status: 'normal', threshold: 30 },
  { name: 'Battery Voltage', value: 12.8, unit: 'V', status: 'normal', threshold: 11.5 },
  { name: 'Brake Fluid Level', value: 78, unit: '%', status: 'warning', threshold: 50 },
  { name: 'Tire Pressure FL', value: 32, unit: 'PSI', status: 'normal', threshold: 28 },
  { name: 'Coolant Level', value: 55, unit: '%', status: 'warning', threshold: 40 },
];

export const mockPredictedIssues: PredictedIssue[] = [
  {
    component: 'Brake Pads',
    probability: 87,
    severity: 'high',
    estimatedDays: 14,
    description: 'Front brake pads showing accelerated wear pattern'
  },
  {
    component: 'Transmission Fluid',
    probability: 62,
    severity: 'medium',
    estimatedDays: 45,
    description: 'Fluid degradation detected, replacement recommended'
  },
  {
    component: 'Air Filter',
    probability: 45,
    severity: 'low',
    estimatedDays: 60,
    description: 'Reduced airflow efficiency detected'
  }
];

export const mockServices: ServiceRecord[] = [
  {
    id: 's1',
    type: 'recommended',
    service: 'Brake Pad Replacement',
    description: 'Replace front brake pads',
    dueDate: '2024-12-31',
    priority: 'high',
    estimatedCost: 350,
    aiRecommended: true
  },
  {
    id: 's2',
    type: 'scheduled',
    service: 'Oil Change',
    description: 'Synthetic oil change with filter replacement',
    dueDate: '2025-01-15',
    priority: 'medium',
    estimatedCost: 89
  },
  {
    id: 's3',
    type: 'recommended',
    service: 'Coolant System Flush',
    description: 'Complete coolant system inspection and flush',
    dueDate: '2025-01-20',
    priority: 'medium',
    estimatedCost: 195,
    aiRecommended: true
  }
];

export const mockAlerts: Alert[] = [
  {
    id: 'a1',
    vehicleId: 'v2',
    vehicle: '2021 BMW X5',
    severity: 'critical',
    title: 'Brake System Alert',
    description: 'Front brake pads critically worn - immediate service required',
    probability: 94,
    timestamp: '2024-12-17T08:30:00',
    acknowledged: false
  },
  {
    id: 'a2',
    vehicleId: 'v3',
    vehicle: '2020 Toyota Camry',
    severity: 'warning',
    title: 'Engine Performance Degradation',
    description: 'Slight decrease in fuel efficiency detected',
    probability: 78,
    timestamp: '2024-12-17T07:15:00',
    acknowledged: false
  },
  {
    id: 'a3',
    vehicleId: 'v2',
    vehicle: '2021 BMW X5',
    severity: 'warning',
    title: 'Coolant Level Low',
    description: 'Coolant level below recommended threshold',
    probability: 68,
    timestamp: '2024-12-16T14:20:00',
    acknowledged: true
  },
  {
    id: 'a4',
    vehicleId: 'v1',
    vehicle: '2022 Tesla Model 3',
    severity: 'info',
    title: 'Scheduled Maintenance Due',
    description: 'Regular maintenance check recommended within 30 days',
    probability: 100,
    timestamp: '2024-12-15T09:00:00',
    acknowledged: true
  }
];

export const mockMaintenanceHistory: MaintenanceHistory[] = [
  {
    id: 'h1',
    date: '2024-11-15',
    service: 'Oil Change',
    cost: 89,
    mileage: 24000,
    notes: 'Synthetic oil, filter replaced'
  },
  {
    id: 'h2',
    date: '2024-08-20',
    service: 'Tire Rotation',
    cost: 45,
    mileage: 21000,
    notes: 'All tires rotated, pressure checked'
  },
  {
    id: 'h3',
    date: '2024-05-10',
    service: 'Brake Inspection',
    cost: 0,
    mileage: 18500,
    notes: 'Complimentary inspection, no issues found'
  },
  {
    id: 'h4',
    date: '2024-02-15',
    service: 'Annual Service',
    cost: 425,
    mileage: 15200,
    notes: 'Full inspection, air filter replaced, coolant topped up'
  }
];

export const mockFleetKPIs = {
  totalVehicles: 247,
  healthyVehicles: 189,
  warningVehicles: 42,
  criticalVehicles: 16,
  avgRiskScore: 28,
  predictedFailures: 23,
  maintenanceSavings: 145000,
  uptime: 96.8
};

export const mockAgentSteps = [
  {
    id: 1,
    phase: 'Detection',
    status: 'completed',
    title: 'Anomaly Detected',
    description: 'Sensor data analysis identified brake pad wear anomaly in Vehicle BMW X5 (VIN: 5UXCR6C0XM9K12345)',
    timestamp: '2024-12-17T08:30:15',
    confidence: 94
  },
  {
    id: 2,
    phase: 'Diagnosis',
    status: 'completed',
    title: 'Root Cause Analysis',
    description: 'AI model determined front brake pads are 87% worn. Predicted failure in 14 days based on usage patterns.',
    timestamp: '2024-12-17T08:30:47',
    confidence: 89
  },
  {
    id: 3,
    phase: 'Engagement',
    status: 'completed',
    title: 'Owner Notification',
    description: 'Alert sent to vehicle owner Sarah Johnson via email and mobile app with severity: CRITICAL',
    timestamp: '2024-12-17T08:31:02',
    confidence: 100
  },
  {
    id: 4,
    phase: 'Scheduling',
    status: 'in-progress',
    title: 'Service Appointment',
    description: 'Analyzing service center availability and owner calendar for optimal appointment slot...',
    timestamp: '2024-12-17T08:31:15',
    confidence: 78
  }
];

export const mockRCAInsights = [
  {
    manufacturer: 'BMW',
    issue: 'Brake Pad Premature Wear',
    affectedModels: ['X5', 'X3', '5 Series'],
    occurrences: 47,
    avgMileage: 42000,
    recommendation: 'Review brake pad supplier quality standards'
  },
  {
    manufacturer: 'Toyota',
    issue: 'Transmission Fluid Degradation',
    affectedModels: ['Camry', 'RAV4'],
    occurrences: 28,
    avgMileage: 58000,
    recommendation: 'Update fluid change interval guidelines'
  }
];
