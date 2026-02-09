import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { storage, UserProfile } from '@/utils/local-storage';
import { calcBMI, getBMICategory, calcWaterIntake, calcProtein, calcCalorieTarget, getSupplements } from '@/utils/health-calculator';
import { getISTDateString } from '@/utils/ist-date';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Droplets, Plus, Minus, Save } from 'lucide-react';

const BodyProfile = () => {
  const [profile, setProfile] = useState<Partial<UserProfile>>(() => storage.getProfile() || {
    weight: 70, height: 170, age: 25, gender: 'male',
    activityLevel: 'moderate', goal: 'maintain', dietPreference: 'nonveg',
    workoutType: 'gym', equipment: [], fitnessLevel: 'beginner',
  });
  const [waterLog, setWaterLog] = useState(storage.getWaterLog());
  const [saved, setSaved] = useState(false);

  const today = getISTDateString();
  const waterToday = waterLog[today] || 0;

  const saveProfile = () => {
    storage.setProfile(profile as UserProfile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addWater = (amount: number) => {
    const updated = { ...waterLog, [today]: Math.max(0, (waterLog[today] || 0) + amount) };
    setWaterLog(updated);
    storage.setWaterLog(updated);
  };

  const p = profile as UserProfile;
  const bmi = p.weight && p.height ? calcBMI(p.weight, p.height) : 0;
  const bmiCat = getBMICategory(bmi);
  const waterTarget = p.weight ? calcWaterIntake(p.weight) : 3;
  const protein = p.weight ? calcProtein(p) : 0;
  const calories = p.weight ? calcCalorieTarget(p) : 0;
  const supplements = p.weight ? getSupplements(p) : [];
  const waterPercent = Math.min(100, (waterToday / waterTarget) * 100);

  const updateField = (field: string, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const selectClasses = "w-full rounded-lg border border-input bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary";

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold font-display gradient-text">Body Profile</h1>

      {/* Basic Info */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">Basic Info</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground">Weight (kg)</label>
            <Input type="number" value={profile.weight || ''} onChange={e => updateField('weight', +e.target.value)} className="bg-muted/30 border-border/50" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Height (cm)</label>
            <Input type="number" value={profile.height || ''} onChange={e => updateField('height', +e.target.value)} className="bg-muted/30 border-border/50" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Age</label>
            <Input type="number" value={profile.age || ''} onChange={e => updateField('age', +e.target.value)} className="bg-muted/30 border-border/50" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Gender</label>
            <select value={profile.gender} onChange={e => updateField('gender', e.target.value)} className={selectClasses}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground">Activity Level</label>
            <select value={profile.activityLevel} onChange={e => updateField('activityLevel', e.target.value)} className={selectClasses}>
              <option value="sedentary">Sedentary</option>
              <option value="light">Light</option>
              <option value="moderate">Moderate</option>
              <option value="active">Active</option>
              <option value="very_active">Very Active</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Goal</label>
            <select value={profile.goal} onChange={e => updateField('goal', e.target.value)} className={selectClasses}>
              <option value="lose">Lose Weight</option>
              <option value="maintain">Maintain</option>
              <option value="gain">Gain Muscle</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground">Diet Preference</label>
          <select value={profile.dietPreference} onChange={e => updateField('dietPreference', e.target.value)} className={selectClasses}>
            <option value="veg">Vegetarian</option>
            <option value="nonveg">Non-Vegetarian</option>
            <option value="egg">Eggetarian</option>
          </select>
        </div>

        <Button onClick={saveProfile} className="w-full gradient-primary text-primary-foreground">
          <Save className="w-4 h-4 mr-2" />
          {saved ? 'Saved! ✅' : 'Save Profile'}
        </Button>
      </motion.div>

      {/* BMI Card */}
      {bmi > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
          <h3 className="text-sm font-semibold text-muted-foreground mb-2">BMI Calculator</h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold font-display">{bmi}</span>
              <span className={`ml-2 text-sm font-medium ${bmiCat.color}`}>{bmiCat.label}</span>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p>Calories: <strong className="text-foreground">{calories} kcal/day</strong></p>
              <p>Protein: <strong className="text-foreground">{protein}g/day</strong></p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Water Tracker */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
          <Droplets className="w-4 h-4 text-secondary" /> Water Intake Today
        </h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold font-display">{waterToday}L</span>
          <span className="text-sm text-muted-foreground">Target: {waterTarget}L</span>
        </div>
        <Progress value={waterPercent} className="h-3 mb-3 bg-muted" />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => addWater(-0.25)} className="flex-1">
            <Minus className="w-3 h-3 mr-1" /> 0.25L
          </Button>
          <Button size="sm" onClick={() => addWater(0.25)} className="flex-1 gradient-primary text-primary-foreground">
            <Plus className="w-3 h-3 mr-1" /> 0.25L
          </Button>
          <Button size="sm" onClick={() => addWater(0.5)} className="flex-1 gradient-primary text-primary-foreground">
            <Plus className="w-3 h-3 mr-1" /> 0.5L
          </Button>
        </div>
      </motion.div>

      {/* Supplements */}
      {supplements.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-4">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">💊 Supplement Recommendations</h3>
          <div className="space-y-2">
            {supplements.map((s, i) => (
              <div key={i} className="flex items-start gap-3 bg-muted/20 rounded-lg p-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.dose} — {s.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BodyProfile;
