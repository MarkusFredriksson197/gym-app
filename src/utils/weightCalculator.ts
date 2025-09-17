import { UserMaxes } from '../types';

export const calculateWeight = (
  exercise: string,
  percentage: number,
  userMaxes: UserMaxes
): number => {
  let oneRepMax: number;

  switch (exercise.toLowerCase()) {
    case 'squats':
      oneRepMax = userMaxes.squats;
      break;
    case 'deadlift':
      oneRepMax = userMaxes.deadlift;
      break;
    case 'bench press':
      oneRepMax = userMaxes.benchPress;
      break;
    default:
      return 0;
  }

  const calculatedWeight = (oneRepMax * percentage) / 100;

  // Round to nearest 2.5kg (or 5lb)
  return Math.round(calculatedWeight / 2.5) * 2.5;
};

export const roundToNearestPlate = (weight: number): number => {
  return Math.round(weight / 2.5) * 2.5;
};