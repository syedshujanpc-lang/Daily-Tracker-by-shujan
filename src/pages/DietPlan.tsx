import { useState } from 'react';
import { motion } from 'framer-motion';
import { storage } from '@/utils/local-storage';
import { getDietPlan } from '@/utils/diet-plans';
import { UtensilsCrossed } from 'lucide-react';

const DietPlan = () => {
  const profile = storage.getProfile();

  if (!profile) {
    return (
      <div className="px-4 pt-6 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold font-display gradient-text mb-4">Diet Plan</h1>
        <div className="glass-card p-6 text-center">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-muted-foreground">Please fill your Body Profile first to get a personalized diet plan.</p>
        </div>
      </div>
    );
  }

  const diet = getDietPlan(profile);

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold font-display gradient-text">Diet Plan</h1>

      {/* Summary */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
        <div className="flex items-center gap-3 mb-2">
          <UtensilsCrossed className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold">Daily Targets</h3>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-muted/20 rounded-lg p-2">
            <p className="text-xl font-bold font-display">{diet.totalCalories}</p>
            <p className="text-[10px] text-muted-foreground">Calories</p>
          </div>
          <div className="bg-muted/20 rounded-lg p-2">
            <p className="text-xl font-bold font-display">{diet.totalProtein}g</p>
            <p className="text-[10px] text-muted-foreground">Protein</p>
          </div>
          <div className="bg-muted/20 rounded-lg p-2">
            <p className="text-xl font-bold font-display capitalize">{profile.dietPreference}</p>
            <p className="text-[10px] text-muted-foreground">Preference</p>
          </div>
        </div>
      </motion.div>

      {/* Meals */}
      {diet.meals.map((meal, i) => (
        <motion.div
          key={meal.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card p-4"
        >
          <h3 className="text-sm font-semibold mb-2">{meal.name}</h3>
          <div className="space-y-1 mb-3">
            {meal.items.map((item, j) => (
              <p key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                {item}
              </p>
            ))}
          </div>
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>🔥 {meal.calories} cal</span>
            <span>💪 {meal.protein}g protein</span>
            <span>🍞 {meal.carbs}g carbs</span>
            <span>🧈 {meal.fats}g fats</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DietPlan;
