import React, { useState, useEffect } from "react";
import Projects from "./components/Projects";
import SkillCard from "./components/SkillCard";
import Timeline from "./components/Timeline";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import profileImage from './assets/pic.jpg';
import emailjs from "emailjs-com";

import { Github, Linkedin, Mail, Send } from 'lucide-react';



// Import your data
import projects from "./data/projects";
import skills from "./data/skills";

// Experience Data
const experienceData = [
  {
    year: "2025 - Present",
    title: "Frontend Developer",
    company: "Freelance / Remote",
    description:
      "Building responsive and modern web applications for clients using React, Vue, and TailwindCSS.",
  },
  {
    year: "2025 - Present",
    title: "Frontend Developer (Internship)",
    company: "Developer Stdio",
    description:
      "Worked on developing dashboards, authentication flows, and reusable components in Vue.",
  },
];

// Education Data
const educationData = [
  {
    year: "2020 - 2024",
    title: "Bachelor's in Computer Science",
    company: "Your University",
    description:
      "Focused on software engineering, web development, and computer science fundamentals. (continue)",
  },
  {
    year: "2018 - 2020",
    title: "Intermediate in Computer Science",
    company: "Your College",
    description:
      "Built a strong foundation in mathematics, programming, and logical problem-solving.",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});

  // Mouse tracking for interactive effects
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    "service_amo14en",   // 👈 EmailJS dashboard se lo
    "template_w9e9itp",  // 👈 EmailJS me template create kar ke lo
    formData,
    "vqWPCn_g5szeDt-bd"    // 👈 EmailJS account settings se lo
  )
  .then((result) => {
    alert("Message sent successfully ✅");
    setFormData({ name: "", email: "", message: "" });
  })
  .catch((error) => {
    alert("Failed to send ❌ " + error.text);
  });
};

  // Floating particles component
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-bounce opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-pink-900/20 animate-pulse"></div>
      
      {/* Mouse follower */}
      <div
        className="fixed w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full pointer-events-none z-50 mix-blend-difference transition-all duration-150 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: `scale(${mousePosition.x > 0 ? 1 : 0})`,
        }}
      />

      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 md:px-20 py-16">
        <FloatingParticles />
        
        {/* Animated geometric shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full animate-bounce-slow"></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 transform rotate-45 animate-pulse"></div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          {/* Glitch effect text */}
          <div className="relative mb-8">
            <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x mb-4">
              ASAD BHATTI
            </h1>
            <div className="absolute inset-0 text-6xl md:text-8xl font-black text-cyan-400/20 animate-glitch-1">
              ASAD BHATTI
            </div>
            <div className="absolute inset-0 text-6xl md:text-8xl font-black text-pink-400/20 animate-glitch-2">
              ASAD BHATTI
            </div>
          </div>

          {/* Typing animation effect */}
          <div className="h-20 md:h-24 mb-12">
            <p className="text-2xl md:text-4xl font-light bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent animate-typewriter">
              Frontend Developer & Creative Coder
            </p>
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-400 inline-block animate-blink ml-2"></div>
          </div>

          {/* 3D hover buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/25"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </a>

        <a               
  href="/MUHAMMAD ASAD CV.pdf"               
  download="Muhammad_Asad_CV.pdf"               
  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl font-bold text-lg overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30"             
>               
  <span className="relative z-10 flex items-center">                 
    <i className="fas fa-download mr-2"></i> Download CV               
  </span>               
  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>             
</a>
            <a
              href="#contact"
              className="group relative px-8 py-4 border-2 border-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl font-bold text-lg backdrop-blur-sm bg-white/5 overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/25"
            >
              <span className="relative z-10 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Contact Me
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
            <div className="w-6 h-10 border-2 border-gradient-to-b from-cyan-400 to-transparent rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gradient-to-b from-cyan-400 to-transparent rounded-full mt-2 animate-scroll"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        data-animate
        className={`relative px-6 md:px-20 py-20 bg-gradient-to-br from-gray-900/50 to-purple-900/30 backdrop-blur-sm transition-all duration-1000 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              I am a passionate{" "}
              <span className="font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Frontend Developer
              </span>{" "}
              crafting digital experiences that push the boundaries of web technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image with effects */}
           <div className="relative group">
  <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
  <div className="relative">
    <img
      src={profileImage}  // Use the imported image
      alt="About Me"
      className="w-full max-w-md mx-auto rounded-3xl shadow-2xl transform transition-all duration-500 hover:scale-105 hover:rotate-2"
      onError={(e) => {
        // Fallback in case image fails to load
        e.target.src = "https://via.placeholder.com/400x400/9333ea/ffffff?text=Your+Photo";
        e.target.alt = "Profile placeholder";
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-pink-600/20 rounded-3xl"></div>
  </div>
</div>

            {/* Text Content */}
            <div className="space-y-8">
              <div className="prose prose-lg text-gray-300">
                <p className="text-xl leading-relaxed">
                  With years of experience crafting pixel-perfect interfaces and seamless user experiences, 
                  I specialize in transforming complex ideas into elegant, interactive solutions.
                </p>
                <p className="text-lg leading-relaxed">
                  My passion lies in pushing the boundaries of what's possible on the web, 
                  creating immersive experiences that captivate and engage users.
                </p>
              </div>

              {/* Animated info cards */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Name", value: "Asad Bhatti" },
                  { label: "Role", value: "Frontend Developer" },
                  { label: "Location", value: "Pakistan" },
                  { label: "Status", value: "Available" }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="p-4 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl backdrop-blur-sm border border-gray-600/30 transform transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-pink-800/30"
                  >
                    <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                    <div className="text-white font-semibold">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* Skills Section */}
<section
  id="skills"
  data-animate
  className={`relative px-6 md:px-20 py-20 transition-all duration-1000 ${isVisible.skills ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
>
  <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20"></div>

  <div className="relative z-10 max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
        Technical Arsenal
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8"></div>
      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        Cutting-edge technologies and tools that power my creative vision
      </p>
    </div>

    {/* Skills by Category */}
    {skills.map((category, categoryIndex) => (
      <div key={categoryIndex} className="mb-12">
        {/* Category Title */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {category.category}
          </h3>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {category.items.map((skill, index) => (
            <div
              key={index}
              className="group relative p-6 bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-2xl border border-gray-600/20 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              style={{ animationDelay: `${(categoryIndex * category.items.length + index) * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/20 group-hover:to-pink-600/20 rounded-2xl transition-all duration-500"></div>
              <div className="relative z-10">
                <SkillCard skill={skill} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>     {/* Experience Section */}
      <section
        id="experience"
        data-animate
        className={`relative px-6 md:px-20 py-20 bg-gradient-to-br from-purple-900/30 to-gray-900/50 backdrop-blur-sm transition-all duration-1000 ${isVisible.experience ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-6">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              My professional journey through the world of web development
            </p>
          </div>

          <div className="relative">
            <Timeline items={experienceData} />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <Projects projects={projects} />

      {/* Education Section */}
      <section
        id="education"
        data-animate
        className={`relative px-6 md:px-20 py-20 transition-all duration-1000 ${isVisible.education ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-teal-900/20"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-6">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The academic foundation that shaped my technical expertise
            </p>
          </div>

          <Timeline items={educationData} />
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        data-animate
        className={`relative px-6 md:px-20 py-20 transition-all duration-1000 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-blue-900/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6">
              Let's Connect
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to bring your vision to life? Let's create something extraordinary together.
            </p>
          </div>
          

            {/* Contact Section */}
      
          {/* Enhanced Contact Form */}
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-3xl blur-xl"></div>
            <form
              onSubmit={handleSubmit}
              className="relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-600/20 space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block mb-3 text-gray-300 font-medium text-lg">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-gray-800/50 border border-gray-600/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div className="group">
                  <label className="block mb-3 text-gray-300 font-medium text-lg">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-gray-800/50 border border-gray-600/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all duration-300 backdrop-blur-sm"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block mb-3 text-gray-300 font-medium text-lg">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-6 py-4 bg-gray-800/50 border border-gray-600/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all duration-300 backdrop-blur-sm resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="group relative w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-lg text-white overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </button>
            </form>
          </div>

          {/* Enhanced Social Links */}
          <div className="flex justify-center gap-8 mt-12">
            {[
              { icon: "fab fa-github", href: "https://github.com/yourgithub", color: "from-gray-400 to-gray-600" },
              { icon: "fab fa-linkedin", href: "https://linkedin.com/in/yourlinkedin", color: "from-blue-400 to-blue-600" },
              { icon: "fas fa-envelope", href: "mailto:your@email.com", color: "from-red-400 to-red-600" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-4 bg-gradient-to-r ${social.color} rounded-2xl text-white text-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-12 hover:shadow-2xl`}
              >
                <i className={social.icon}></i>
                <div className="absolute inset-0 bg-white/20 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
              </a>
            ))}
          </div>
      </div>
      
      </section>

      <Footer />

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
        
        @keyframes glitch-1 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
        
        @keyframes glitch-2 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(2px, -2px); }
          40% { transform: translate(2px, 2px); }
          60% { transform: translate(-2px, -2px); }
          80% { transform: translate(-2px, 2px); }
        }
        
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease-in-out infinite;
        }
        
        .animate-glitch-1 {
          animation: glitch-1 2s infinite;
        }
        
        .animate-glitch-2 {
          animation: glitch-2 2s infinite;
        }
        
        .animate-typewriter {
          overflow: hidden;
          white-space: nowrap;
          animation: typewriter 3s steps(40, end) 1s forwards;
          width: 0;
        }
        
        .animate-blink {
          animation: blink 1s infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-scroll {
          animation: scroll 2s infinite;
        }
      `}</style>
    </div>
  );
}