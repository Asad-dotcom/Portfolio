import ThemeToggle from "./ThemeToggle";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking on a link
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👨‍💻' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'contact', label: 'Contact', icon: '📧' }
  ];

  return (
    <>
      {/* Main Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-2 backdrop-blur-xl bg-gray-900/80 border-b border-purple-500/20 shadow-2xl shadow-purple-500/10' 
          : 'py-4 bg-transparent'
      }`}>
        
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-cyan-900/10 to-pink-900/10 animate-gradient-shift opacity-50"></div>
        
        <div className="container mx-auto px-6 flex items-center justify-between relative z-10">
          
          {/* Logo with glitch effect */}
          <div className="relative group">
            <a href="#home" className="block">
              <div className="relative">
                <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                  ASAD.DEV
                </span>
                {/* Glitch layers */}
                <span className="absolute inset-0 text-2xl md:text-3xl font-black text-cyan-400/20 group-hover:animate-glitch-1">
                  ASAD.DEV
                </span>
                <span className="absolute inset-0 text-2xl md:text-3xl font-black text-pink-400/20 group-hover:animate-glitch-2">
                  ASAD.DEV
                </span>
              </div>
              {/* Underline animation */}
              <div className="h-0.5 bg-gradient-to-r from-cyan-400 to-pink-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-110 ${
                  activeSection === item.id
                    ? 'text-white bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm'
                    : 'text-gray-300 hover:text-white'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 to-purple-600/0 group-hover:from-cyan-600/20 group-hover:to-purple-600/20 rounded-xl transition-all duration-300"></div>
                
                {/* Content */}
                <span className="relative z-10 flex items-center space-x-2">
                  <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>

                {/* Active indicator */}
                {activeSection === item.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></div>
                )}

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/0 to-purple-400/0 group-hover:from-cyan-400/10 group-hover:to-purple-400/10 blur-xl transition-all duration-300"></div>
              </a>
            ))}
            
            {/* Theme Toggle */}
          
         
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Mobile Theme Toggle */}
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
            
            {/* Hamburger Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/20 focus:outline-none group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/30 group-hover:to-pink-600/30 rounded-xl transition-all duration-300"></div>
              
              {/* Animated hamburger icon */}
              <div className="relative z-10 w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block h-0.5 w-6 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 transform ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block h-0.5 w-6 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 mt-1 ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 w-6 bg-gradient-to-r from-pink-400 to-cyan-400 transition-all duration-300 mt-1 transform ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full transition-all duration-500 transform ${
          isOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <div className="mx-4 mt-2 p-6 bg-fuchsia-50 backdrop-blur-xl rounded-2xl border border-purple-500/20 shadow-2xl shadow-purple-500/20">
            {/* Mobile navigation items */}
            <div className="space-y-4">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`group flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600/20 hover:to-purple-600/20'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                  
                  {/* Arrow indicator */}
                  <div className={`ml-auto transform transition-transform duration-300 ${
                    activeSection === item.id ? 'translate-x-0' : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>

            {/* Mobile theme toggle */}
            <div className="mt-6 pt-6 border-t border-gray-700/50 flex justify-center">
              <ThemeToggle />
            </div>

            {/* Mobile menu decoration */}
            <div className="absolute top-2 right-2 w-12 h-12 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-2 left-2 w-8 h-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full animate-bounce"></div>
          </div>
        </div>
      </nav>

      {/* Floating Navigation Dots (Desktop) */}
      <div className="hidden xl:block fixed right-8 top-1/2 transform -translate-y-1/2 z-40">
        <div className="flex flex-col space-y-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative"
              title={item.label}
            >
              <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-cyan-400 to-purple-400 border-cyan-400 scale-150'
                  : 'border-gray-500 hover:border-purple-400 hover:bg-purple-400/20'
              }`}></div>
              
              {/* Tooltip */}
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div className="bg-gray-900/90 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-lg border border-purple-500/20 whitespace-nowrap">
                  {item.label}
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900/90"></div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-900/20 z-50">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transition-all duration-300 ease-out"
          style={{
            width: `${Math.min(100, (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%`
          }}
        ></div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes glitch-1 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-1px, 1px); }
          40% { transform: translate(-1px, -1px); }
          60% { transform: translate(1px, 1px); }
          80% { transform: translate(1px, -1px); }
        }
        
        @keyframes glitch-2 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(1px, -1px); }
          40% { transform: translate(1px, 1px); }
          60% { transform: translate(-1px, -1px); }
          80% { transform: translate(-1px, 1px); }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease-in-out infinite;
        }
        
        .animate-gradient-shift {
          background-size: 300% 300%;
          animation: gradient-shift 8s ease-in-out infinite;
        }
        
        .animate-glitch-1 {
          animation: glitch-1 0.3s ease-in-out;
        }
        
        .animate-glitch-2 {
          animation: glitch-2 0.3s ease-in-out;
        }
      `}</style>
    </>
  );
}