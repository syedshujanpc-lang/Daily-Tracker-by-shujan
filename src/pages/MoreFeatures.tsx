import { useState } from 'react';
import { motion } from 'framer-motion';
import { storage, HabitData, SleepLog, JournalEntry, GoalData } from '@/utils/local-storage';
import { getISTDateString } from '@/utils/ist-date';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Moon, Target, Pencil, Sparkles, Plus, Check, Trash2 } from 'lucide-react';

type SubTab = 'habits' | 'sleep' | 'goals' | 'journal';

const MoreFeatures = () => {
  const [subTab, setSubTab] = useState<SubTab>('habits');

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold font-display gradient-text">More Features</h1>

      {/* Sub tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {([
          { id: 'habits', icon: Sparkles, label: 'Habits' },
          { id: 'sleep', icon: Moon, label: 'Sleep' },
          { id: 'goals', icon: Target, label: 'Goals' },
          { id: 'journal', icon: Pencil, label: 'Journal' },
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              subTab === tab.id ? 'gradient-primary text-primary-foreground' : 'bg-muted/30 text-muted-foreground'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'habits' && <HabitsSection />}
      {subTab === 'sleep' && <SleepSection />}
      {subTab === 'goals' && <GoalsSection />}
      {subTab === 'journal' && <JournalSection />}
    </div>
  );
};

const HabitsSection = () => {
  const [habits, setHabits] = useState<HabitData[]>(storage.getHabits());
  const [newHabit, setNewHabit] = useState('');
  const today = getISTDateString();

  const addHabit = () => {
    if (!newHabit.trim()) return;
    const updated = [...habits, { id: Date.now().toString(), name: newHabit, icon: '⭐', completedDays: [] }];
    setHabits(updated);
    storage.setHabits(updated);
    setNewHabit('');
  };

  const toggleHabit = (id: string) => {
    const updated = habits.map(h => {
      if (h.id !== id) return h;
      const done = h.completedDays.includes(today);
      return { ...h, completedDays: done ? h.completedDays.filter(d => d !== today) : [...h.completedDays, today] };
    });
    setHabits(updated);
    storage.setHabits(updated);
  };

  const removeHabit = (id: string) => {
    const updated = habits.filter(h => h.id !== id);
    setHabits(updated);
    storage.setHabits(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input value={newHabit} onChange={e => setNewHabit(e.target.value)} placeholder="Add new habit..." className="bg-muted/30 border-border/50" onKeyDown={e => e.key === 'Enter' && addHabit()} />
        <Button onClick={addHabit} size="icon" className="gradient-primary text-primary-foreground"><Plus className="w-4 h-4" /></Button>
      </div>
      {habits.length === 0 && <p className="text-sm text-muted-foreground text-center py-6">No habits yet. Add one above!</p>}
      {habits.map(h => {
        const done = h.completedDays.includes(today);
        return (
          <motion.div key={h.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-3 flex items-center gap-3">
            <button onClick={() => toggleHabit(h.id)} className={`w-8 h-8 rounded-lg flex items-center justify-center ${done ? 'bg-success/20 text-success' : 'bg-muted/30 text-muted-foreground'}`}>
              {done ? <Check className="w-4 h-4" /> : <span className="text-xs">○</span>}
            </button>
            <span className={`flex-1 text-sm ${done ? 'line-through text-muted-foreground' : ''}`}>{h.name}</span>
            <span className="text-xs text-muted-foreground">{h.completedDays.length}d</span>
            <button onClick={() => removeHabit(h.id)} className="text-destructive/50 hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
          </motion.div>
        );
      })}
    </div>
  );
};

const SleepSection = () => {
  const [sleepLog, setSleepLog] = useState(storage.getSleepLog());
  const today = getISTDateString();
  const todaySleep = sleepLog[today];
  const [hours, setHours] = useState(todaySleep?.hours || 7);
  const [quality, setQuality] = useState<'poor' | 'fair' | 'good' | 'excellent'>(todaySleep?.quality || 'good');

  const saveSleep = () => {
    const updated = { ...sleepLog, [today]: { hours, quality: quality as any } };
    setSleepLog(updated);
    storage.setSleepLog(updated);
  };

  const recommendation = hours < 6 ? "You need more sleep! Aim for 7-9 hours." : hours > 9 ? "You might be oversleeping. 7-9 hours is ideal." : "Great sleep duration! Keep it consistent.";

  return (
    <div className="space-y-4">
      <div className="glass-card p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">🌙 Log Today's Sleep</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Hours Slept</label>
            <Input type="number" value={hours} onChange={e => setHours(+e.target.value)} min={0} max={24} step={0.5} className="bg-muted/30 border-border/50" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Quality</label>
            <div className="flex gap-2 mt-1">
              {(['poor', 'fair', 'good', 'excellent'] as const).map(q => (
                <button key={q} onClick={() => setQuality(q)} className={`flex-1 py-2 rounded-lg text-xs capitalize ${quality === q ? 'gradient-primary text-primary-foreground' : 'bg-muted/30 text-muted-foreground'}`}>
                  {q}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={saveSleep} className="w-full gradient-primary text-primary-foreground">Save Sleep Log</Button>
        </div>
      </div>
      <div className="glass-card p-4">
        <p className="text-sm text-muted-foreground">💡 {recommendation}</p>
      </div>
    </div>
  );
};

const GoalsSection = () => {
  const [goals, setGoals] = useState<GoalData[]>(storage.getGoals());
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');

  const addGoal = () => {
    if (!title.trim()) return;
    const updated = [...goals, { id: Date.now().toString(), title, target, deadline: '', completed: false }];
    setGoals(updated);
    storage.setGoals(updated);
    setTitle('');
    setTarget('');
  };

  const toggleGoal = (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g);
    setGoals(updated);
    storage.setGoals(updated);
  };

  const removeGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    storage.setGoals(updated);
  };

  return (
    <div className="space-y-3">
      <div className="glass-card p-4 space-y-2">
        <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Goal title..." className="bg-muted/30 border-border/50" />
        <Input value={target} onChange={e => setTarget(e.target.value)} placeholder="Target (e.g., Lose 5kg)" className="bg-muted/30 border-border/50" />
        <Button onClick={addGoal} className="w-full gradient-primary text-primary-foreground"><Plus className="w-4 h-4 mr-1" /> Add Goal</Button>
      </div>
      {goals.map(g => (
        <div key={g.id} className="glass-card p-3 flex items-center gap-3">
          <button onClick={() => toggleGoal(g.id)} className={`w-8 h-8 rounded-lg flex items-center justify-center ${g.completed ? 'bg-success/20 text-success' : 'bg-muted/30 text-muted-foreground'}`}>
            {g.completed ? <Check className="w-4 h-4" /> : '○'}
          </button>
          <div className="flex-1">
            <p className={`text-sm font-medium ${g.completed ? 'line-through text-muted-foreground' : ''}`}>{g.title}</p>
            {g.target && <p className="text-xs text-muted-foreground">{g.target}</p>}
          </div>
          <button onClick={() => removeGoal(g.id)} className="text-destructive/50 hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
        </div>
      ))}
    </div>
  );
};

const JournalSection = () => {
  const [journal, setJournal] = useState<JournalEntry[]>(storage.getJournal());
  const today = getISTDateString();
  const todayEntry = journal.find(j => j.date === today);
  const [content, setContent] = useState(todayEntry?.content || '');
  const [mood, setMood] = useState<'great' | 'good' | 'okay' | 'bad' | 'terrible'>(todayEntry?.mood || 'good');

  const saveEntry = () => {
    const filtered = journal.filter(j => j.date !== today);
    const updated = [...filtered, { date: today, content, mood: mood as any }];
    setJournal(updated);
    storage.setJournal(updated);
  };

  const moods = [
    { value: 'great', emoji: '😄' },
    { value: 'good', emoji: '🙂' },
    { value: 'okay', emoji: '😐' },
    { value: 'bad', emoji: '😞' },
    { value: 'terrible', emoji: '😢' },
  ];

  return (
    <div className="space-y-4">
      <div className="glass-card p-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">📝 Today's Reflection</h3>
        <div>
          <label className="text-xs text-muted-foreground">How are you feeling?</label>
          <div className="flex gap-2 mt-1">
            {moods.map(m => (
              <button key={m.value} onClick={() => setMood(m.value as typeof mood)} className={`flex-1 py-2 rounded-lg text-xl ${mood === m.value ? 'bg-primary/20 ring-1 ring-primary' : 'bg-muted/30'}`}>
                {m.emoji}
              </button>
            ))}
          </div>
        </div>
        <Textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write your thoughts..." className="bg-muted/30 border-border/50 min-h-[120px]" />
        <Button onClick={saveEntry} className="w-full gradient-primary text-primary-foreground">Save Entry</Button>
      </div>

      {/* Past Entries */}
      {journal.filter(j => j.date !== today).slice(-5).reverse().map(entry => (
        <div key={entry.date} className="glass-card p-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-muted-foreground">{entry.date}</span>
            <span>{moods.find(m => m.value === entry.mood)?.emoji}</span>
          </div>
          <p className="text-sm text-foreground/80">{entry.content}</p>
        </div>
      ))}
    </div>
  );
};

export default MoreFeatures;
