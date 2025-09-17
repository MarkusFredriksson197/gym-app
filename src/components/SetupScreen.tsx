import React, { useState } from 'react';
import { UserMaxes } from '../types';
import './SetupScreen.css';

interface SetupScreenProps {
  onSetupComplete: (userMaxes: UserMaxes) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onSetupComplete }) => {
  const [maxes, setMaxes] = useState<UserMaxes>({
    squats: 0,
    deadlift: 0,
    benchPress: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (maxes.squats > 0 && maxes.deadlift > 0 && maxes.benchPress > 0) {
      onSetupComplete(maxes);
    }
  };

  const updateMax = (exercise: keyof UserMaxes, value: number) => {
    setMaxes(prev => ({
      ...prev,
      [exercise]: value
    }));
  };

  return (
    <div className="setup-screen">
      <div className="setup-container">
        <div className="setup-header">
          <h1>🏋️ Candito 4-Week Program</h1>
          <p>Enter your current 1-rep maxes to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="setup-form">
          <div className="input-group">
            <label htmlFor="squats">Squats 1RM (kg)</label>
            <input
              id="squats"
              type="number"
              value={maxes.squats || ''}
              onChange={(e) => updateMax('squats', Number(e.target.value))}
              placeholder="e.g. 120"
              min="1"
              step="0.5"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="benchPress">Bench Press 1RM (kg)</label>
            <input
              id="benchPress"
              type="number"
              value={maxes.benchPress || ''}
              onChange={(e) => updateMax('benchPress', Number(e.target.value))}
              placeholder="e.g. 80"
              min="1"
              step="0.5"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="deadlift">Deadlift 1RM (kg)</label>
            <input
              id="deadlift"
              type="number"
              value={maxes.deadlift || ''}
              onChange={(e) => updateMax('deadlift', Number(e.target.value))}
              placeholder="e.g. 140"
              min="1"
              step="0.5"
              required
            />
          </div>

          <button
            type="submit"
            className="start-program-btn"
            disabled={!(maxes.squats > 0 && maxes.deadlift > 0 && maxes.benchPress > 0)}
          >
            Start Program
          </button>
        </form>

        <div className="program-info">
          <h3>About the Program</h3>
          <ul>
            <li>4-week periodized strength program</li>
            <li>Focuses on Squat, Bench Press, and Deadlift</li>
            <li>Percentages based on your 1-rep maxes</li>
            <li>Track your progress throughout the program</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SetupScreen;