import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Flame, RotateCcw } from 'lucide-react';
import { storage, StreakData } from '@/utils/local-storage';
import { getISTDateString, getDaysBetween } from '@/utils/ist-date';
import { Progress } from '@/components/ui/progress';

const StreakCalendar = () => {
  const [streak, setStreak] = useState<StreakData>(storage.getStreak());
  const today = getISTDateString();

  useEffect(() => {
    // Auto-restart check: if yesterday wasn't completed and streak was active
    if (streak.startDate && streak.completedDays.length > 0) {
      const lastCompleted = streak.completedDays[streak.completedDays.length - 1];
      const daysSinceLast = getDaysBetween(lastCompleted, today);
      if (daysSinceLast > 1) {
        // Streak broken - auto restart
        const newStreak: StreakData = {
          startDate: today,
          completedDays: [],
          currentStreak: 0,
          bestStreak: Math.max(streak.bestStreak, streak.currentStreak),
        };
        setStreak(newStreak);
        storage.setStreak(newStreak);
      }
    }
  }, []);

  const toggleDay = () => {
    const isCompleted = streak.completedDays.includes(today);
    let newCompleted: string[];
    let newCurrentStreak: number;

    if (isCompleted) {
      newCompleted = streak.completedDays.filter(d => d !== today);
      newCurrentStreak = streak.currentStreak - 1;
    } else {
      newCompleted = [...streak.completedDays, today];
      newCurrentStreak = streak.currentStreak + 1;
    }

    const startDate = streak.startDate || today;
    const updated: StreakData = {
      startDate,
      completedDays: newCompleted,
      currentStreak: Math.max(0, newCurrentStreak),
      bestStreak: Math.max(streak.bestStreak, newCurrentStreak),
    };
    setStreak(updated);
    storage.setStreak(updated);
  };

  const resetStreak = () => {
    const fresh: StreakData = {
      startDate: today,
      completedDays: [],
      currentStreak: 0,
      bestStreak: streak.bestStreak,
    };
    setStreak(fresh);
    storage.setStreak(fresh);
  };

  // Generate 90 day grid
  const startDate = streak.startDate || today;
  const start = new Date(startDate);
  const days = Array.from({ length: 90 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isCompleted = streak.completedDays.includes(dateStr);
    const isToday = dateStr === today;
    const isPast = dateStr < today;
    const isFuture = dateStr > today;
    const isMissed = isPast && !isCompleted;
    return { dateStr, day: d.getDate(), isCompleted, isToday, isPast, isFuture, isMissed };
  });

  const progress = Math.round((streak.completedDays.length / 90) * 100);
  const todayCompleted = streak.completedDays.includes(today);

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-display gradient-text">90-Day Streak</h1>
        <button onClick={resetStreak} className="glass-card p-2 hover:scale-105 transition-transform">
          <RotateCcw className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Streak Counter */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-6 mb-6 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-5xl mb-2"
        >
          🔥
        </motion.div>
        <h2 className="text-4xl font-bold font-display gradient-text">{streak.currentStreak}</h2>
        <p className="text-sm text-muted-foreground mt-1">Day Streak</p>
        <div className="flex items-center justify-center gap-4 mt-3 text-xs text-muted-foreground">
          <span>Best: <strong className="text-foreground">{streak.bestStreak}</strong></span>
          <span>•</span>
          <span>Progress: <strong className="text-foreground">{progress}%</strong></span>
        </div>
        <div className="mt-3">
          <Progress value={progress} className="h-2 bg-muted" />
        </div>
      </motion.div>

      {/* Today's Action */}
      <motion.button
        onClick={toggleDay}
        whileTap={{ scale: 0.95 }}
        className={`w-full glass-card p-4 mb-6 flex items-center justify-center gap-3 font-semibold transition-colors ${
          todayCompleted ? 'border-success/30' : 'border-primary/30'
        }`}
      >
        {todayCompleted ? (
          <>
            <Check className="w-5 h-5 text-success" />
            <span className="text-success">Today Completed! ✅ (Tap to undo)</span>
          </>
        ) : (
          <>
            <span className="text-primary">Mark Today as Done ✅</span>
          </>
        )}
      </motion.button>

      {/* 90-Day Grid */}
      <div className="glass-card p-4">
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground">90-Day Calendar</h3>
        <div className="grid grid-cols-10 gap-1.5">
          {days.map((day, i) => (
            <motion.div
              key={day.dateStr}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.005 }}
              className={`w-full aspect-square rounded-md flex items-center justify-center text-[10px] font-medium relative
                ${day.isToday ? 'ring-2 ring-primary ring-offset-1 ring-offset-background' : ''}
                ${day.isCompleted ? 'bg-success/20 text-success' : ''}
                ${day.isMissed ? 'bg-destructive/15 text-destructive/60' : ''}
                ${day.isFuture ? 'bg-muted/30 text-muted-foreground/40' : ''}
                ${!day.isCompleted && !day.isMissed && !day.isFuture ? 'bg-muted/50' : ''}
              `}
            >
              {day.isCompleted ? (
                <Check className="w-3 h-3" />
              ) : day.isMissed ? (
                <X className="w-3 h-3" />
              ) : (
                <span>{day.day}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StreakCalendar;
