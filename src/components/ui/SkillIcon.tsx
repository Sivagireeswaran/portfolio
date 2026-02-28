// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { skillLogoMap, getSkillCategory, colorClasses } from '../../utils/skillIcons';

// interface SkillIconProps {
//   skillName: string;
//   index: number;
// }

// const SkillIcon: React.FC<SkillIconProps> = ({ skillName, index }) => {
//   const [showTooltip, setShowTooltip] = useState(false);
//   const logoUrl = skillLogoMap[skillName];
//   const category = getSkillCategory(skillName);
//   const colors = colorClasses[category];

//   return (
//     <motion.div
//   key={skillName}
//   initial={{ opacity: 0, scale: 0.8 }}
//   animate={{ opacity: 1, scale: 1 }}
//   transition={{ duration: 0.3, delay: index * 0.02 }}
//   onMouseEnter={() => setShowTooltip(true)}
//   onMouseLeave={() => setShowTooltip(false)}
//   className="flex flex-col items-center"
// >
//   <div
//     className={`relative w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer border ${colors.bg} ${colors.text} ${colors.border} hover:scale-110 hover:shadow-lg`}
//   >
//     {logoUrl ? (
//       <img
//         src={logoUrl}
//         alt={skillName}
//         className="w-8 h-8 md:w-9 md:h-9 object-contain"
//         loading="lazy"
//       />
//     ) : (
//       <span className="text-xs font-bold text-center px-1">
//         {skillName.substring(0, 2)}
//       </span>
//     )}

//     {showTooltip && (
//       <motion.div
//         initial={{ opacity: 0, y: 5 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: 5 }}
//         transition={{ duration: 0.15 }}
//         className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-md whitespace-nowrap z-50 pointer-events-none shadow-lg"
//       >
//         {skillName}
//         <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-100 rotate-45" />
//       </motion.div>
//     )}
//   </div>
// </motion.div>


//   );
// };

// export default SkillIcon;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillLogoMap, getSkillCategory, colorClasses } from '../../utils/skillIcons';

interface SkillIconProps {
  skillName: string;
  index: number;
}

const SkillIcon: React.FC<SkillIconProps> = ({ skillName, index }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const logoUrl = skillLogoMap[skillName];
  const category = getSkillCategory(skillName);
  const colors = colorClasses[category];

  return (
    <motion.div
      key={skillName}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onFocus={() => setShowTooltip(true)}
      onBlur={() => setShowTooltip(false)}
      className="relative flex flex-col items-center justify-center"
    >
      {/* Tooltip positioned exactly at the top of the parent */}
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          transition={{ duration: 0.15 }}
          className="absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-full px-3 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-md whitespace-nowrap z-50 pointer-events-none shadow-lg"

        >
          {skillName}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-100 rotate-45"></div>
        </motion.div>
      )}

      {/* Icon */}
      <div
        title={skillName}
        aria-label={skillName}
        tabIndex={0}
        className={`w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer border ${colors.bg} ${colors.text} ${colors.border} hover:scale-110 hover:shadow-lg`}
      >
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={skillName}
            className="w-8 h-8 md:w-9 md:h-9 object-contain"
            loading="lazy"
          />
        ) : (
          <span className="text-xs font-bold text-center px-1">
            {skillName.substring(0, 2)}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default SkillIcon;
