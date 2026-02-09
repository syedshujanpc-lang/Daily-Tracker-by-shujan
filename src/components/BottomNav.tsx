import { motion } from 'framer-motion';
import { 
  LayoutDashboard, CalendarDays, User, Dumbbell, UtensilsCrossed, 
  BarChart3, BookHeart, Moon, Target, Pencil 
} from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
  { id: 'streak', icon: CalendarDays, label: 'Streak' },
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'exercise', icon: Dumbbell, label: 'Exercise' },
  { id: 'diet', icon: UtensilsCrossed, label: 'Diet' },
  { id: 'report', icon: BarChart3, label: 'Report' },
  { id: 'more', icon: BookHeart, label: 'More' },
];

const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/30">
      <div className="max-w-lg mx-auto flex items-center justify-around px-1 py-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center py-2 px-2 min-w-0 flex-1"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 gradient-primary rounded-xl opacity-20"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <Icon 
                className={`w-5 h-5 transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`} 
              />
              <span 
                className={`text-[10px] mt-0.5 transition-colors ${isActive ? 'text-primary font-medium' : 'text-muted-foreground'}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
