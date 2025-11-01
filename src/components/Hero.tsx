import { motion } from 'framer-motion';
import { ArrowDown, Download, ArrowDownRight } from 'lucide-react';
import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

export const Hero = () => {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async () => {}, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#c8d8e4] to-[#f2f2f2] dark:from-gray-900 dark:to-gray-800"
    >
      {/* 🌀 Particle Background */}
      <div className="absolute inset-0 -z-10">
        <Particles
          id="tsparticles"
          init={particlesInit}
          loaded={particlesLoaded}
          options={{
            background: { color: 'transparent' },
            fpsLimit: 60,
            particles: {
              number: { value: 50 },
              color: { value: '#a0aec0' },
              opacity: { value: 0.3 },
              size: { value: 2 },
              move: {
                enable: true,
                speed: 0.6,
                direction: 'none',
                outModes: 'out',
                random: true,
              },
              blur: { enable: true, amount: 1.5 },
            },
            detectRetina: true,
          }}
        />
      </div>

      {/* Existing Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-[#2b6777]/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-[#2b6777]/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ bottom: '10%', right: '10%' }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="text-[#193840] dark:text-[#f5db31]">
                Anirudha Chavan
              </span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Hi, I'm{' '}
              <span className="font-semibold text-[#2b6777] dark:text-[#f5db31]">
                Anirudha Chavan
              </span>
              , currently pursuing my MBA in Operations & Business Analytics. I
              specialize in using data-driven tools and analytical techniques to
              improve operational efficiency, optimize supply chain decisions,
              and create impactful visualizations. My portfolio reflects a blend
              of analytical depth and creative design, demonstrating how data
              and visualization can work together to drive meaningful insights.
            </motion.p>

            {/* Buttons with Animation */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.button
                onClick={scrollToPortfolio}
                className="px-8 py-4 bg-[#2b6777] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#234d5a] transition-colors"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 10px 30px rgba(43, 103, 119, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                Explore My Work
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <ArrowDownRight size={20} />
                </motion.div>
              </motion.button>

              <motion.a
                href="https://drive.google.com/file/d/1eg88G3fDMz2pyGhJTJ2kNJO4ucXcJ_pk/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white dark:bg-gray-800 text-[#2b6777] dark:text-[#f5db31] border-2 border-[#2b6777] dark:border-[#f5db31] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#f5db31] dark:hover:text-gray-900 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                >
                  <Download size={20} />
                </motion.div>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center"
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#2b6777] to-[#f5db31] rounded-full blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white dark:border-gray-700 shadow-2xl">
                <img
                  src="/Gemini_Generated_Image_fym8uwfym8uwfym8.png"
                  alt="Anirudha Chavan"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#f5db31] rounded-full flex items-center justify-center shadow-xl"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <span className="text-4xl">✨</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Icon */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ArrowDown className="text-[#2b6777] dark:text-[#f5db31]" size={32} />
      </motion.div>
    </section>
  );
};


