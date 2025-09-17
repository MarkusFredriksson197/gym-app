import React, { useState, useEffect } from 'react';
import { canditoProgram } from './data/canditoProgram';
import { AppState, UserMaxes, ExerciseLog } from './types';
import SetupScreen from './components/SetupScreen';
import WorkoutDay from './components/WorkoutDay';
import Analytics from './components/Analytics';
import { ChevronLeft, ChevronRight, Calendar, BarChart3, Settings } from 'lucide-react';
import './App.css';

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentWeek: 1,
    currentDay: 1,
    userMaxes: {
      squats: 0,
      deadlift: 0,
      benchPress: 0
    },
    workoutSessions: [],
    isSetupComplete: false
  });

  const [currentView, setCurrentView] = useState<'workout' | 'analytics' | 'settings'>('workout');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('canditoAppState');
    if (savedState) {
      const parsed = JSON.parse(savedState);
      setAppState(parsed);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('canditoAppState', JSON.stringify(appState));
  }, [appState]);

  const handleSetupComplete = (userMaxes: UserMaxes) => {
    setAppState(prev => ({
      ...prev,
      userMaxes,
      isSetupComplete: true
    }));
  };

  const getCurrentWorkout = () => {
    const week = canditoProgram.find(w => w.week === appState.currentWeek);
    return week?.days.find(d => d.day === appState.currentDay);
  };

  const getCurrentSession = () => {
    const today = new Date().toISOString().split('T')[0];
    return appState.workoutSessions.find(session =>
      session.week === appState.currentWeek &&
      session.day === appState.currentDay &&
      session.date === today
    );
  };

  const handleLogExercise = (log: Omit<ExerciseLog, 'id' | 'sessionId'>) => {
    const today = new Date().toISOString().split('T')[0];
    let currentSession = getCurrentSession();

    if (!currentSession) {
      // Create new session
      currentSession = {
        id: `session-${Date.now()}`,
        date: today,
        week: appState.currentWeek,
        day: appState.currentDay,
        completed: false,
        exerciseLogs: []
      };
      setAppState(prev => ({
        ...prev,
        workoutSessions: [...prev.workoutSessions, currentSession!]
      }));
    }

    // Add or update exercise log
    const newLog: ExerciseLog = {
      id: `log-${Date.now()}`,
      sessionId: currentSession.id,
      ...log
    };

    setAppState(prev => ({
      ...prev,
      workoutSessions: prev.workoutSessions.map(session =>
        session.id === currentSession!.id
          ? {
              ...session,
              exerciseLogs: [
                ...session.exerciseLogs.filter(existingLog =>
                  !(existingLog.exerciseName === log.exerciseName && existingLog.setNumber === log.setNumber)
                ),
                newLog
              ]
            }
          : session
      )
    }));
  };

  const navigateWorkout = (direction: 'prev' | 'next') => {
    const currentWeek = canditoProgram.find(w => w.week === appState.currentWeek);
    if (!currentWeek) return;

    const currentDayIndex = currentWeek.days.findIndex(d => d.day === appState.currentDay);

    if (direction === 'next') {
      if (currentDayIndex < currentWeek.days.length - 1) {
        // Next day in same week
        setAppState(prev => ({
          ...prev,
          currentDay: currentWeek.days[currentDayIndex + 1].day
        }));
      } else if (appState.currentWeek < 4) {
        // First day of next week
        const nextWeek = canditoProgram.find(w => w.week === appState.currentWeek + 1);
        if (nextWeek) {
          setAppState(prev => ({
            ...prev,
            currentWeek: appState.currentWeek + 1,
            currentDay: nextWeek.days[0].day
          }));
        }
      }
    } else {
      if (currentDayIndex > 0) {
        // Previous day in same week
        setAppState(prev => ({
          ...prev,
          currentDay: currentWeek.days[currentDayIndex - 1].day
        }));
      } else if (appState.currentWeek > 1) {
        // Last day of previous week
        const prevWeek = canditoProgram.find(w => w.week === appState.currentWeek - 1);
        if (prevWeek) {
          setAppState(prev => ({
            ...prev,
            currentWeek: appState.currentWeek - 1,
            currentDay: prevWeek.days[prevWeek.days.length - 1].day
          }));
        }
      }
    }
  };

  const canNavigatePrev = () => {
    const currentWeek = canditoProgram.find(w => w.week === appState.currentWeek);
    if (!currentWeek) return false;
    const currentDayIndex = currentWeek.days.findIndex(d => d.day === appState.currentDay);
    return currentDayIndex > 0 || appState.currentWeek > 1;
  };

  const canNavigateNext = () => {
    const currentWeek = canditoProgram.find(w => w.week === appState.currentWeek);
    if (!currentWeek) return false;
    const currentDayIndex = currentWeek.days.findIndex(d => d.day === appState.currentDay);
    return currentDayIndex < currentWeek.days.length - 1 || appState.currentWeek < 4;
  };

  if (!appState.isSetupComplete) {
    return <SetupScreen onSetupComplete={handleSetupComplete} />;
  }

  const currentWorkout = getCurrentWorkout();
  const currentSession = getCurrentSession();

  return (
    <div className="app">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="week-day-indicator">
          <h2>Week {appState.currentWeek}, Day {appState.currentDay}</h2>
        </div>
        <div className="tab-selector">
          <button
            className={`tab-btn ${currentView === 'workout' ? 'active' : ''}`}
            onClick={() => setCurrentView('workout')}
          >
            <Calendar size={16} />
            Workout
          </button>
          <button
            className={`tab-btn ${currentView === 'analytics' ? 'active' : ''}`}
            onClick={() => setCurrentView('analytics')}
          >
            <BarChart3 size={16} />
            Progress
          </button>
          <button
            className={`tab-btn ${currentView === 'settings' ? 'active' : ''}`}
            onClick={() => setCurrentView('settings')}
          >
            <Settings size={16} />
            Settings
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {currentView === 'workout' && currentWorkout && (
          <WorkoutDay
            workoutDay={currentWorkout}
            week={appState.currentWeek}
            userMaxes={appState.userMaxes}
            existingLogs={currentSession?.exerciseLogs || []}
            onLogExercise={handleLogExercise}
          />
        )}

        {currentView === 'analytics' && (
          <Analytics
            workoutSessions={appState.workoutSessions}
            userMaxes={appState.userMaxes}
          />
        )}

        {currentView === 'settings' && (
          <div className="settings-view">
            <h2>Settings</h2>
            <div className="current-maxes">
              <h3>Current 1RM:</h3>
              <p>Squats: {appState.userMaxes.squats}kg</p>
              <p>Bench Press: {appState.userMaxes.benchPress}kg</p>
              <p>Deadlift: {appState.userMaxes.deadlift}kg</p>
            </div>
            <button
              onClick={() => setAppState(prev => ({ ...prev, isSetupComplete: false }))}
              className="reset-btn"
            >
              Update Maxes
            </button>
          </div>
        )}
      </main>

      {/* Bottom Bar */}
      <div className="bottom-bar">
        <div className="nav-controls">
          <button
            className="nav-btn"
            onClick={() => navigateWorkout('prev')}
            disabled={!canNavigatePrev()}
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="workout-counter">
            Day {appState.currentDay}
          </span>

          <button
            className="nav-btn"
            onClick={() => navigateWorkout('next')}
            disabled={!canNavigateNext()}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
