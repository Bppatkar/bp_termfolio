// // components/layout/Navbar.tsx
// 'use client';

// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Menu, X } from 'lucide-react';

// const navItems = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Skills', href: '#skills' },
//   { name: 'Projects', href: '#projects' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     navItems.forEach(({ href }) => {
//       const el = document.querySelector(href);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-(--border)">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6">
//         <div className="flex items-center justify-between h-14">
//           {/* Terminal-style prompt */}
//           <span className="font-mono-terminal text-sm text-(--neon)">
//             <span className="text-(--text-secondary)">$</span> Bppatkar@portfolio
//             <span className="text-(--text-secondary) ml-2">~</span>
//           </span>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center gap-6">
//             {navItems.map(({ name, href }) => (
//               <a
//                 key={name}
//                 href={href}
//                 className={`text-sm font-mono-terminal transition ${
//                   activeSection === href.slice(1)
//                     ? 'text-(--neon)'
//                     : 'text-(--text-secondary) hover:text-(--neon)'
//                 }`}
//               >
//                 {name}
//               </a>
//             ))}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden text-(--text-secondary) hover:text-(--neon) transition"
//           >
//             {isOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <motion.div
//           initial={false}
//           animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
//           transition={{ duration: 0.3 }}
//           className="md:hidden overflow-hidden"
//         >
//           <div className="flex flex-col gap-2 py-4 border-t border-(--border)">
//             {navItems.map(({ name, href }) => (
//               <a
//                 key={name}
//                 href={href}
//                 onClick={() => setIsOpen(false)}
//                 className={`text-sm font-mono-terminal px-3 py-2 rounded transition ${
//                   activeSection === href.slice(1)
//                     ? 'text-(--neon) bg-(--neon)/10'
//                     : 'text-(--text-secondary) hover:text-(--neon)'
//                 }`}
//               >
//                 $ cd {name.toLowerCase()}
//               </a>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </nav>
//   );
// }