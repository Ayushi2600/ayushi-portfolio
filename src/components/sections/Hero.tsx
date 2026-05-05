import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 animate-gradient bg-[length:400%_400%] -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-6 glass text-sm font-medium"
        >
          <span className="text-primary">⚡</span> Solana Blockchain & Frontend Developer
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
          <span className="text-gradient">Ayushi Dhiman</span>
        </h1>
        
        <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-20">
          <TypeAnimation
            sequence={[
              'I build dApps on Solana',
              2000,
              'I create React interfaces',
              2000,
              'I connect Web3 to Web2',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>
        
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Bridging the gap between blockchain innovation and beautiful user experiences.
          1+ year of experience in smart contracts and frontend development.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 glass rounded-full font-semibold hover:bg-white/10 transition-colors"
          >
            Contact Me
          </a>
        </div>
        
        <div className="flex gap-6 justify-center mt-12">
          <a href="https://github.com/Ayushi2600" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FiGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/ayushidhiman2600" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FiLinkedin size={24} />
          </a>
          <a href="mailto:ayushidhiman666@gmail.com" className="text-gray-400 hover:text-white transition-colors">
            <FiMail size={24} />
          </a>
        </div>
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <FiArrowDown className="text-gray-400" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;