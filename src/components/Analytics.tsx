import React from 'react';
import { WorkoutSession, UserMaxes } from '../types';
import './Analytics.css';

interface AnalyticsProps {
  workoutSessions: WorkoutSession[];
  userMaxes: UserMaxes;
}

const Analytics: React.FC<AnalyticsProps> = ({ workoutSessions, userMaxes }) => {
  const totalSessions = workoutSessions.length;
  const completedSessions = workoutSessions.filter(session => session.completed).length;
  const totalSets = workoutSessions.reduce((total, session) => total + session.exerciseLogs.length, 0);
  const completedSets = workoutSessions.reduce((total, session) =>
    total + session.exerciseLogs.filter(log => log.completed).length, 0
  );

  const getExerciseStats = (exerciseName: string) => {
    const exerciseLogs = workoutSessions
      .flatMap(session => session.exerciseLogs)
      .filter(log => log.exerciseName === exerciseName && log.completed);

    if (exerciseLogs.length === 0) return null;

    const totalWeight = exerciseLogs.reduce((sum, log) => sum + (log.actualWeight * log.actualReps), 0);
    const maxWeight = Math.max(...exerciseLogs.map(log => log.actualWeight));
    const avgReps = exerciseLogs.reduce((sum, log) => sum + log.actualReps, 0) / exerciseLogs.length;

    return {
      totalSets: exerciseLogs.length,
      totalVolume: totalWeight,
      maxWeight,
      avgReps: Math.round(avgReps * 10) / 10
    };
  };

  const squatStats = getExerciseStats('Squats');
  const benchStats = getExerciseStats('Bench Press');
  const deadliftStats = getExerciseStats('Deadlift');

  const getProgressPercentage = () => {
    const totalProgramSets = 4 * 5 * 8; // Rough estimate
    return Math.round((completedSets / totalProgramSets) * 100);
  };

  return (
    <div className="analytics">
      <h2>Progress Analytics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Overall Progress</h3>
          <div className="stat-value">{getProgressPercentage()}%</div>
          <p>{completedSets} / ~320 sets completed</p>
        </div>

        <div className="stat-card">
          <h3>Workout Sessions</h3>
          <div className="stat-value">{totalSessions}</div>
          <p>{completedSessions} completed</p>
        </div>

        <div className="stat-card">
          <h3>Total Sets</h3>
          <div className="stat-value">{completedSets}</div>
          <p>Sets completed</p>
        </div>
      </div>

      <div className="exercise-stats">
        <h3>Exercise Statistics</h3>

        {squatStats && (
          <div className="exercise-stat-card">
            <h4>Squats (1RM: {userMaxes.squats}kg)</h4>
            <div className="exercise-stats-grid">
              <div>
                <span>Sets:</span>
                <strong>{squatStats.totalSets}</strong>
              </div>
              <div>
                <span>Max Weight:</span>
                <strong>{squatStats.maxWeight}kg</strong>
              </div>
              <div>
                <span>Total Volume:</span>
                <strong>{squatStats.totalVolume}kg</strong>
              </div>
              <div>
                <span>Avg Reps:</span>
                <strong>{squatStats.avgReps}</strong>
              </div>
            </div>
          </div>
        )}

        {benchStats && (
          <div className="exercise-stat-card">
            <h4>Bench Press (1RM: {userMaxes.benchPress}kg)</h4>
            <div className="exercise-stats-grid">
              <div>
                <span>Sets:</span>
                <strong>{benchStats.totalSets}</strong>
              </div>
              <div>
                <span>Max Weight:</span>
                <strong>{benchStats.maxWeight}kg</strong>
              </div>
              <div>
                <span>Total Volume:</span>
                <strong>{benchStats.totalVolume}kg</strong>
              </div>
              <div>
                <span>Avg Reps:</span>
                <strong>{benchStats.avgReps}</strong>
              </div>
            </div>
          </div>
        )}

        {deadliftStats && (
          <div className="exercise-stat-card">
            <h4>Deadlift (1RM: {userMaxes.deadlift}kg)</h4>
            <div className="exercise-stats-grid">
              <div>
                <span>Sets:</span>
                <strong>{deadliftStats.totalSets}</strong>
              </div>
              <div>
                <span>Max Weight:</span>
                <strong>{deadliftStats.maxWeight}kg</strong>
              </div>
              <div>
                <span>Total Volume:</span>
                <strong>{deadliftStats.totalVolume}kg</strong>
              </div>
              <div>
                <span>Avg Reps:</span>
                <strong>{deadliftStats.avgReps}</strong>
              </div>
            </div>
          </div>
        )}

        {!squatStats && !benchStats && !deadliftStats && (
          <div className="no-data">
            <p>Start completing workouts to see your progress statistics!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;