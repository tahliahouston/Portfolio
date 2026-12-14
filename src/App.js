import React from 'react';
import Intro from './components/Intro';
import "./styles/Global.css";
import About from './components/About';
import Experience from './components/Experience';
import NavBar from './components/NavBar';
import Projects from './components/Projects';
import Credits from './components/Credit';

function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />
      <NavBar />
      <main>
        <Intro />
        <About />
        <Experience />
        <Projects />
      </main>
      <Credits />
    </div>
  );
}

export default App;
