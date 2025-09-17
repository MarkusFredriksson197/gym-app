import React, { useState } from 'react';
import { Exercise } from '../data/canditoProgram';
import { UserMaxes } from '../types';
import { calculateWeight } from '../utils/weightCalculator';
import { Check } from 'lucide-react';
import './ExerciseCard.css';

interface ExerciseCardProps {
  exercise: Exercise;
  setNumber: number;
  userMaxes: UserMaxes;
  onSetComplete: (weight: number, reps: number) => void;
  isCompleted: boolean;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  setNumber,
  userMaxes,
  onSetComplete,
  isCompleted
}) => {
  const [actualWeight, setActualWeight] = useState<number>(
    exercise.percentage ? calculateWeight(exercise.name, exercise.percentage, userMaxes) : 0
  );
  const [actualReps, setActualReps] = useState<number>(
    exercise.reps === 'AMRAP' ? 0 : parseInt(exercise.reps.split('-')[0])
  );

  const targetWeight = exercise.percentage
    ? calculateWeight(exercise.name, exercise.percentage, userMaxes)
    : 0;

  const handleComplete = () => {
    onSetComplete(actualWeight, actualReps);
  };

  return (
    <div className={`exercise-card ${isCompleted ? 'completed' : ''}`}>
      <div className="exercise-header">
        <h3 className="exercise-name">{exercise.name}</h3>
        <span className="set-number">Set {setNumber}</span>
      </div>

      <div className="exercise-details">
        <div className="target-info">
          <span className="label">Target:</span>
          <span className="value">
            {exercise.reps} reps
            {exercise.percentage && ` @ ${exercise.percentage}% (${targetWeight}kg)`}
          </span>
        </div>

        {!isCompleted && (
          <div className="input-section">
            <div className="input-group">
              <label>Weight (kg):</label>
              <input
                type="number"
                value={actualWeight}
                onChange={(e) => setActualWeight(Number(e.target.value))}
                step="2.5"
                min="0"
              />
            </div>

            <div className="input-group">
              <label>Reps:</label>
              <input
                type="number"
                value={actualReps}
                onChange={(e) => setActualReps(Number(e.target.value))}
                min="0"
              />
            </div>

            <button className="complete-btn" onClick={handleComplete}>
              <Check size={16} />
              Complete Set
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="completed-info">
            <span className="completed-text">
              ✅ {actualReps} reps @ {actualWeight}kg
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseCard;