import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { CustomScrollbar } from './components/CustomScrollbar';
import { MouseFollower } from './components/MouseFollower';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Certificates, Achievements } from './components/Certificates';
import { Contact } from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}

function MainContent() {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Enable the MouseFollower */}
      <MouseFollower />

      {/* Scrollbar that adapts to the theme */}
      <CustomScrollbar theme={theme} />

      {/* Fixed navbar on top */}
      <Navbar />

      {/* Main sections */}
      <main className="relative z-10">
        <Hero />
        <Portfolio />
        <Skills />
        <Certificates />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

export default App;
