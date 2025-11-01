import { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface CustomScrollbarProps {
  theme: 'light' | 'dark';
}

export const CustomScrollbar = ({ theme }: CustomScrollbarProps) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('home');
  const progressValue = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      progressValue.set(progress);

      // Determine which section is active
      const sections = [
        { id: 'home', progress: 0 },
        { id: 'portfolio', progress: 25 },
        { id: 'skills', progress: 50 },
        { id: 'certificates', progress: 65 },
        { id: 'achievements', progress: 80 },
        { id: 'contact', progress: 95 },
      ];

      let current = 'home';
      for (let i = 0; i < sections.length; i++) {
        if (progress >= sections[i].progress) current = sections[i].id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [progressValue]);

  const sections = [
    { id: 'home', name: 'Home', progress: 0 },
    { id: 'portfolio', name: 'Portfolio', progress: 25 },
    { id: 'skills', name: 'Skills', progress: 50 },
    { id: 'certificates', name: 'Certificates', progress: 65 },
    { id: 'achievements', name: 'Achievements', progress: 80 },
    { id: 'contact', name: 'Contact', progress: 95 },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // Continuous orbit rotation
  const orbitRotation = useTransform(progressValue, [0, 100], [0, 360]);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
      <div className="relative">
        {/* Scroll Track */}
        <div
          className={`w-1 h-72 rounded-full ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-300'
          }`}
        >
          <motion.div
            className="w-full bg-gradient-to-b from-[#2b6777] to-[#c8d8e4] rounded-full"
            style={{ height: `${scrollProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Section Dots */}
        <div className="absolute -left-3 top-0 bottom-0 flex flex-col justify-between">
          {sections.map((section) => (
            <div key={section.id} className="relative flex items-center justify-center">
              <motion.button
                onClick={() => scrollToSection(section.id)}
                className={`group relative w-7 h-7 rounded-full border-2 transition-all duration-300 ${
                  activeSection === section.id
                    ? 'bg-[#2b6777] border-[#2b6777] scale-125'
                    : theme === 'dark'
                    ? 'bg-gray-800 border-gray-600 hover:border-[#2b6777]'
                    : 'bg-white border-gray-300 hover:border-[#2b6777]'
                }`}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
              >
                {/* Tooltip */}
                <motion.div
                  className={`absolute right-10 top-1/2 transform -translate-y-1/2 px-3 py-1 rounded-lg whitespace-nowrap text-sm font-medium ${
                    theme === 'dark'
                      ? 'bg-gray-800 text-white border border-gray-600'
                      : 'bg-white text-gray-900 border border-gray-300'
                  } shadow-lg pointer-events-none`}
                  initial={{ opacity: 0, x: 10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {section.name}
                </motion.div>
              </motion.button>

              {/* Orbiting Glow Marker — only for active section */}
              {activeSection === section.id && (
                <motion.div
                  className="absolute w-10 h-10 flex items-center justify-center"
                  style={{ rotate: orbitRotation }}
                >
                  <div
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full bg-[#f5db31]
                    shadow-[0_0_12px_4px_rgba(43,103,119,0.6)]"
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
