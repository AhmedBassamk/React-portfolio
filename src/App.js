import './App.css';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Customers from './components/Customers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
 
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);
  

  return (
    <div className="App">
      <Navbar  toggleTheme={toggleTheme} currentTheme={theme} />
      <Header />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Customers />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;

