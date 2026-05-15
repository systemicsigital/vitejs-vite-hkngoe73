import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
// Import other sections as needed

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* The Navbar is 'fixed', so it floats on top */}
      <Navbar />
      
      {/* REDLINE FIX: 
          We add 140px of top padding to the <main> tag.
          110px (Navbar height) + 30px (extra breathing room).
      */}
      <main style={{ paddingTop: '140px' }}>
        <Hero />
        
        {/* You can add your other sections here */}
        {/* <Services /> */}
        {/* <About /> */}
      </main>

      {/* <Footer /> */}
    </div>
  );
}

export default App;