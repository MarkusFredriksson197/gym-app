export interface Exercise {
  name: string;
  sets: number;
  reps: string; // Can be "6", "6-8", "AMRAP", etc.
  percentage?: number; // 1RM percentage (80, 87.5, etc.)
  notes?: string;
}

export interface WorkoutDay {
  day: number;
  exercises: Exercise[];
}

export interface Week {
  week: number;
  days: WorkoutDay[];
}

export const canditoProgram: Week[] = [
  {
    week: 1,
    days: [
      {
        day: 1,
        exercises: [
          { name: "Squats", sets: 4, reps: "6", percentage: 80 },
          { name: "Deadlift", sets: 2, reps: "6", percentage: 80 }
        ]
      },
      {
        day: 2,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "10", percentage: 50 },
          { name: "Bench Press", sets: 1, reps: "10", percentage: 67.5 },
          { name: "Bench Press", sets: 2, reps: "6", percentage: 75 },
          { name: "Bent Over Row", sets: 2, reps: "10" },
          { name: "Bent Over Row", sets: 1, reps: "8" },
          { name: "Bent Over Row", sets: 1, reps: "6" },
          { name: "Overhead Press", sets: 2, reps: "12" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 2, reps: "12" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" }
        ]
      },
      {
        day: 4,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "10", percentage: 50 },
          { name: "Bench Press", sets: 1, reps: "10", percentage: 67.5 },
          { name: "Bench Press", sets: 1, reps: "8", percentage: 75 },
          { name: "Bench Press", sets: 1, reps: "6", percentage: 77.5 },
          { name: "Bent Over Row", sets: 2, reps: "10" },
          { name: "Bent Over Row", sets: 1, reps: "8" },
          { name: "Bent Over Row", sets: 1, reps: "6" },
          { name: "Overhead Press", sets: 2, reps: "12" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 2, reps: "12" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" }
        ]
      },
      {
        day: 5,
        exercises: [
          { name: "Squats", sets: 4, reps: "8", percentage: 70 },
          { name: "Deadlift", sets: 2, reps: "8", percentage: 70 }
        ]
      },
      {
        day: 6,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "AMRAP", percentage: 80 },
          { name: "Bent Over Row", sets: 2, reps: "10" },
          { name: "Bent Over Row", sets: 1, reps: "8" },
          { name: "Bent Over Row", sets: 1, reps: "6" },
          { name: "Overhead Press", sets: 2, reps: "12" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 2, reps: "12" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" }
        ]
      }
    ]
  },
  {
    week: 2,
    days: [
      {
        day: 1,
        exercises: [
          { name: "Squats", sets: 1, reps: "10", percentage: 80 },
          { name: "Squats", sets: 5, reps: "3" },
          { name: "Deadlift Variation", sets: 3, reps: "8" }
        ]
      },
      {
        day: 2,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "10", percentage: 72.5 },
          { name: "Bench Press", sets: 1, reps: "8", percentage: 77.5 },
          { name: "Bench Press", sets: 1, reps: "6-8", percentage: 82.5 },
          { name: "Bent Over Row", sets: 1, reps: "10" },
          { name: "Bent Over Row", sets: 2, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "6" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 1, reps: "6" }
        ]
      },
      {
        day: 4,
        exercises: [
          { name: "Squats", sets: 1, reps: "10", percentage: 82.5 },
          { name: "Squats", sets: 10, reps: "3" },
          { name: "Deadlift Variation", sets: 3, reps: "8" }
        ]
      },
      {
        day: 5,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "10", percentage: 72.5 },
          { name: "Bench Press", sets: 1, reps: "8", percentage: 77.5 },
          { name: "Bench Press", sets: 1, reps: "6-8", percentage: 82.5 },
          { name: "Bent Over Row", sets: 1, reps: "10" },
          { name: "Bent Over Row", sets: 2, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "6" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 1, reps: "6" }
        ]
      },
      {
        day: 7,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "AMRAP", percentage: 77.5 },
          { name: "Bent Over Row", sets: 1, reps: "10" },
          { name: "Bent Over Row", sets: 2, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Overhead Press", sets: 1, reps: "6" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 1, reps: "6" }
        ]
      }
    ]
  },
  {
    week: 3,
    days: [
      {
        day: 1,
        exercises: [
          { name: "Squats", sets: 3, reps: "4-6", percentage: 85 },
          { name: "Deadlift", sets: 2, reps: "3-6", percentage: 87.5 }
        ]
      },
      {
        day: 3,
        exercises: [
          { name: "Bench Press", sets: 3, reps: "4-6", percentage: 85 },
          { name: "Bent Over Row", sets: 3, reps: "6" },
          { name: "Overhead Press", sets: 3, reps: "6" },
          { name: "Pull Down", sets: 3, reps: "6" }
        ]
      },
      {
        day: 5,
        exercises: [
          { name: "Squats", sets: 1, reps: "4-6", percentage: 87.5 },
          { name: "Deadlift Variation", sets: 1, reps: "8" }
        ]
      },
      {
        day: 6,
        exercises: [
          { name: "Bench Press", sets: 3, reps: "4-6", percentage: 87.5 },
          { name: "Bent Over Row", sets: 3, reps: "6" },
          { name: "Overhead Press", sets: 3, reps: "6" },
          { name: "Pull Down", sets: 3, reps: "6" }
        ]
      }
    ]
  },
  {
    week: 4,
    days: [
      {
        day: 1,
        exercises: [
          { name: "Squats", sets: 1, reps: "3", percentage: 87.5 },
          { name: "Squats", sets: 1, reps: "3", percentage: 90 },
          { name: "Squats", sets: 1, reps: "3", percentage: 92.5 },
          { name: "Deadlift Variation", sets: 2, reps: "6" }
        ]
      },
      {
        day: 2,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "3", percentage: 86 },
          { name: "Bench Press", sets: 1, reps: "3", percentage: 88 },
          { name: "Bench Press", sets: 1, reps: "3", percentage: 90 },
          { name: "Bent Over Row", sets: 2, reps: "10" },
          { name: "Bent Over Row", sets: 1, reps: "8" },
          { name: "Bent Over Row", sets: 1, reps: "6" },
          { name: "Overhead Press", sets: 2, reps: "12" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 2, reps: "12" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" }
        ]
      },
      {
        day: 4,
        exercises: [
          { name: "Squats", sets: 1, reps: "3", percentage: 92.5 },
          { name: "Squats", sets: 1, reps: "1-2", percentage: 95 },
          { name: "Deadlift", sets: 1, reps: "3", percentage: 92.5 },
          { name: "Deadlift", sets: 1, reps: "1-2", percentage: 95 }
        ]
      },
      {
        day: 5,
        exercises: [
          { name: "Bench Press", sets: 1, reps: "3", percentage: 87.5 },
          { name: "Bench Press", sets: 1, reps: "3", percentage: 90 },
          { name: "Bench Press", sets: 1, reps: "3", percentage: 95 },
          { name: "Bent Over Row", sets: 2, reps: "10" },
          { name: "Bent Over Row", sets: 1, reps: "8" },
          { name: "Bent Over Row", sets: 1, reps: "6" },
          { name: "Overhead Press", sets: 2, reps: "12" },
          { name: "Overhead Press", sets: 1, reps: "10" },
          { name: "Overhead Press", sets: 1, reps: "8" },
          { name: "Pull Down", sets: 2, reps: "12" },
          { name: "Pull Down", sets: 1, reps: "10" },
          { name: "Pull Down", sets: 1, reps: "8" }
        ]
      }
    ]
  }
];

export const exerciseTypes = ["Squats", "Deadlift", "Bench Press"] as const;
export type ExerciseType = typeof exerciseTypes[number];