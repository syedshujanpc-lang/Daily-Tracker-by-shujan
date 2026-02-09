import { useState, useCallback } from 'react';
import SplashScreen from '@/components/SplashScreen';
import BottomNav from '@/components/BottomNav';
import Dashboard from '@/pages/Dashboard';
import StreakCalendar from '@/pages/StreakCalendar';
import BodyProfile from '@/pages/BodyProfile';
import ExercisePlanner from '@/pages/ExercisePlanner';
import DietPlan from '@/pages/DietPlan';
import WeeklyReport from '@/pages/WeeklyReport';
import MoreFeatures from '@/pages/MoreFeatures';
import { motion, AnimatePresence } from 'framer-motion';

const Index = () => {
  const [splashDone, setSplashDone] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleSplashComplete = useCallback(() => setSplashDone(true), []);

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={setActiveTab} />;
      case 'streak': return <StreakCalendar />;
      case 'profile': return <BodyProfile />;
      case 'exercise': return <ExercisePlanner />;
      case 'diet': return <DietPlan />;
      case 'report': return <WeeklyReport />;
      case 'more': return <MoreFeatures />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}
      {splashDone && (
        <>
          <main className="pb-20 min-h-screen">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>
          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </>
      )}
    </div>
  );
};

export default Index;
