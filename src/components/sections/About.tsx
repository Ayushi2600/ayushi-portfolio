import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { FiCode, FiDatabase, FiCpu } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 max-w-7xl mx-auto">
      <SectionTitle 
        title="About Me" 
        subtitle="Bridging the gap between blockchain technology and intuitive user experiences."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-display font-bold mb-4">
            Hello! I'm <span className="text-gradient">Ayushi Dhiman</span>
          </h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            I'm a Junior Solana Blockchain and Frontend Developer with a passion for building 
            decentralized applications that are both powerful and easy to use. Over the past year, 
            I've specialized in creating seamless connections between Web3 smart contracts and 
            React-based frontends.
          </p>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Currently working at Metabyte Technologies, I focus on wallet integrations, API development, 
            and building responsive user interfaces. My goal is to contribute to the growing Web3 
            ecosystem by making blockchain technology accessible to everyone.
          </p>

          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">1+</div>
              <div className="text-sm text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">5+</div>
              <div className="text-sm text-gray-400">Projects Completed</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-6"
        >
          <div className="glass p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-lg">
              <FiCode className="text-primary text-xl" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Frontend Development</h4>
              <p className="text-gray-400 text-sm">
                Building responsive and interactive UIs with React, TypeScript, and modern CSS frameworks.
              </p>
            </div>
          </div>
          <div className="glass p-6 flex items-start gap-4">
            <div className="p-3 bg-secondary/20 rounded-lg">
              <FiCpu className="text-secondary text-xl" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Blockchain Integration</h4>
              <p className="text-gray-400 text-sm">
                Developing Solana smart contracts with Anchor and integrating wallets like Phantom.
              </p>
            </div>
          </div>
          <div className="glass p-6 flex items-start gap-4">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <FiDatabase className="text-green-400 text-xl" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Backend & APIs</h4>
              <p className="text-gray-400 text-sm">
                Designing RESTful APIs with Node.js, Express, Prisma ORM, and PostgreSQL databases.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;