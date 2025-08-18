import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCopy, FiCheck, FiMail, FiGithub, FiExternalLink, FiMessageSquare, FiPhone, FiLinkedin, FiDownload } from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  // Contact details
  const phoneNumber = '917470712404';
  const whatsappNumber = '917470712404';
  const whatsappMessage = 'Hello! I came across your portfolio and would like to connect.';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const callUrl = `tel:${phoneNumber}`;
  const linkedinUrl = 'https://linkedin.com/in/mohammad-shakeel/';
  const handleDownloadResume = async () => {
    try {
      // Fetch the file as a blob
      const response = await fetch('/attached_assets/Resume-MD-Shakeel_1755202023443.pdf');
      if (!response.ok) throw new Error('Failed to fetch resume');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Resume-MD-Shakeel.pdf';
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }, 100);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback to direct download if blob method fails
      window.open('/attached_assets/Resume-MD-Shakeel_1755202023443.pdf', '_blank');
    }
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800" data-testid="contact-section">
      <div className="absolute inset-0 bg-grid-white/5"></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
            Get In Touch
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to chat? Feel free to reach out through any of these channels.
          </p>
        </motion.div>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Methods */}
            <div className="space-y-6">
              {/* Email Card */}
              <motion.div 
                className="group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 border border-gray-700/50 hover:border-blue-500/50"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                onClick={() => copyToClipboard('shakeel.mohammad.work@gmail.com', 'email')}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl flex-shrink-0">
                    <FiMail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">EMAIL</h3>
                    <p className="text-white font-medium text-lg truncate">shakeel.mohammad.work@gmail.com</p>
                  </div>
                  <button 
                    className="text-gray-400 hover:text-blue-400 transition-colors p-2 -mt-2 -mr-2"
                    aria-label="Copy email"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard('shakeel.mohammad.work@gmail.com', 'email');
                    }}
                  >
                    {copiedField === 'email' ? (
                      <FiCheck className="w-5 h-5 text-green-500" />
                    ) : (
                      <FiCopy className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <AnimatePresence>
                  {copiedField === 'email' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute -top-2 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg"
                    >
                      Copied!
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Phone Card */}
              <motion.a
                href={callUrl}
                className="group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl block hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 border border-gray-700/50 hover:border-green-500/50"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-500/10 rounded-xl flex-shrink-0">
                    <FiPhone className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">PHONE</h3>
                    <p className="text-white font-medium text-lg">+91 7470712404</p>
                  </div>
                  <div className="text-gray-400 group-hover:text-green-400 transition-colors p-2 -mr-2">
                    <FiPhone className="w-5 h-5" />
                  </div>
                </div>
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              {/* GitHub Card */}
              <motion.a
                href="https://github.com/MohammadShakeel404"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl block hover:shadow-lg hover:shadow-gray-500/20 transition-all duration-300 border border-gray-700/50 hover:border-gray-500/50"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gray-700/50 rounded-xl flex-shrink-0">
                    <FaGithub className="w-6 h-6 text-gray-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">GITHUB</h3>
                    <p className="text-white font-medium text-lg">@MohammadShakeel404</p>
                  </div>
                  <div className="text-gray-400 group-hover:text-white transition-colors p-2 -mr-2">
                    <FiExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </motion.a>

              {/* LinkedIn Card */}
              <motion.a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl block hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 border border-gray-700/50 hover:border-blue-500/50"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl flex-shrink-0">
                    <FaLinkedin className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">LINKEDIN</h3>
                    <p className="text-white font-medium text-lg">in/mohammad-shakeel</p>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-400 transition-colors p-2 -mr-2">
                    <FiExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </motion.a>
            </div>
          </div>
          
          {/* Bottom Row - Full Width */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WhatsApp Card */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl block hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 border border-gray-700/50 hover:border-green-500/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/10 rounded-xl flex-shrink-0">
                  <FaWhatsapp className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-400 mb-1">WHATSAPP</h3>
                  <p className="text-white font-medium text-lg">Message me directly</p>
                </div>
                <div className="text-gray-400 group-hover:text-green-400 transition-colors p-2 -mr-2">
                  <FiMessageSquare className="w-5 h-5" />
                </div>
              </div>
            </motion.a>

            {/* Resume Download Card */}
            <motion.button
              onClick={handleDownloadResume}
              className="w-full text-left group relative bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 border border-gray-700/50 hover:border-purple-500/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500/10 rounded-xl flex-shrink-0">
                  <FiDownload className="w-6 h-6 text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-400 mb-1">RESUME</h3>
                  <p className="text-white font-medium text-lg">Download my resume</p>
                </div>
                <div className="text-gray-400 group-hover:text-purple-400 transition-colors p-2 -mr-2">
                  <FiExternalLink className="w-5 h-5" />
                </div>
              </div>
            </motion.button>
          </div>
        </div>
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-400 text-sm">Designed & Built with ❤️ by <span className="text-white font-medium">Mohammad Shakeel</span></p>
        </motion.div>
      </div>
    </section>
  );
}
