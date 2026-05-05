import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just open mail client
    window.location.href = `mailto:ayushidhiman666@gmail.com?subject=Portfolio Contact: ${formData.name}&body=${formData.message}%0A%0AFrom: ${formData.email}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-7xl mx-auto">
      <SectionTitle 
        title="Get In Touch" 
        subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
      />

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-display font-bold mb-6">
            Let's <span className="text-gradient">Connect</span>
          </h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Whether you have a question about blockchain development, want to discuss a potential project, 
            or just want to say hi, my inbox is always open. I'll try my best to get back to you soon!
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 glass rounded-full">
                <FiMail className="text-primary text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <a href="mailto:ayushidhiman666@gmail.com" className="hover:text-primary transition-colors">
                  ayushidhiman666@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 glass rounded-full">
                <FiPhone className="text-primary text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <a href="tel:+91639795003" className="hover:text-primary transition-colors">
                  +91 63979 50003
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 glass rounded-full">
                <FiMapPin className="text-primary text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p>Saharanpur, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="glass p-6 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              Send Message <FiSend />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;