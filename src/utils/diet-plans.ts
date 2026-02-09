import { UserProfile } from './local-storage';
import { calcCalorieTarget, calcProtein } from './health-calculator';

export interface Meal {
  name: string;
  items: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface DayDiet {
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
}

export const getDietPlan = (profile: UserProfile): DayDiet => {
  const calories = calcCalorieTarget(profile);
  const protein = calcProtein(profile);
  const isVeg = profile.dietPreference === 'veg';
  const isEgg = profile.dietPreference === 'egg';

  const breakfast: Meal = isVeg ? {
    name: 'Breakfast (8:00 AM)',
    items: ['Oats with milk & banana', 'Mixed nuts (almonds, walnuts)', 'Green tea or black coffee'],
    calories: Math.round(calories * 0.25),
    protein: Math.round(protein * 0.2),
    carbs: 45, fats: 12,
  } : {
    name: 'Breakfast (8:00 AM)',
    items: [isEgg ? '4 Egg whites + 1 whole egg omelette' : '4 Egg whites omelette with veggies', 'Whole wheat toast with peanut butter', 'Glass of milk'],
    calories: Math.round(calories * 0.25),
    protein: Math.round(protein * 0.25),
    carbs: 35, fats: 15,
  };

  const midMorning: Meal = {
    name: 'Mid-Morning Snack (11:00 AM)',
    items: isVeg 
      ? ['Protein shake with banana', 'Handful of mixed seeds']
      : ['Protein shake', 'Apple with peanut butter'],
    calories: Math.round(calories * 0.12),
    protein: Math.round(protein * 0.2),
    carbs: 20, fats: 8,
  };

  const lunch: Meal = isVeg ? {
    name: 'Lunch (1:00 PM)',
    items: ['Paneer tikka / Tofu curry', 'Brown rice or roti (2)', 'Dal (lentils)', 'Mixed vegetable sabzi', 'Curd / Raita'],
    calories: Math.round(calories * 0.3),
    protein: Math.round(protein * 0.25),
    carbs: 55, fats: 18,
  } : {
    name: 'Lunch (1:00 PM)',
    items: ['Grilled chicken breast / Fish', 'Brown rice or roti (2)', 'Dal (lentils)', 'Mixed vegetable sabzi', 'Curd / Raita'],
    calories: Math.round(calories * 0.3),
    protein: Math.round(protein * 0.3),
    carbs: 50, fats: 15,
  };

  const evening: Meal = {
    name: 'Evening Snack (5:00 PM)',
    items: isVeg 
      ? ['Sprouts chaat', 'Green tea', 'Roasted chana']
      : ['Boiled eggs (2)', 'Green tea', 'Handful of almonds'],
    calories: Math.round(calories * 0.1),
    protein: Math.round(protein * 0.1),
    carbs: 15, fats: 6,
  };

  const dinner: Meal = isVeg ? {
    name: 'Dinner (8:00 PM)',
    items: ['Palak paneer / Chole', 'Multigrain roti (2)', 'Salad (cucumber, tomato, onion)', 'Light soup'],
    calories: Math.round(calories * 0.23),
    protein: Math.round(protein * 0.25),
    carbs: 40, fats: 14,
  } : {
    name: 'Dinner (8:00 PM)',
    items: ['Grilled fish / Chicken curry', 'Multigrain roti (2)', 'Salad with olive oil dressing', 'Light soup'],
    calories: Math.round(calories * 0.23),
    protein: Math.round(protein * 0.25),
    carbs: 35, fats: 12,
  };

  const meals = [breakfast, midMorning, lunch, evening, dinner];
  return {
    meals,
    totalCalories: calories,
    totalProtein: protein,
  };
};
