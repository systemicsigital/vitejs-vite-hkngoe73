import React, { useState } from 'react';
import { Phone, Mail, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000, backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', fontFamily: 'sans-serif' }}>
      {/* 1. TOP BAR */}
      <div style={{ backgroundColor: '#002B5B', color: 'white', padding: '10px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          <div style={{ display: 'flex', gap: '30px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={12} color="#FF7900" /> +92 322 2783459</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={12} color="#FF7900" /> INFO@TRANSWAYS.COM</span>
          </div>
          <div style={{ opacity: 0.8 }}>Logistics Excellence • Pakistan</div>
        </div>
      </div>

      {/* 2. MAIN NAV BAR */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '110px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ flexShrink: 0 }}>
          <a href="/"><img src="/logo.svg" alt="Logo" style={{ height: '75px', width: 'auto' }} /></a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a href="#" style={{ padding: '10px 15px', fontSize: '13px', fontWeight: 'bold', color: '#002B5B', textDecoration: 'none', textTransform: 'uppercase' }}>Home</a>
            <a href="#about" style={{ padding: '10px 15px', fontSize: '13px', fontWeight: 'bold', color: '#002B5B', textDecoration: 'none', textTransform: 'uppercase' }}>About</a>
            <a href="#services" style={{ padding: '10px 15px', fontSize: '13px', fontWeight: 'bold', color: '#002B5B', textDecoration: 'none', textTransform: 'uppercase' }}>Services</a>
            <a href="#contact" style={{ padding: '10px 15px', fontSize: '13px', fontWeight: 'bold', color: '#002B5B', textDecoration: 'none', textTransform: 'uppercase' }}>Contact</a>
            
            <div 
              style={{ position: 'relative', cursor: 'pointer', padding: '10px 15px' }}
              onMouseEnter={() => setIsPolicyOpen(true)}
              onMouseLeave={() => setIsPolicyOpen(false)}
            >
              <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#002B5B', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                Policy <ChevronDown size={14} />
              </span>
              {isPolicyOpen && (
                <div style={{ position: 'absolute', top: '100%', right: 0, width: '200px', backgroundColor: 'white', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', border: '1px solid #f1f5f9', padding: '10px 0' }}>
                  <a href="#privacy" style={{ display: 'block', padding: '10px 20px', fontSize: '11px', color: '#002B5B', textDecoration: 'none' }}>Privacy Policy</a>
                </div>
              )}
            </div>
          </div>

          <button style={{ marginLeft: '20px', backgroundColor: '#FF7900', color: 'white', border: 'none', padding: '14px 28px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', cursor: 'pointer' }}>
            Consultation
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;