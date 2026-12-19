import { MotionConfig } from 'framer-motion';
import Agents from './components/Agents.jsx';
import BuildHud from './components/BuildHud.jsx';
import Footer from './components/Footer.jsx';
import Nav from './components/Nav.jsx';
import About from './pages/About.jsx';
import Achievements from './pages/Achievements.jsx';
import Collaborations from './pages/Collaborations.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import { useRoute } from './router.js';

const PAGES = {
  '/': Home,
  '/about': About,
  '/achievements': Achievements,
  '/collaborations': Collaborations,
  '/contact': Contact,
};

export default function App() {
  const route = useRoute();
  const Page = PAGES[route];

  return (
    <MotionConfig reducedMotion="user">
      <Agents />
      <BuildHud />
      <Nav route={route} />
      <main key={route}>
        <Page />
      </main>
      <Footer />
    </MotionConfig>
  );
}