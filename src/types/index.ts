export interface UserMaxes {
  squats: number;
  deadlift: number;
  benchPress: number;
}

export interface WorkoutSession {
  id: string;
  date: string;
  week: number;
  day: number;
  completed: boolean;
  exerciseLogs: ExerciseLog[];
}

export interface ExerciseLog {
  id: string;
  sessionId: string;
  exerciseName: string;
  setNumber: number;
  targetReps: string;
  actualReps: number;
  targetWeight: number;
  actualWeight: number;
  completed: boolean;
}

export interface AppState {
  currentWeek: number;
  currentDay: number;
  userMaxes: UserMaxes;
  workoutSessions: WorkoutSession[];
  isSetupComplete: boolean;
}