// src/components/SkillCard.jsx - With Live Icons
import { 
  Code2, 
  Palette, 
  Database, 
  Server, 
  GitBranch, 
  Monitor, 
  Figma as FigmaIcon,
  Terminal,
  FileCode,
  Layers
} from 'lucide-react';

export default function SkillCard({ skill }) {
  const getLevelWidth = (level) => {
    const levels = {
      'basic': '40%',
      'intermediate': '70%', 
      'advanced': '90%'
    };
    return levels[level.toLowerCase()] || '50%';
  };

  const getLevelColor = (level) => {
    const colors = {
      'basic': 'from-yellow-400 to-orange-500',
      'intermediate': 'from-blue-400 to-indigo-500',
      'advanced': 'from-green-400 to-emerald-500'
    };
    return colors[level.toLowerCase()] || 'from-gray-400 to-gray-500';
  };

  // Icon mapping for different skills
  const getSkillIcon = (skillName) => {
    const iconMap = {
      'React.js': <Code2 className="w-8 h-8" />,
      'Vue.js': <Layers className="w-8 h-8" />,
      'Tailwind CSS': <Palette className="w-8 h-8" />,
      'BootStraps CSS': <Palette className="w-8 h-8" />,
      'JavaScript (ES6+)': <FileCode className="w-8 h-8" />,
      'Git & GitHub': <GitBranch className="w-8 h-8" />,
      'VS Code': <Monitor className="w-8 h-8" />,
      'Figma': <FigmaIcon className="w-8 h-8" />,
    };
    
    return iconMap[skillName] || <Code2 className="w-8 h-8" />;
  };

  return (
    <div className="group cursor-pointer">
      {/* Icon Container */}
      <div className="relative mb-4">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <div className="text-white group-hover:text-blue-400 transition-colors duration-300">
            {getSkillIcon(skill.name)}
          </div>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/30 group-hover:to-pink-600/30 rounded-xl blur-xl transition-all duration-500"></div>
      </div>

      {/* Skill Name */}
      <h4 className="text-sm font-bold text-white mb-3 text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
        {skill.name}
      </h4>

      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-gray-700/50 rounded-full h-1.5 overflow-hidden">
          <div
            className={`h-1.5 rounded-full bg-gradient-to-r ${getLevelColor(skill.level)} transition-all duration-700 group-hover:animate-pulse`}
            style={{ width: getLevelWidth(skill.level) }}
          ></div>
        </div>
        
        {/* Level Badge */}
        <div className={`absolute -top-6 right-0 px-2 py-0.5 rounded-md text-xs font-medium bg-gradient-to-r ${getLevelColor(skill.level)} text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
          {skill.level}
        </div>
      </div>
    </div>
  );
}