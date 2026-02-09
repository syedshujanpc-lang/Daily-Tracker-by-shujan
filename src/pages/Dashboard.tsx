import { motion } from 'framer-motion';
import { Flame, Droplets, Dumbbell, CalendarDays, TrendingUp, Quote } from 'lucide-react';
import { getISTDate, formatISTDate, getISTGreeting, getISTDateString } from '@/utils/ist-date';
import { storage } from '@/utils/local-storage';
import { calcWaterIntake } from '@/utils/health-calculator';
import { getDailyQuote } from '@/utils/quotes';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

const Dashboard = ({ onNavigate }: DashboardProps) => {
  const streak = storage.getStreak();
  const profile = storage.getProfile();
  const waterLog = storage.getWaterLog();
  const today = getISTDateString();
  const waterToday = waterLog[today] || 0;
  const waterTarget = profile ? calcWaterIntake(profile.weight) : 3;
  const workoutLog = storage.getWorkoutLog();
  const workedOutToday = workoutLog[today] || false;
  const quote = getDailyQuote();

  const stats = [
    { 
      icon: Flame, label: 'Current Streak', 
      value: `${streak.currentStreak} days`, 
      color: 'text-streak',
      bg: 'bg-streak/10',
      onClick: () => onNavigate('streak'),
    },
    { 
      icon: Droplets, label: 'Water Today', 
      value: `${waterToday}/${waterTarget}L`, 
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      onClick: () => onNavigate('profile'),
    },
    { 
      icon: Dumbbell, label: 'Workout', 
      value: workedOutToday ? '✅ Done' : '❌ Pending', 
      color: workedOutToday ? 'text-success' : 'text-destructive',
      bg: workedOutToday ? 'bg-success/10' : 'bg-destructive/10',
      onClick: () => onNavigate('exercise'),
    },
    { 
      icon: TrendingUp, label: 'Best Streak', 
      value: `${streak.bestStreak} days`, 
      color: 'text-accent',
      bg: 'bg-accent/10',
      onClick: () => onNavigate('streak'),
    },
  ];

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold font-display gradient-text">
          {getISTGreeting()} 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {formatISTDate(getISTDate())}
        </p>
      </motion.div>

      {/* Daily Quote */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-6"
      >
        <div className="flex items-start gap-3">
          <Quote className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground/90 italic">"{quote.text}"</p>
            <p className="text-xs text-muted-foreground mt-1">— {quote.author}</p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, i) => (
          <motion.button
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            onClick={stat.onClick}
            className="glass-card p-4 text-left hover:scale-[1.02] transition-transform"
          >
            <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center mb-2`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-lg font-bold font-display">{stat.value}</p>
          </motion.button>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-lg font-semibold font-display mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Mark Today', icon: '✅', tab: 'streak' },
            { label: 'Log Water', icon: '💧', tab: 'profile' },
            { label: 'Workout', icon: '💪', tab: 'exercise' },
            { label: 'Diet Plan', icon: '🍽️', tab: 'diet' },
            { label: 'Progress', icon: '📊', tab: 'report' },
            { label: 'Journal', icon: '📝', tab: 'more' },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => onNavigate(action.tab)}
              className="glass-card p-3 flex flex-col items-center gap-1 hover:scale-[1.03] transition-transform"
            >
              <span className="text-xl">{action.icon}</span>
              <span className="text-xs text-muted-foreground">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
