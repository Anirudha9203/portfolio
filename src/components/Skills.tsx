import { motion } from 'framer-motion';
import {
  Database,
  TrendingUp,
  Brain,
  Users,
  MessageCircle,
  Lightbulb,
  Image,
  Film,
} from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: 'technical' | 'soft' | 'creative';
}

const skills: Skill[] = [
  { name: 'Excel', level: 95, category: 'technical' },
  { name: 'Power BI', level: 90, category: 'technical' },
  { name: 'Forecasting', level: 85, category: 'technical' },
  { name: 'Python (Basics)', level: 70, category: 'technical' },
  { name: 'Project Management', level: 88, category: 'technical' },
  { name: 'Data Analysis', level: 92, category: 'technical' },
  { name: 'Logistics Optimization', level: 85, category: 'technical' },
  { name: 'Machine Learning', level: 75, category: 'technical' },
  { name: 'Analytical Thinking', level: 95, category: 'soft' },
  { name: 'Communication', level: 90, category: 'soft' },
  { name: 'Problem Solving', level: 93, category: 'soft' },
  { name: 'Team Leadership', level: 87, category: 'soft' },
  { name: 'Photoshop', level: 92, category: 'creative' },
  { name: 'Illustrator/ Canva', level: 88, category: 'creative' },
  { name: 'After Effects', level: 85, category: 'creative' },
];

const categoryIcons = {
  technical: <Database className="w-6 h-6" />,
  soft: <Users className="w-6 h-6" />,
  creative: <Image className="w-6 h-6" />,
};

const categoryColors = {
  technical: 'from-[#2b6777] to-[#1a4a57]',
  soft: 'from-[#f5db31] to-[#e0c720]',
  creative: 'from-purple-500 to-pink-500',
};

export const Skills = () => {
  const technicalSkills = skills.filter((s) => s.category === 'technical');
  const softSkills = skills.filter((s) => s.category === 'soft');
  const creativeSkills = skills.filter((s) => s.category === 'creative');

  const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="mb-6"
    >
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-gray-900 dark:text-white">
          {skill.name}
        </span>
        <span className="text-[#2b6777] dark:text-[#f5db31] font-bold">
          {skill.level}%
        </span>
      </div>
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.05 + 0.2,
            duration: 1,
            ease: 'easeOut',
          }}
          className={`h-full bg-gradient-to-r ${
            categoryColors[skill.category]
          } rounded-full`}
        />
      </div>
    </motion.div>
  );

  const SkillBubble = ({ skill, index }: { skill: Skill; index: number }) => {
    const size = 60 + skill.level * 0.8;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        whileHover={{ scale: 1.1, zIndex: 10 }}
        className="absolute"
        style={{
          width: size,
          height: size,
          left: `${Math.random() * 80 + 10}%`,
          top: `${Math.random() * 80 + 10}%`,
        }}
      >
        <div
          className={`w-full h-full rounded-full bg-gradient-to-br ${
            categoryColors[skill.category]
          } flex items-center justify-center shadow-lg`}
        >
          <div className="text-center">
            <div className="text-white font-bold text-xs">{skill.name}</div>
            <div className="text-white text-xs opacity-80">{skill.level}%</div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-[#c8d8e4] to-[#f2f2f2] dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2b6777] to-[#f5db31] mx-auto rounded-full" />
        </motion.div>

        <div className="hidden md:block mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#2b6777]/5 to-[#f5db31]/5" />
            {skills.map((skill, index) => (
              <SkillBubble key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
          <div className="flex justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#2b6777] to-[#1a4a57]" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Technical
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#f5db31] to-[#e0c720]" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Soft Skills
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Creative
              </span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-[#2b6777] text-white rounded-lg">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Technical Skills
              </h3>
            </div>
            {technicalSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-[#f5db31] text-gray-900 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Soft Skills
              </h3>
            </div>
            {softSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg">
                <Image className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Creative Tools
              </h3>
            </div>
            {creativeSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
