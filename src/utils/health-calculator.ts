import { UserProfile } from './local-storage';

export const calcBMI = (weight: number, heightCm: number): number => {
  const heightM = heightCm / 100;
  return Math.round((weight / (heightM * heightM)) * 10) / 10;
};

export const getBMICategory = (bmi: number): { label: string; color: string } => {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-warning' };
  if (bmi < 25) return { label: 'Normal', color: 'text-success' };
  if (bmi < 30) return { label: 'Overweight', color: 'text-warning' };
  return { label: 'Obese', color: 'text-destructive' };
};

export const calcBMR = (profile: UserProfile): number => {
  if (profile.gender === 'male') {
    return 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5;
  }
  return 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161;
};

const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export const calcTDEE = (profile: UserProfile): number => {
  return Math.round(calcBMR(profile) * activityMultipliers[profile.activityLevel]);
};

export const calcCalorieTarget = (profile: UserProfile): number => {
  const tdee = calcTDEE(profile);
  if (profile.goal === 'lose') return tdee - 500;
  if (profile.goal === 'gain') return tdee + 400;
  return tdee;
};

export const calcWaterIntake = (weight: number): number => {
  return Math.round((weight * 0.033) * 10) / 10;
};

export const calcProtein = (profile: UserProfile): number => {
  const multiplier = profile.goal === 'gain' ? 2.2 : profile.goal === 'lose' ? 1.8 : 1.6;
  return Math.round(profile.weight * multiplier);
};

export const getSupplements = (profile: UserProfile): { name: string; dose: string; reason: string }[] => {
  const supplements = [
    { name: 'Whey Protein', dose: '1-2 scoops/day', reason: 'Muscle recovery & growth' },
    { name: 'Creatine Monohydrate', dose: '5g/day', reason: 'Strength & performance' },
    { name: 'Vitamin D3', dose: '2000-4000 IU/day', reason: 'Bone health & immunity' },
    { name: 'Omega-3 Fish Oil', dose: '1000mg/day', reason: 'Heart & brain health' },
  ];
  if (profile.goal === 'gain') {
    supplements.push({ name: 'Mass Gainer', dose: '1 serving post-workout', reason: 'Extra calories for bulking' });
  }
  if (profile.goal === 'lose') {
    supplements.push({ name: 'Green Tea Extract', dose: '500mg/day', reason: 'Metabolism boost & fat burning' });
  }
  supplements.push({ name: 'Multivitamin', dose: '1 tablet/day', reason: 'Fill nutritional gaps' });
  return supplements;
};

export const getTransformationTimeline = (profile: UserProfile): string => {
  const bmi = calcBMI(profile.weight, profile.height);
  if (profile.goal === 'lose') {
    const kgToLose = Math.max(0, profile.weight - (22 * (profile.height / 100) ** 2));
    const weeks = Math.ceil(kgToLose / 0.5);
    return `With consistent effort, visible changes in 4-6 weeks. Target weight in ~${weeks} weeks.`;
  }
  if (profile.goal === 'gain') {
    return `Noticeable muscle gain in 8-12 weeks. Significant transformation in 6 months with proper nutrition.`;
  }
  return `Maintain your physique with consistent training. Focus on strength gains over 8-12 weeks.`;
};

export const getBestExerciseTime = (): string => {
  return '6:00 AM - 8:00 AM or 5:00 PM - 7:00 PM (best for testosterone & performance)';
};
