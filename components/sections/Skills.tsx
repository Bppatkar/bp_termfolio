// // components/sections/Skills.tsx
// 'use client';

// import { motion } from 'framer-motion';
// import { SKILLS } from '@/lib/constants';
// import { IconType } from 'react-icons/lib';

// type SkillCategoryKey = keyof typeof SKILLS;

// const skillCategories: {
//   key: SkillCategoryKey;
//   label: string;
//   color: string;
// }[] = [
//   { key: 'frontend', label: 'Frontend', color: 'text-blue-400' },
//   { key: 'backend', label: 'Backend', color: 'text-green-400' },
//   { key: 'database', label: 'Database', color: 'text-purple-400' },
//   { key: 'devops', label: 'DevOps & Tools', color: 'text-orange-400' },
//   { key: 'testing', label: 'Testing', color: 'text-yellow-400' },
// ];

// export default function Skills() {
//   return (
//     <section id="skills" className="min-h-screen py-20 px-4 sm:px-6">
//       <div className="max-w-5xl mx-auto">
//         <motion.p
//           initial={{ opacity: 0, y: 10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="font-mono-terminal text-sm text-(--neon) mb-3"
//         >
//           {'// skills'}
//         </motion.p>

//         <motion.h2
//           initial={{ opacity: 0, y: 10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.1 }}
//           className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-10"
//         >
//           Tech Stack
//         </motion.h2>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {skillCategories.map((category, idx) => (
//             <motion.div
//               key={category.key}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: idx * 0.1 }}
//               className="border border-(--border) rounded-lg p-6 hover:border-(--neon) hover:neon-glow-border transition"
//             >
//               <p
//                 className={`font-mono-terminal text-xs ${category.color} mb-4`}
//               >
//                 {category.label}
//               </p>
//               <div className="flex flex-wrap gap-3">
//                 {SKILLS[category.key].map(({ name, icon: Icon }) => (
//                   <div
//                     key={name}
//                     className="flex items-center gap-2 px-3 py-2 rounded border border-(--border) bg-black/50"
//                   >
//                     <Icon size={16} className="text-(--neon)" />
//                     <span className="text-xs text-(--text-secondary)">
//                       {name}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
