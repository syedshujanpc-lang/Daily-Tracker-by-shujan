import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { storage } from '@/utils/local-storage';
import { getISTDateString } from '@/utils/ist-date';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip } from 'recharts';

const WeeklyReport = () => {
  const streak = storage.getStreak();
  const waterLog = storage.getWaterLog();
  const workoutLog = storage.getWorkoutLog();
  const weightLog = storage.getWeightLog();

  const today = getISTDateString();

  const last7Days = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({
        name: dayName,
        date: dateStr,
        water: waterLog[dateStr] || 0,
        workout: workoutLog[dateStr] ? 1 : 0,
        weight: weightLog[dateStr] || null,
        streak: streak.completedDays.includes(dateStr) ? 1 : 0,
      });
    }
    return days;
  }, [waterLog, workoutLog, weightLog, streak]);

  const workoutsThisWeek = last7Days.filter(d => d.workout).length;
  const streakDaysThisWeek = last7Days.filter(d => d.streak).length;
  const avgWater = last7Days.reduce((s, d) => s + d.water, 0) / 7;

  const weightData = last7Days.filter(d => d.weight !== null);

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold font-display gradient-text">Weekly Report</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-3 text-center">
          <p className="text-2xl font-bold font-display">{workoutsThisWeek}/7</p>
          <p className="text-[10px] text-muted-foreground">Workouts</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 }} className="glass-card p-3 text-center">
          <p className="text-2xl font-bold font-display">{streakDaysThisWeek}/7</p>
          <p className="text-[10px] text-muted-foreground">Streak Days</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card p-3 text-center">
          <p className="text-2xl font-bold font-display">{avgWater.toFixed(1)}L</p>
          <p className="text-[10px] text-muted-foreground">Avg Water</p>
        </motion.div>
      </div>

      {/* Water Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">💧 Water Intake (L)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={last7Days}>
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} width={25} />
            <Tooltip contentStyle={{ background: 'hsl(250, 20%, 14%)', border: '1px solid hsl(250, 30%, 25%)', borderRadius: '8px', fontSize: '12px' }} />
            <Bar dataKey="water" fill="hsl(220, 70%, 55%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Workout Chart */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">💪 Workout Completion</h3>
        <div className="flex gap-2">
          {last7Days.map((d, i) => (
            <div key={i} className="flex-1 text-center">
              <div className={`w-full aspect-square rounded-lg flex items-center justify-center text-lg ${
                d.workout ? 'bg-success/20' : 'bg-muted/30'
              }`}>
                {d.workout ? '✅' : '❌'}
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{d.name}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Weight Trend */}
      {weightData.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-4">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">⚖️ Weight Trend</h3>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(250, 20%, 20%)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} domain={['auto', 'auto']} width={30} />
              <Line type="monotone" dataKey="weight" stroke="hsl(260, 80%, 65%)" strokeWidth={2} dot={{ fill: 'hsl(260, 80%, 65%)' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Motivational Insight */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-2">💡 Weekly Insight</h3>
        <p className="text-sm text-foreground/80">
          {workoutsThisWeek >= 5
            ? "Amazing week! 🔥 You're killing it with consistency. Keep this momentum going!"
            : workoutsThisWeek >= 3
            ? "Good effort this week! 💪 Try to hit 5+ workouts next week for better results."
            : "Room for improvement! 📈 Start small - aim for at least 3 workouts next week."
          }
        </p>
      </motion.div>
    </div>
  );
};

export default WeeklyReport;
