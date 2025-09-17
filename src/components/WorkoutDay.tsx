import React from 'react';
import { WorkoutDay as WorkoutDayType } from '../data/canditoProgram';
import { UserMaxes, ExerciseLog } from '../types';
import ExerciseCard from './ExerciseCard';
import './WorkoutDay.css';

interface WorkoutDayProps {
  workoutDay: WorkoutDayType;
  week: number;
  userMaxes: UserMaxes;
  existingLogs: ExerciseLog[];
  onLogExercise: (log: Omit<ExerciseLog, 'id' | 'sessionId'>) => void;
}

const WorkoutDay: React.FC<WorkoutDayProps> = ({
  workoutDay,
  week,
  userMaxes,
  existingLogs,
  onLogExercise
}) => {
  const renderExerciseSets = () => {
    const exerciseSets: React.ReactElement[] = [];
    let setId = 0;

    workoutDay.exercises.forEach((exercise, exerciseIndex) => {
      for (let setNum = 1; setNum <= exercise.sets; setNum++) {
        setId++;
        const existingLog = existingLogs.find(log =>
          log.exerciseName === exercise.name && log.setNumber === setNum
        );

        exerciseSets.push(
          <ExerciseCard
            key={`${exerciseIndex}-${setNum}-${setId}`}
            exercise={exercise}
            setNumber={setNum}
            userMaxes={userMaxes}
            onSetComplete={(weight, reps) => {
              const getExerciseMax = (exerciseName: string): number => {
                switch (exerciseName.toLowerCase()) {
                  case 'squats':
                    return userMaxes.squats;
                  case 'deadlift':
                    return userMaxes.deadlift;
                  case 'bench press':
                    return userMaxes.benchPress;
                  default:
                    return 0;
                }
              };

              onLogExercise({
                exerciseName: exercise.name,
                setNumber: setNum,
                targetReps: exercise.reps,
                actualReps: reps,
                targetWeight: exercise.percentage ? Math.round((getExerciseMax(exercise.name) * exercise.percentage) / 100) : weight,
                actualWeight: weight,
                completed: true
              });
            }}
            isCompleted={!!existingLog}
          />
        );
      }
    });

    return exerciseSets;
  };

  const totalSets = workoutDay.exercises.reduce((total, exercise) => total + exercise.sets, 0);
  const completedSets = existingLogs.filter(log => log.completed).length;

  return (
    <div className="workout-day">
      <div className="workout-header">
        <h2>Week {week}, Day {workoutDay.day}</h2>
        <div className="progress-indicator">
          <span>{completedSets} / {totalSets} sets</span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(completedSets / totalSets) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="exercise-list">
        {renderExerciseSets()}
      </div>

      {completedSets === totalSets && (
        <div className="workout-complete">
          🎉 Workout Complete! Great job!
        </div>
      )}
    </div>
  );
};

export default WorkoutDay;