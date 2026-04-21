import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      url: 'https://linkedin.com/in/yourusername',
      icon: 'in'
    },
    { 
      name: 'GitHub', 
      url: 'https://github.com/yourusername',
      icon: 'gh'
    }
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Left Section - Brand */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">LK</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Ladali Kumari</h3>
                <p className="text-sm text-gray-400 text-justify">Web Developer</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed text-center md:text-left">
              Building responsive and user-friendly web applications with modern technologies.
            </p>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Contact & Social */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <h4 className="text-lg font-bold text-white">Connect</h4>
            <div className="text-sm space-y-2 text-center md:text-right">
              <p>
                <span className="font-semibold text-white">Email:</span><br />
                <a href="mailto:ladali.kumari@example.com" className="hover:text-purple-400 transition-colors duration-300">
                  ladali.kumari@example.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Location:</span><br />
                Patna, Bihar, India
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 rounded-lg flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <span className="font-bold text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {currentYear} Ladali Kumari. All rights reserved.
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm group"
          >
            <span>Back to Top</span>
            <span className="transform group-hover:-translate-y-1 transition-transform duration-300">↑</span>
          </button>
        </div>
      </div>

      {/* Decorative Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600"></div>
    </footer>
  );
}

export default Footer;
