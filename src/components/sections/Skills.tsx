import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 80 },
      { name: 'API Integration', level: 85 },
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Blockchain',
    icon: '⛓️',
    skills: [
      { name: 'Solana', level: 70 },
      { name: 'Anchor Framework', level: 65 },
      { name: 'Smart Contracts', level: 70 },
      { name: 'Wallet Integration', level: 80 },
      { name: 'Web3.js', level: 75 },
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Backend & Tools',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express', level: 75 },
      { name: 'Prisma ORM', level: 70 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'Git & GitHub', level: 85 },
    ],
    gradient: 'from-green-500 to-emerald-500',
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 max-w-7xl mx-auto">
      <SectionTitle 
        title="Tech Stack & Skills" 
        subtitle="Technologies I work with to bring ideas to life."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="glass p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{category.icon}</span>
              <h3 className="text-xl font-display font-bold">{category.title}</h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${category.gradient} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Other Tools */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <p className="text-gray-400 mb-3">Additional Tools & Technologies</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {['VSCode', 'Postman', 'Figma', 'Vite', 'Vercel', 'Netlify', 'Docker (Basics)'].map((tool) => (
            <span key={tool} className="px-4 py-1.5 glass text-sm">
              {tool}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;