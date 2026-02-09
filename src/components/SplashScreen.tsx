import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 600);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gradient-primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Floating orbs */}
          <motion.div
            className="absolute w-72 h-72 rounded-full bg-accent/20 blur-3xl"
            animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ top: '15%', left: '10%' }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-secondary/20 blur-3xl"
            animate={{ x: [0, -40, 30, 0], y: [0, 30, -50, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ bottom: '10%', right: '5%' }}
          />

          {/* Logo/Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="text-7xl mb-6"
          >
            🚀
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
            className="text-5xl md:text-6xl font-bold font-display text-primary-foreground text-shadow-glow tracking-tight"
          >
            Daily Tracker
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
            className="text-xl md:text-2xl text-primary-foreground/70 mt-3 font-light tracking-widest"
          >
            by SHUJAN
          </motion.p>

          {/* Loading bar */}
          <motion.div
            className="mt-10 w-48 h-1 rounded-full bg-primary-foreground/20 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.div
              className="h-full rounded-full bg-primary-foreground"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.3, duration: 1.2, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
