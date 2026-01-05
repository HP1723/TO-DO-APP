export interface TimeConfig {
  hours: string;
  minutes: string;
  period: 'AM' | 'PM';
}

export interface TaskDetails {
  reminder: boolean;
  time?: TimeConfig;
}

export interface Task {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
  hasTime: boolean;
  details?: TaskDetails;
}
