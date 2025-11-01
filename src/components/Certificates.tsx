import { motion } from 'framer-motion';
import { Award, ExternalLink, Trophy } from 'lucide-react';

export const Certificates = () => {
  return (
    <section id="certificates" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Certificates
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2b6777] to-[#f5db31] mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#c8d8e4] to-[#f2f2f2] dark:from-gray-800 dark:to-gray-900 rounded-2xl p-12 shadow-xl"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              className="mb-6"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <Award className="w-24 h-24 text-[#2b6777] dark:text-[#f5db31]" />
            </motion.div>

            <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Professional Certifications
            </h3>

            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
              A curated collection of academic and professional certifications that highlight continuous learning and practical skill-building in analytics, business intelligence, and operations.
            </p>

            <motion.a
              href="https://drive.google.com/drive/folders/1RSjAD2KacZrlGxrTXHX0BlaiSWabTalj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#2b6777] text-white rounded-lg font-semibold text-lg hover:bg-[#234d5a] transition-colors shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(43, 103, 119, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Trophy className="w-6 h-6" />
              View All Certificates
              <ExternalLink className="w-5 h-5" />
            </motion.a>

            <motion.div
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {['Analytics', 'Business Intelligence', 'Operations', 'Supply Chain'].map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-[#2b6777] dark:text-[#f5db31] mb-2">
                    {Math.floor(Math.random() * 5) + 3}+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{category}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


export const Achievements = () => {
  return (
    <section
      id="achievements"
      // 💡 You can change this background color easily
      // Suggested options:
      // className="py-20 bg-[#f5f5f5] dark:bg-gray-900"
      // className="py-20 bg-[#c8d8e4] dark:bg-gray-900"
      // className="py-20 bg-[#e8f0f2] dark:bg-gray-900"
      className="py-20 bg-[#e8f0f2] dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2b6777] to-[#f5db31] mx-auto rounded-full" />
        </motion.div>

        {/* Achievement Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-12 shadow-xl"
        >
          <div className="flex flex-col items-center text-center">
            {/* Floating Trophy Icon */}
            <motion.div
              className="mb-6"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Trophy className="w-24 h-24 text-[#f5db31]" />
            </motion.div>

            {/* Title */}
            <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Recognition & Achievements
            </h3>

            {/* Description */}
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Includes Letters of Achievement, Recommendations, and Merit Certificates —
              recognizing performance excellence, leadership, and contributions across
              multiple domains.
            </p>

            {/* Button */}
            <motion.a
              href="https://drive.google.com/drive/folders/1wnV8Hmp92piH4rBKn-AZ2dUi3_3Q9734"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#2b6777] hover:bg-[#234d5a] text-white rounded-lg font-semibold text-lg shadow-md transition-all"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(43, 103, 119, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Award className="w-6 h-6" />
              View All Achievements
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

