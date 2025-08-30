// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20 relative z-10 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-pink-500/10 blur-3xl"></div>

      <div className="relative container mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Column 1: Brand / About */}
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold text-white mb-3">Asad.dev</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md">
            Passionate Frontend Web Developer crafting responsive and user-friendly
            applications with <span className="text-indigo-400">React</span>, 
            <span className="text-pink-400"> Vue</span>, and modern technologies.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="animate-fade-in-up animation-delay-100">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
           
            <li>
              <a href="https://github.com/Asad-dotcom" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">GitHub</a>
            </li>
            <li>
              <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
            </li>
            <li>
              <a href="https://x.com/asad209673" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">Twitter</a>
            </li>
            <li>
              <a href="https://www.instagram.com/me.asad_/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">Instagram</a>
            </li>
            <li>
              <a href="https://www.facebook.com/muhammad.asad.mubarik" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">Facebook</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact + Social */}
        <div className="animate-fade-in-up animation-delay-200">
          <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
          <ul className="space-y-3 text-sm text-gray-400 mb-5">
            <li className="flex items-center gap-3">
              <i className="fas fa-map-marker-alt text-indigo-400"></i>
              <span>Lahore, Pakistan</span>
            </li>
            <li className="flex items-center gap-3">
              <i className="fas fa-envelope text-indigo-400"></i>
              <a
                href="mailto:asad@example.com"
                className="hover:text-indigo-400 transition-colors"
              >
                asad209675@example.com
              </a>
            </li>
          </ul>

          {/* Social Media */}
          <div className="flex space-x-6">
            {[
              { icon: "fab fa-github", link: "https://github.com/yourgithub" },
              { icon: "fab fa-linkedin", link: "https://linkedin.com/in/yourlinkedin" },
              { icon: "fab fa-twitter", link: "https://twitter.com/yourtwitter" },
              { icon: "fab fa-instagram", link: "https://instagram.com/yourinstagram" },
              { icon: "fab fa-facebook", link: "https://facebook.com/yourfacebook" },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition transform hover:scale-125 duration-300"
              >
                <i className={`${item.icon} text-xl`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-700 py-5">
        <p className="text-center text-sm text-gray-400 animate-fade-in-up animation-delay-500">
          © {new Date().getFullYear()} <span className="text-white font-medium">Asad Bhatti</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
