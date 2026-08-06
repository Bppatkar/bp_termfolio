import Hero from '@/components/sections/Hero';
import About from '../components/sections/About';
import Projects from '@/components/sections/Projects';
// import Skills from '@/components/sections/Skills';
// import Contact from '@/components/sections/Contact';
// import Navbar from '@/components/layout/Navbar';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
    </main>
  );
}
