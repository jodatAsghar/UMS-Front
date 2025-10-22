interface MonthlyData {
  Year: number;
  Month: number;
  RunningPlanned: number;
  RunningActual: number | null;
  // forecast?: number | null;
}

interface TransformedData {
  label: string[];
  planned: (number | null)[];
  actual: (number | null)[];
  // forecast: (number | null)[];
  currentDate: string;
}

export default function transformToChartData(
  data: MonthlyData[],
  currentYear: number,
  currentMonth: number
): TransformedData {
  // Sort data chronologically
  const sortedData = [...data].sort((a, b) => {
    if (a.Year !== b.Year) return a.Year - b.Year;
    return a.Month - b.Month;
  });

  // Initialize result arrays
  const result: TransformedData = {
    label: [],
    planned: [],
    actual: [],
    // forecast: [],
    currentDate: ''
  };

  // Month names for formatting
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Process each data point
  sortedData.forEach(item => {
    const monthName = monthNames[item.Month - 1]; // Months are 1-12
    const label = `${monthName} ${item.Year}`;

    result.label.push(label);
    result.planned.push(item.RunningPlanned);
    result.actual.push(item.RunningActual);
    // result.forecast.push(item.forecast ?? null);

    // Set current date marker
    if (item.Year === currentYear && item.Month === currentMonth) {
      result.currentDate = label;
    }
  });

  return result;
}

export interface FinancialDataPoint {
  year: number;
  month: number;
  [key: string]: number; // Dynamic properties like actual, planned, forecast, etc.
}

export interface ChartDataset {
  label: string;
  data: number[];
  color: string;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

// Predefined color palette
const CHART_COLORS = [
  '#4e79a7', // Blue
  '#f28e2b', // Orange
  '#e15759', // Red
  '#76b7b2', // Teal
  '#59a14f', // Green
  '#edc948', // Yellow
  '#b07aa1', // Purple
  '#ff9da7', // Pink
  '#9c755f', // Brown
  '#bab0ac'  // Gray
];

export function transformToChartData01(
  points: FinancialDataPoint[],
  metrics: string[] = ['planned', 'actual'] // Default metrics
): ChartData {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Create labels (e.g. "Jan 2024")
  const labels = points.map(point =>
    `${monthNames[point.month - 1]} ${point.year}`
  );

  // Create datasets for each metric
  const datasets = metrics.map((metric, index) => {
    return {
      label: metric.charAt(0).toUpperCase() + metric.slice(1), // Capitalize
      data: points.map(point => point[metric] || 0), // Handle missing data
      color: CHART_COLORS[index % CHART_COLORS.length] // Cycle through colors
    };
  });

  return {
    labels,
    datasets
  };
}



export function transformServiceDataToChartData(complaintData: any[], keyToCheck: string): any {
  const chartData: any = {
    labels: [],
    values: []
  };

  let total  = 0 ;
  let completed = 0;


  complaintData.forEach(item => {
     chartData.labels.push(item.statusName);
    chartData.values.push(item.count);
   total = total+ item.count;
   completed = completed + ((item.statusName == keyToCheck) ? item.count : 0);
   
  });



  return { "donut": chartData, completed: completed , total : total };
}

export function combineSuggestionComplaint(data1: any, data2: any): any {
  const chartData: any = {
    labels: [...data1.labels], // Start with first dataset's labels
    values: [...data1.values]  // Start with first dataset's values
  };

  // Process second dataset
  data2.labels.forEach((label: string, index: number) => {
    const existingIndex = chartData.labels.indexOf(label);
    if (existingIndex !== -1) {
      // Label exists, add to the value
      chartData.values[existingIndex] += data2.values[index];
    } else {
      // New label, add to both arrays
      chartData.labels.push(label);
      chartData.values.push(data2.values[index]);
    }
  });

  // Calculate totals (if needed)
  const total = chartData.values.reduce((sum: number, val: number) => sum + val, 0);
  const completedIndex = chartData.labels.indexOf("Completed");
  const completed = completedIndex !== -1 ? chartData.values[completedIndex] : 0;

  return { 
    donut: chartData, 
    completed: completed, 
    total: total 
  };
}