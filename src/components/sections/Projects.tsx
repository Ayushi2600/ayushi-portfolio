import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';

const projects = [
  {
    title: 'Swap DApp',
    description: 'Decentralized swap application with React frontend and smart contract integration. Includes manual swaps and Raydium AMM functionality.',
    tech: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Solana'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Task Management App',
    description: 'Full-stack task management system with responsive frontend and robust backend API.',
    tech: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'AI Post Scheduler',
    description: 'Platform that generates posts using AI and schedules them for automatic publishing.',
    tech: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'AI'],
    gradient: 'from-green-500 to-emerald-500',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
      <SectionTitle 
        title="Featured Projects" 
        subtitle="Here are some of my recent works that combine blockchain technology with modern frontend development."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass p-6 hover:shadow-xl hover:shadow-primary/10 transition-all group"
          >
            <div className={`h-2 w-20 bg-gradient-to-r ${project.gradient} rounded-full mb-6`} />
            
            <h3 className="text-xl font-display font-bold mb-2">{project.title}</h3>
            <p className="text-gray-400 mb-4">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span key={tech} className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FiGithub size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FiExternalLink size={20} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;