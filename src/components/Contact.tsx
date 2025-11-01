import { motion } from 'framer-motion';
import { Mail, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    setSubmitStatus('success');
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2b6777] to-[#f5db31] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                Let's Connect
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I'm always interested in discussing new opportunities, collaborations, or just having a conversation about data analytics and operations management.
              </p>
            </div>

            <div className="space-y-6">
              <motion.a
                href="mailto:aniruddha9203@gmail.com"
                className="flex items-center gap-4 p-4 bg-[#c8d8e4] dark:bg-gray-800 rounded-lg hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#f5db31] dark:hover:text-gray-900 transition-all group"
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="p-3 bg-white dark:bg-gray-700 rounded-lg group-hover:bg-white/20 transition-colors">
                  <Mail className="w-6 h-6 text-[#2b6777] dark:text-[#f5db31] group-hover:text-white dark:group-hover:text-gray-900" />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-sm opacity-70">aniruddha9203@gmail.com</div>
                </div>
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/anirudha-chavan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#c8d8e4] dark:bg-gray-800 rounded-lg hover:bg-[#0077b5] hover:text-white transition-all group"
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="p-3 bg-white dark:bg-gray-700 rounded-lg group-hover:bg-white/20 transition-colors">
                  <Linkedin className="w-6 h-6 text-[#0077b5] group-hover:text-white" />
                </div>
                <div>
                  <div className="font-semibold">LinkedIn</div>
                  <div className="text-sm opacity-80">linkedin.com/in/anirudha-chavan</div>
                </div>
              </motion.a>
            </div>

            <motion.div
              className="p-6 bg-gradient-to-br from-[#2b6777] to-[#1a4a57] dark:from-[#f5db31] dark:to-[#e0c720] rounded-xl text-white dark:text-gray-900"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-2">Currently Open To</h4>
              <ul className="space-y-2 text-sm opacity-90">
                <li>• Full-time opportunities in Operations & Analytics</li>
                <li>• Supply Chain consulting projects</li>
                <li>• Data visualization & dashboard development</li>
                <li>• Collaborative research initiatives</li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-[#c8d8e4] dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Send a Message
              </h3>

              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border-2 border-transparent focus:border-[#2b6777] dark:focus:border-[#f5db31] outline-none transition-colors text-gray-900 dark:text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border-2 border-transparent focus:border-[#2b6777] dark:focus:border-[#f5db31] outline-none transition-colors text-gray-900 dark:text-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border-2 border-transparent focus:border-[#2b6777] dark:focus:border-[#f5db31] outline-none transition-colors text-gray-900 dark:text-white resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-[#2b6777] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#234d5a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : submitStatus === 'success' ? (
                    'Message Sent!'
                  ) : (
                    <>
                      Send Message
                      <Send size={20} />
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-600 dark:text-green-400 font-semibold"
                  >
                    Thank you for reaching out! I'll get back to you soon.
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400"
      >
        <p className="text-sm">
          Anirudha M. Chavan | Navi Mumbai, Maharashtra
        </p>
      </motion.footer>
    </section>
  );
};
