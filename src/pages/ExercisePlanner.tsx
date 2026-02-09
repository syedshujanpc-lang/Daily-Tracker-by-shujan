import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { storage, UserProfile } from '@/utils/local-storage';
import { getGymPlan, getHomePlan, WorkoutDay } from '@/utils/exercise-plans';
import { getTransformationTimeline, getBestExerciseTime } from '@/utils/health-calculator';
import { getISTDateString } from '@/utils/ist-date';
import { Button } from '@/components/ui/button';
import { Dumbbell, Home, Clock, TrendingUp, Check } from 'lucide-react';

const equipmentOptions = ['dumbbells', 'barbells', 'bands', 'pull_up_bar', 'bench', 'kettlebell'];

const ExercisePlanner = () => {
  const [profile, setProfile] = useState<UserProfile | null>(storage.getProfile());
  const [workoutType, setWorkoutType] = useState<'gym' | 'home'>(profile?.workoutType || 'gym');
  const [equipment, setEquipment] = useState<string[]>(profile?.equipment || []);
  const [fitnessLevel, setFitnessLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(profile?.fitnessLevel || 'beginner');
  const [workoutLog, setWorkoutLog] = useState(storage.getWorkoutLog());
  const today = getISTDateString();

  const toggleEquipment = (eq: string) => {
    setEquipment(prev => prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]);
  };

  const currentProfile: UserProfile = {
    ...(profile || { weight: 70, height: 170, age: 25, gender: 'male' as const, activityLevel: 'moderate' as const, goal: 'maintain' as const, dietPreference: 'nonveg' as const }),
    workoutType,
    equipment,
    fitnessLevel: fitnessLevel as any,
  };

  const plan = workoutType === 'gym' ? getGymPlan(currentProfile) : getHomePlan(currentProfile);
  const timeline = getTransformationTimeline(currentProfile);
  const bestTime = getBestExerciseTime();
  const todayDone = workoutLog[today] || false;

  const toggleWorkoutDone = () => {
    const updated = { ...workoutLog, [today]: !todayDone };
    setWorkoutLog(updated);
    storage.setWorkoutLog(updated);
  };

  // Save settings back
  useEffect(() => {
    if (profile) {
      storage.setProfile({ ...profile, workoutType, equipment, fitnessLevel: fitnessLevel as any });
    }
  }, [workoutType, equipment, fitnessLevel]);

  const dayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Asia/Kolkata' });
  const todayPlan = plan.find(p => p.day === dayOfWeek);

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold font-display gradient-text">Exercise Planner</h1>

      {/* Workout Type Toggle */}
      <div className="flex gap-2">
        <Button
          variant={workoutType === 'gym' ? 'default' : 'outline'}
          onClick={() => setWorkoutType('gym')}
          className={`flex-1 ${workoutType === 'gym' ? 'gradient-primary text-primary-foreground' : ''}`}
        >
          <Dumbbell className="w-4 h-4 mr-2" /> Gym
        </Button>
        <Button
          variant={workoutType === 'home' ? 'default' : 'outline'}
          onClick={() => setWorkoutType('home')}
          className={`flex-1 ${workoutType === 'home' ? 'gradient-primary text-primary-foreground' : ''}`}
        >
          <Home className="w-4 h-4 mr-2" /> Home
        </Button>
      </div>

      {/* Fitness Level */}
      <div className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-2">Fitness Level</h3>
        <div className="flex gap-2">
          {(['beginner', 'intermediate', 'advanced'] as const).map(level => (
            <button
              key={level}
              onClick={() => setFitnessLevel(level)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${
                fitnessLevel === level ? 'gradient-primary text-primary-foreground' : 'bg-muted/30 text-muted-foreground'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Equipment */}
      {workoutType === 'home' && (
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold text-muted-foreground mb-2">Available Equipment</h3>
          <div className="flex flex-wrap gap-2">
            {equipmentOptions.map(eq => (
              <button
                key={eq}
                onClick={() => toggleEquipment(eq)}
                className={`px-3 py-1.5 rounded-full text-xs capitalize transition-colors ${
                  equipment.includes(eq) ? 'gradient-primary text-primary-foreground' : 'bg-muted/30 text-muted-foreground'
                }`}
              >
                {eq.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mark Today Done */}
      <motion.button
        onClick={toggleWorkoutDone}
        whileTap={{ scale: 0.97 }}
        className={`w-full glass-card p-4 flex items-center justify-center gap-2 font-semibold ${
          todayDone ? 'border-success/30' : ''
        }`}
      >
        {todayDone ? (
          <><Check className="w-5 h-5 text-success" /> <span className="text-success">Workout Done! ✅</span></>
        ) : (
          <span className="text-primary">Mark Workout Complete</span>
        )}
      </motion.button>

      {/* Best Time */}
      <div className="glass-card p-4 flex items-start gap-3">
        <Clock className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium">Best Time to Exercise</p>
          <p className="text-xs text-muted-foreground">{bestTime}</p>
        </div>
      </div>

      {/* Transformation Timeline */}
      <div className="glass-card p-4 flex items-start gap-3">
        <TrendingUp className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium">Transformation Timeline</p>
          <p className="text-xs text-muted-foreground">{timeline}</p>
        </div>
      </div>

      {/* Today's Workout (highlighted) */}
      {todayPlan && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 border border-primary/20">
          <h3 className="text-sm font-semibold gradient-text mb-1">📍 Today — {todayPlan.focus}</h3>
          <p className="text-xs text-muted-foreground mb-3">{todayPlan.duration}</p>
          <div className="space-y-2">
            {todayPlan.exercises.map((ex, i) => (
              <div key={i} className="flex items-center justify-between bg-muted/20 rounded-lg px-3 py-2">
                <span className="text-sm">{ex.name}</span>
                <span className="text-xs text-muted-foreground">{ex.sets > 0 ? `${ex.sets}×${ex.reps}` : ex.reps}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Full Week Plan */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">Full Weekly Plan</h3>
        {plan.filter(d => d.day !== dayOfWeek).map((day) => (
          <div key={day.day} className="glass-card p-3">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium">{day.day} — {day.focus}</h4>
              <span className="text-xs text-muted-foreground">{day.duration}</span>
            </div>
            <div className="space-y-1">
              {day.exercises.map((ex, i) => (
                <div key={i} className="flex justify-between text-xs text-muted-foreground">
                  <span>{ex.name}</span>
                  <span>{ex.sets > 0 ? `${ex.sets}×${ex.reps}` : ex.reps}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExercisePlanner;
