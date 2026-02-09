export interface UserProfile {
  weight: number;
  height: number;
  age: number;
  gender: 'male' | 'female';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose' | 'maintain' | 'gain';
  dietPreference: 'veg' | 'nonveg' | 'egg';
  workoutType: 'gym' | 'home';
  equipment: string[];
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface StreakData {
  startDate: string;
  completedDays: string[];
  currentStreak: number;
  bestStreak: number;
}

export interface WaterLog {
  [date: string]: number;
}

export interface SleepLog {
  [date: string]: { hours: number; quality: 'poor' | 'fair' | 'good' | 'excellent' };
}

export interface HabitData {
  id: string;
  name: string;
  icon: string;
  completedDays: string[];
}

export interface JournalEntry {
  date: string;
  content: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible';
}

export interface GoalData {
  id: string;
  title: string;
  target: string;
  deadline: string;
  completed: boolean;
}

export interface WeightLog {
  [date: string]: number;
}

export interface WorkoutLog {
  [date: string]: boolean;
}

const get = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(`dt_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const set = <T>(key: string, value: T): void => {
  localStorage.setItem(`dt_${key}`, JSON.stringify(value));
};

export const storage = {
  getProfile: () => get<UserProfile | null>('profile', null),
  setProfile: (p: UserProfile) => set('profile', p),
  
  getStreak: () => get<StreakData>('streak', { startDate: '', completedDays: [], currentStreak: 0, bestStreak: 0 }),
  setStreak: (s: StreakData) => set('streak', s),
  
  getWaterLog: () => get<WaterLog>('water', {}),
  setWaterLog: (w: WaterLog) => set('water', w),
  
  getSleepLog: () => get<SleepLog>('sleep', {}),
  setSleepLog: (s: SleepLog) => set('sleep', s),
  
  getHabits: () => get<HabitData[]>('habits', []),
  setHabits: (h: HabitData[]) => set('habits', h),
  
  getJournal: () => get<JournalEntry[]>('journal', []),
  setJournal: (j: JournalEntry[]) => set('journal', j),
  
  getGoals: () => get<GoalData[]>('goals', []),
  setGoals: (g: GoalData[]) => set('goals', g),
  
  getWeightLog: () => get<WeightLog>('weightlog', {}),
  setWeightLog: (w: WeightLog) => set('weightlog', w),

  getWorkoutLog: () => get<WorkoutLog>('workoutlog', {}),
  setWorkoutLog: (w: WorkoutLog) => set('workoutlog', w),
};
