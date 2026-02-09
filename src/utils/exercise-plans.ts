import { UserProfile } from './local-storage';

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
  duration: string;
}

export const getGymPlan = (profile: UserProfile): WorkoutDay[] => {
  const isBeginnerOrInter = profile.fitnessLevel !== 'advanced';
  
  return [
    {
      day: 'Monday', focus: 'Chest & Triceps',
      exercises: [
        { name: 'Bench Press', sets: isBeginnerOrInter ? 3 : 4, reps: '8-12', rest: '90s' },
        { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '60s' },
        { name: 'Cable Flyes', sets: 3, reps: '12-15', rest: '60s' },
        { name: 'Tricep Pushdown', sets: 3, reps: '12-15', rest: '60s' },
        { name: 'Overhead Tricep Extension', sets: 3, reps: '10-12', rest: '60s' },
      ],
      duration: isBeginnerOrInter ? '45-55 min' : '60-75 min',
    },
    {
      day: 'Tuesday', focus: 'Back & Biceps',
      exercises: [
        { name: 'Deadlift', sets: isBeginnerOrInter ? 3 : 4, reps: '6-8', rest: '120s' },
        { name: 'Lat Pulldown', sets: 3, reps: '10-12', rest: '60s' },
        { name: 'Seated Cable Row', sets: 3, reps: '10-12', rest: '60s' },
        { name: 'Barbell Curl', sets: 3, reps: '10-12', rest: '60s' },
        { name: 'Hammer Curl', sets: 3, reps: '12-15', rest: '60s' },
      ],
      duration: isBeginnerOrInter ? '45-55 min' : '60-75 min',
    },
    {
      day: 'Wednesday', focus: 'Rest / Cardio',
      exercises: [
        { name: 'Light Jogging / Walking', sets: 1, reps: '20-30 min', rest: '-' },
        { name: 'Stretching & Mobility', sets: 1, reps: '15 min', rest: '-' },
      ],
      duration: '30-45 min',
    },
    {
      day: 'Thursday', focus: 'Shoulders & Abs',
      exercises: [
        { name: 'Overhead Press', sets: isBeginnerOrInter ? 3 : 4, reps: '8-12', rest: '90s' },
        { name: 'Lateral Raises', sets: 3, reps: '12-15', rest: '60s' },
        { name: 'Face Pulls', sets: 3, reps: '15-20', rest: '60s' },
        { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', rest: '60s' },
        { name: 'Plank', sets: 3, reps: '45-60s', rest: '30s' },
      ],
      duration: isBeginnerOrInter ? '40-50 min' : '55-65 min',
    },
    {
      day: 'Friday', focus: 'Legs',
      exercises: [
        { name: 'Squats', sets: isBeginnerOrInter ? 3 : 4, reps: '8-12', rest: '120s' },
        { name: 'Leg Press', sets: 3, reps: '10-12', rest: '90s' },
        { name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '90s' },
        { name: 'Leg Curl', sets: 3, reps: '12-15', rest: '60s' },
        { name: 'Calf Raises', sets: 4, reps: '15-20', rest: '45s' },
      ],
      duration: isBeginnerOrInter ? '50-60 min' : '65-80 min',
    },
    {
      day: 'Saturday', focus: 'Full Body / Weak Points',
      exercises: [
        { name: 'Pull-ups', sets: 3, reps: '8-12', rest: '90s' },
        { name: 'Dips', sets: 3, reps: '10-12', rest: '60s' },
        { name: 'Dumbbell Lunges', sets: 3, reps: '12 each', rest: '60s' },
        { name: 'Cable Crunches', sets: 3, reps: '15-20', rest: '45s' },
      ],
      duration: '45-55 min',
    },
    {
      day: 'Sunday', focus: 'Complete Rest',
      exercises: [
        { name: 'Rest & Recovery', sets: 0, reps: '-', rest: '-' },
        { name: 'Light Stretching (optional)', sets: 1, reps: '10-15 min', rest: '-' },
      ],
      duration: 'Rest Day',
    },
  ];
};

export const getHomePlan = (profile: UserProfile): WorkoutDay[] => {
  const hasDumbbells = profile.equipment.includes('dumbbells');
  const hasBands = profile.equipment.includes('bands');

  return [
    {
      day: 'Monday', focus: 'Upper Body Push',
      exercises: [
        { name: 'Push-ups', sets: 4, reps: '15-20', rest: '60s' },
        { name: hasDumbbells ? 'Dumbbell Shoulder Press' : 'Pike Push-ups', sets: 3, reps: '10-15', rest: '60s' },
        { name: hasDumbbells ? 'Dumbbell Floor Press' : 'Diamond Push-ups', sets: 3, reps: '12-15', rest: '60s' },
        { name: hasBands ? 'Band Tricep Extension' : 'Tricep Dips (Chair)', sets: 3, reps: '12-15', rest: '45s' },
      ],
      duration: '30-40 min',
    },
    {
      day: 'Tuesday', focus: 'Lower Body',
      exercises: [
        { name: 'Bodyweight Squats', sets: 4, reps: '20-25', rest: '60s' },
        { name: hasDumbbells ? 'Dumbbell Lunges' : 'Walking Lunges', sets: 3, reps: '12 each', rest: '60s' },
        { name: 'Glute Bridges', sets: 3, reps: '15-20', rest: '45s' },
        { name: 'Calf Raises', sets: 4, reps: '20-25', rest: '30s' },
        { name: 'Wall Sit', sets: 3, reps: '30-45s', rest: '45s' },
      ],
      duration: '30-40 min',
    },
    {
      day: 'Wednesday', focus: 'Cardio & Core',
      exercises: [
        { name: 'Burpees', sets: 4, reps: '10-15', rest: '60s' },
        { name: 'Mountain Climbers', sets: 3, reps: '30s', rest: '30s' },
        { name: 'Plank', sets: 3, reps: '45-60s', rest: '30s' },
        { name: 'Bicycle Crunches', sets: 3, reps: '20 each', rest: '30s' },
        { name: 'Jumping Jacks', sets: 3, reps: '30s', rest: '30s' },
      ],
      duration: '25-35 min',
    },
    {
      day: 'Thursday', focus: 'Upper Body Pull',
      exercises: [
        { name: hasDumbbells ? 'Dumbbell Rows' : 'Towel Rows', sets: 4, reps: '12-15', rest: '60s' },
        { name: hasBands ? 'Band Pull-Aparts' : 'Superman Hold', sets: 3, reps: '15-20', rest: '45s' },
        { name: hasDumbbells ? 'Dumbbell Bicep Curls' : 'Chin-ups (Door Bar)', sets: 3, reps: '10-15', rest: '60s' },
        { name: hasBands ? 'Band Face Pulls' : 'Reverse Snow Angels', sets: 3, reps: '12-15', rest: '45s' },
      ],
      duration: '25-35 min',
    },
    {
      day: 'Friday', focus: 'Full Body HIIT',
      exercises: [
        { name: 'Jump Squats', sets: 4, reps: '12-15', rest: '45s' },
        { name: 'Push-up to Row', sets: 3, reps: '10 each', rest: '60s' },
        { name: 'High Knees', sets: 3, reps: '30s', rest: '30s' },
        { name: 'Plank Shoulder Taps', sets: 3, reps: '20', rest: '30s' },
        { name: 'Tuck Jumps', sets: 3, reps: '10-12', rest: '45s' },
      ],
      duration: '30-40 min',
    },
    {
      day: 'Saturday', focus: 'Active Recovery / Yoga',
      exercises: [
        { name: 'Light Stretching', sets: 1, reps: '15 min', rest: '-' },
        { name: 'Yoga Flow', sets: 1, reps: '20 min', rest: '-' },
        { name: 'Foam Rolling', sets: 1, reps: '10 min', rest: '-' },
      ],
      duration: '30-45 min',
    },
    {
      day: 'Sunday', focus: 'Complete Rest',
      exercises: [
        { name: 'Rest & Recovery', sets: 0, reps: '-', rest: '-' },
      ],
      duration: 'Rest Day',
    },
  ];
};
