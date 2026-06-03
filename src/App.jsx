import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const AI_FEATURES = [
  {
    title: 'Lane Follow Detection',
    camera: 'CAM-08 Runway West Taxiway-3',
    status: 'ACTIVE',
    logs: [
      '[SYS] Initializing Runway Lane Follower...',
      '[CAM-08] Feed connected. Resolution 4K @ 60fps',
      '[AI] Lane boundary lock established. Confidence: 99.1%',
      '[AI] Tracking centerline alignment for Runway 27L',
      '[SYS] No taxiway deviations detected'
    ],
    bgColor: 'bg-emerald-950/10',
    borderColor: 'border-emerald-500/30',
    colorClass: 'text-emerald-400',
    sim: (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-xs overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[1.5px] h-full bg-white/20"></div>
          <div className="w-[1.5px] h-full bg-yellow-500/80 border-dashed border-2 border-transparent mx-12"></div>
          <div className="w-[1.5px] h-full bg-white/20"></div>
        </div>
        <div className="absolute bottom-6 animate-pulse text-[11px] text-aspireTeal bg-aspireInk/90 px-3 py-1.5 border border-aspireTeal/30 rounded font-mono">
          Taxiing: Target A-320
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 border-2 border-dashed border-emerald-500/40 rounded flex items-center justify-center">
          <span className="text-[10px] text-emerald-400 font-mono tracking-wider animate-pulse">LANE_LOCK_OK</span>
        </div>
      </div>
    )
  },
  {
    title: 'Abandoned Object Detection',
    camera: 'CAM-102 Terminal 1 Arrivals',
    status: 'WARNING',
    logs: [
      '[SYS] Monitoring Baggage Claim B perimeter...',
      '[AI] Scanning stationary signatures...',
      '[AI] WARNING: Unattended baggage detected at Sector B-4',
      '[AI] Object dimensions: 65x45x30cm. Idle: 180s',
      '[SYS] Dispatching Terminal Security Officer #14'
    ],
    bgColor: 'bg-amber-950/15',
    borderColor: 'border-amber-500/40',
    colorClass: 'text-amber-400',
    sim: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-amber-500/5">
        <div className="w-16 h-16 bg-amber-500/20 border-2 border-amber-500 flex flex-col items-center justify-center animate-pulse rounded relative">
          <svg className="text-amber-500 animate-bounce" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="13" width="18" height="8" rx="2"/>
            <path d="M12 9V3M8 13V9h8v4"/>
          </svg>
          <span className="text-[7px] text-amber-500 font-mono mt-1">ID-882</span>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-amber-500 text-white font-mono text-[9px] px-2.5 py-1 rounded shadow-lg animate-pulse tracking-wide font-bold">
          WARNING: IDLE OBJECT
        </div>
      </div>
    )
  },
  {
    title: 'Neuro Counter',
    camera: 'CAM-44 Security Queue T2',
    status: 'ACTIVE',
    logs: [
      '[SYS] Security lane queue analyzer online...',
      '[AI] Crowd flow direction: PASSENGER_ENTRY',
      '[AI] Security Lane 1-4 wait time: 14.5 minutes',
      '[AI] Security Lane 5-8 wait time: 4.8 minutes',
      '[SYS] Suggesting lane redirect triggers'
    ],
    bgColor: 'bg-sky-950/10',
    borderColor: 'border-sky-500/30',
    colorClass: 'text-sky-400',
    sim: (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden p-6 font-mono text-[10px] text-white/50">
        <div className="grid grid-cols-3 gap-2.5 w-full h-[85%]">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border border-white/5 bg-white/2 rounded p-1.5 flex flex-col justify-between">
              <span>Lane {i+1}</span>
              <span className={i % 4 === 0 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                {i % 4 === 0 ? 'High' : 'Low'}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    title: 'Dress Code & Headgear',
    camera: 'CAM-33 Hangar 2 Main Apron',
    status: 'ACTIVE',
    logs: [
      '[SYS] Safety compliance scanner active...',
      '[AI] Ground Crew Target ID #409 locked',
      '[AI] High-visibility vest: COMPLIANT (Green)',
      '[AI] Safety hardhat: COMPLIANT (Yellow)',
      '[SYS] Safety rating: 100% compliant'
    ],
    bgColor: 'bg-emerald-950/10',
    borderColor: 'border-emerald-500/30',
    colorClass: 'text-emerald-400',
    sim: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="border border-emerald-500/40 rounded px-6 py-4 text-center bg-emerald-500/5">
          <div className="w-12 h-12 rounded-full border-2 border-emerald-400 mx-auto flex items-center justify-center text-emerald-400 mb-2.5 animate-pulse">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 tracking-wider">PPE COMPLIANCE: OK</span>
        </div>
      </div>
    )
  },
  {
    title: 'Sabotage Detection',
    camera: 'CAM-01 Perimeter Fence North',
    status: 'ACTIVE',
    logs: [
      '[SYS] Perimeter scanning radars active...',
      '[AI] Thermal line cross correlation enabled',
      '[AI] Sector North-03: SECURE',
      '[AI] Motion delta: 0.0% (Nominal)',
      '[SYS] Continuous guard loop active'
    ],
    bgColor: 'bg-emerald-950/10',
    borderColor: 'border-emerald-500/30',
    colorClass: 'text-emerald-400',
    sim: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-10 border border-emerald-500/20 rounded flex items-center justify-center">
          <div className="text-center font-mono">
            <span className="text-xs text-emerald-400 animate-pulse block">PERIMETER LOCKED</span>
            <span className="text-[8px] text-white/40 mt-1 block">GRID SENSORS ONLINE</span>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Speed & Direction Control',
    camera: 'CAM-15 Ground Tug Lane C',
    status: 'WARNING',
    logs: [
      '[SYS] Speed monitoring system active...',
      '[AI] Vehicle tracked: Ground Handler Tug #92',
      '[AI] Velocity: 34 km/h. Limit: 20 km/h',
      '[AI] ALERT: Speed limit violation in tug lane',
      '[SYS] Dispatching telemetry violation to operator'
    ],
    bgColor: 'bg-red-950/15',
    borderColor: 'border-red-500/40',
    colorClass: 'text-red-400',
    sim: (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-red-500/5">
        <div className="text-center font-mono">
          <div className="text-xs text-white/50 mb-1">VEHICLE TUG #92</div>
          <div className="text-6xl font-extrabold text-red-500 animate-pulse">34 <span className="text-xl">km/h</span></div>
          <div className="text-[9px] text-red-400 border border-red-500/40 px-3 py-1 mt-3 inline-block rounded bg-red-500/10 tracking-widest font-bold">
            SPEED LIMIT VIOLATION
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Fire & Smoke Detection',
    camera: 'CAM-98 Hangar 3 Fuel System',
    status: 'ACTIVE',
    logs: [
      '[SYS] Fire vision intelligence scan online...',
      '[AI] Thermal signature monitoring active',
      '[AI] Atmosphere index: STABLE',
      '[AI] No aerosol/smoke plumes detected in Sector 3',
      '[SYS] Core fuel cells operating within limit'
    ],
    bgColor: 'bg-emerald-950/10',
    borderColor: 'border-emerald-500/30',
    colorClass: 'text-emerald-400',
    sim: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="text-center font-mono text-emerald-400">
          <span className="text-xs font-bold block animate-pulse">FLAME SENSOR ACTIVE</span>
          <span className="text-[10px] text-white/45 mt-1 block">AMBIENT TEMP: 21.8°C</span>
        </div>
      </div>
    )
  },
  {
    title: 'Multi-Search Surveillance',
    camera: 'ASPIRE Global Terminal Search',
    status: 'ACTIVE',
    logs: [
      '[SYS] Database querying server online...',
      '[AI] Multi-vector correlation search index ready',
      '[AI] Scanning matching face targets...',
      '[AI] Query: Target ID #GH-902 trajectory analytics',
      '[SYS] Fetching historic terminal paths'
    ],
    bgColor: 'bg-sky-950/10',
    borderColor: 'border-sky-500/30',
    colorClass: 'text-sky-400',
    sim: (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden p-6">
        <div className="w-full text-[10px] font-mono text-white/60 space-y-1 bg-black/30 p-3 rounded border border-white/5">
          <div className="text-aspireTeal font-bold">QUERY RESULTS:</div>
          <div>• T1 Security: 14:02:11 (Match 99%)</div>
          <div>• T1 Departure: 14:15:32 (Match 98%)</div>
          <div>• Gate B12 Hangar: 14:48:02 (Match 96%)</div>
        </div>
      </div>
    )
  }
];



const LOADING_STEPS = [
  "Authenticating secure spatial token...",
  "Initializing connection with spatialverse sandbox...",
  "Rendering Kolkata 3D digital twin mesh...",
  "Synchronizing runway sensor feeds...",
  "Starting interactive spatial twin cockpit..."
];

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem('aspire_activePage') || 'landing';
  });
  const [fadeState, setFadeState] = useState('visible'); // 'visible', 'fading', 'hidden'
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Authentication & Simulation iframe states
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('aspire_isLoggedIn') === 'true';
  });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [selectedAirport, setSelectedAirport] = useState('');

  // Interactive Radar HUD
  const [activeBlip, setActiveBlip] = useState(null);
  const [heroView, setHeroView] = useState('apron'); // 'apron' | 'density' | 'satellite'

  // ANSAS AI interactive dashboard selection
  const [selectedAiFeature, setSelectedAiFeature] = useState(0);

  // Interactive Demo Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('demo'); // 'demo' | 'video'
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoRole, setDemoRole] = useState('Airport Operator');
  const [isDemoSubmitted, setIsDemoSubmitted] = useState(false);

  // Dynamic counter values
  const [airportsCount, setAirportsCount] = useState(0);
  const [engineLayers, setEngineLayers] = useState(0);

  // Counter animation on page mount
  useEffect(() => {
    let airportsVal = 0;
    let layersVal = 0;
    
    const interval = setInterval(() => {
      let updated = false;
      if (airportsVal < 50) {
        airportsVal += 2;
        setAirportsCount(airportsVal);
        updated = true;
      }
      if (layersVal < 6) {
        layersVal += 1;
        setEngineLayers(layersVal);
        updated = true;
      }
      
      if (!updated) {
        clearInterval(interval);
      }
    }, 60);
    
    return () => clearInterval(interval);
  }, []);

  // Sticky nav shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal Intersection Observer
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // Target reveal elements
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => io.observe(el));

    return () => {
      elements.forEach(el => io.unobserve(el));
    };
  }, [activePage]);

  // Simulated loading steps for the iframe
  useEffect(() => {
    if (activePage === 'dashboard' && !iframeLoaded) {
      setLoadingStep(0);
      const interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < LOADING_STEPS.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 900);
      return () => clearInterval(interval);
    }
  }, [activePage, iframeLoaded]);

  // Page switching transition logic
  const swapPage = (targetPage) => {
    setFadeState('fading');
    setTimeout(() => {
      setActivePage(targetPage);
      localStorage.setItem('aspire_activePage', targetPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setFadeState('hidden');
      if (targetPage === 'dashboard') {
        setIframeLoaded(false);
        setLoadingStep(0);
      }
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFadeState('visible');
        });
      });
    }, 350);
  };

  const showLogin = (e) => {
    if (e) e.preventDefault();
    swapPage('login');
    setMenuOpen(false);
  };

  const showLanding = (e) => {
    if (e) e.preventDefault();
    swapPage('landing');
  };

  const handleLoginSubmit = (e) => {
    if (e) e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggingIn(false);
      setIsLoggedIn(true);
      localStorage.setItem('aspire_isLoggedIn', 'true');
      swapPage('dashboard');
    }, 1200);
  };

  const handleNavLinkClick = (e, targetId) => {
    if (activePage !== 'landing') {
      e.preventDefault();
      swapPage('landing');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 400);
    } else {
      setMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const getPageClass = (pageName) => {
    if (activePage !== pageName) {
      return 'hidden';
    }
    if (fadeState === 'fading') {
      return 'opacity-0 translate-y-[10px] transition-all duration-[450ms] ease-in-out';
    }
    if (fadeState === 'hidden') {
      return 'opacity-0 translate-y-[10px]';
    }
    return 'opacity-100 translate-y-0 transition-all duration-[450ms] ease-in-out';
  };

  return (
    <div className="min-h-screen font-sans bg-white text-aspireBody select-none">
      
      {/* ============ LANDING PAGE ============ */}
      <div id="landing" className={getPageClass('landing')}>
        
        {/* Navigation — dark glass over hero */}
        <nav
          id="nav"
          className={`sticky top-0 z-50 transition-all duration-500 ${
            scrolled
              ? 'bg-aspireInk/90 backdrop-blur-xl border-b border-white/8 shadow-[0_2px_24px_rgba(0,0,0,0.4)]'
              : 'bg-aspireInk/60 backdrop-blur-md border-b border-white/5'
          }`}
        >
          <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between h-[72px]">
            <a href="#" className="flex items-center gap-2.5 font-montserrat font-extrabold text-white text-[22px] tracking-wider" onClick={showLanding}>
              <span className="relative flex">
                <span className="w-3 h-3 rounded-full bg-aspireTeal animate-ping absolute opacity-50"></span>
                <span className="w-3 h-3 rounded-full bg-aspireTeal relative"></span>
              </span>
              ASPIRE
            </a>

            <button className="hidden max-md:inline-flex bg-none border-0 cursor-pointer text-white" onClick={toggleMenu} aria-label="Menu">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>

            <div className={`max-md:hidden md:flex items-center gap-8 ${menuOpen ? 'max-md:!flex absolute top-[72px] left-0 right-0 bg-aspireInk/95 flex-col p-5 gap-4 border-b border-white/10' : ''}`}>
              {[['#meet','Platform'],['#capabilities','Capabilities'],['#features','Technology'],['#about','About']].map(([href, label]) => (
                <a key={label} href={href}
                  className="text-white/80 font-medium text-[15px] hover:text-aspireTeal transition-colors duration-200"
                  onClick={(e) => handleNavLinkClick(e, href.slice(1))}>
                  {label}
                </a>
              ))}
              {isLoggedIn ? (
                <a href="#" onClick={(e) => { e.preventDefault(); swapPage('dashboard'); }}
                  className="px-5 py-2 rounded-full border border-aspireTeal text-white bg-aspireTeal font-semibold text-[14px] hover:bg-aspireTeal/80 transition-all duration-200">
                  Cockpit
                </a>
              ) : (
                <a href="#" onClick={showLogin}
                  className="px-5 py-2 rounded-full border border-aspireTeal/60 text-aspireTeal font-semibold text-[14px] hover:bg-aspireTeal hover:text-white transition-all duration-200">
                  Login
                </a>
              )}
            </div>
          </div>
        </nav>

        {/* ═══════════════════ REDESIGNED HERO ═══════════════════ */}
        <header className="relative overflow-hidden min-h-screen flex flex-col" style={{background:'linear-gradient(160deg,#040d1a 0%,#0a1f3d 45%,#071525 100%)'}}>

          {/* Background image overlay */}
          <div className="absolute inset-0 z-0">
            <img src="/aspire-hero-bg.png" alt="" className="w-full h-full object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040d1a] via-[#040d1a]/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#040d1a]/80 via-transparent to-[#040d1a]/40"></div>
          </div>

          {/* Animated grid lines */}
          <div className="absolute inset-0 z-0 bg-grid-pattern-dark opacity-20"></div>

          {/* Glowing orbs */}
          <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-aspireTeal/8 blur-[120px] pointer-events-none" style={{animation:'blob 18s infinite alternate ease-in-out'}}></div>
          <div className="absolute bottom-[5%] right-[5%] w-[500px] h-[500px] rounded-full bg-aspireBlue/15 blur-[100px] pointer-events-none" style={{animation:'blob 22s infinite alternate-reverse ease-in-out'}}></div>

          {/* Main hero content */}
          <div className="relative z-10 flex-1 flex items-center">
            <div className="max-w-[1280px] mx-auto px-8 w-full py-24 max-md:py-16">
              <div className="grid grid-cols-[1fr_480px] gap-16 items-center max-lg:grid-cols-1 max-lg:gap-12">

                {/* ── LEFT: Text Content ── */}
                <div className="reveal">
                  {/* Live badge */}
                  <div className="inline-flex items-center gap-2.5 bg-aspireTeal/10 border border-aspireTeal/30 text-aspireTeal px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest mb-8">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aspireTeal opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-aspireTeal"></span>
                    </span>
                    AI-Powered Airport Platform · Live
                  </div>

                  {/* Headline */}
                  <h1 className="font-montserrat font-extrabold leading-[1.08] tracking-tight text-white mb-7" style={{fontSize:'clamp(2.8rem, 5vw, 4.2rem)'}}>
                    Airport Spatial
                    <br/>
                    <span style={{background:'linear-gradient(90deg,#00A8CC,#00CFFF,#7EE3F5)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
                      Intelligence
                    </span>
                    <br/>
                    Platform
                  </h1>

                  {/* Sub */}
                  <p className="text-white/55 text-lg leading-relaxed max-w-[540px] mb-10">
                    ASPIRE transforms airport operations into a connected, data‑driven environment through real‑time digital twin technology, neural vision AI, and spatial analytics — all in one unified cockpit.
                  </p>

                  {/* CTAs */}
                  <div className="flex gap-4 flex-wrap mb-12">
                    <button
                      onClick={() => { setModalMode('demo'); setIsModalOpen(true); }}
                      className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-[15px] text-white transition-all duration-300 cursor-pointer"
                      style={{background:'linear-gradient(135deg,#00A8CC,#0077A8)',boxShadow:'0 0 32px rgba(0,168,204,0.35)'}}
                    >
                      Deploy Private AI
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                    </button>
                    <button
                      onClick={() => { setModalMode('demo'); setIsModalOpen(true); }}
                      className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-[15px] text-white border border-white/20 bg-white/5 hover:bg-white/12 hover:border-white/40 transition-all duration-300 cursor-pointer backdrop-blur-sm"
                    >
                      Request Demo
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                    </button>
                  </div>

                  {/* Live telemetry ticker */}
                  <div className="flex gap-6 flex-wrap">
                    {[
                      {dot:'bg-emerald-400', label:'SYSTEM: NOMINAL'},
                      {dot:'bg-aspireTeal', label:'TEL_LOCK: 99.98%'},
                      {dot:'bg-aspireTeal', label:'DXB STREAM: LIVE'},
                      {dot:'bg-amber-400', label:'AI ENGINE: READY'},
                    ].map((t,i)=>(
                      <div key={i} className="flex items-center gap-2 font-mono text-[11px] text-white/45">
                        <span className={`w-1.5 h-1.5 rounded-full ${t.dot} animate-pulse`}></span>
                        {t.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── RIGHT: Live Dashboard Card ── */}
                <div className="reveal w-full">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,168,204,0.12)]" style={{background:'rgba(13,27,42,0.85)',backdropFilter:'blur(20px)'}}>

                    {/* Card top bar */}
                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/8" style={{background:'rgba(0,168,204,0.08)'}}>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                        <span className="font-mono text-[11px] tracking-widest font-bold text-white/80">ASPIRE LIVE COCKPIT</span>
                      </div>
                      <div className="flex gap-1.5">
                        {['bg-red-500','bg-amber-400','bg-emerald-500'].map((c,i)=>(
                          <span key={i} className={`w-2.5 h-2.5 rounded-full ${c} opacity-80`}></span>
                        ))}
                      </div>
                    </div>

                    {/* Tab bar */}
                    <div className="grid grid-cols-3 border-b border-white/8">
                      {[{id:'apron',name:'APRON SIM'},{id:'density',name:'HEATMAP'},{id:'satellite',name:'SATELLITE'}].map(tab=>(
                        <button key={tab.id} onClick={()=>setHeroView(tab.id)}
                          className={`py-3 text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer border-b-2 ${
                            heroView===tab.id
                              ? 'border-aspireTeal text-aspireTeal bg-aspireTeal/8'
                              : 'border-transparent text-white/30 hover:text-white/60 hover:bg-white/3'
                          }`}>{tab.name}</button>
                      ))}
                    </div>

                    {/* Viewport */}
                    <div className="relative aspect-[4/3] flex items-center justify-center overflow-hidden bg-black/40">
                      <div className="absolute inset-0 bg-grid-pattern-dark opacity-20 pointer-events-none"></div>

                      {heroView==='apron' && (
                        <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-[10px]">
                          <div className="flex justify-between text-white/40">
                            <span>CAM-04 COGNITIVE RADAR</span>
                            <span className="text-emerald-400 font-bold">● ACTIVE</span>
                          </div>
                          <svg viewBox="0 0 400 300" className="w-full max-h-[76%] my-auto">
                            <line x1="50" y1="250" x2="350" y2="50" stroke="rgba(0,168,204,0.25)" strokeWidth="2" strokeDasharray="6 4"/>
                            <line x1="80" y1="250" x2="380" y2="50" stroke="rgba(0,168,204,0.12)" strokeWidth="1"/>
                            <circle cx="100" cy="180" r="5" fill="#00A8CC" opacity="0.9"/>
                            <circle cx="100" cy="180" r="14" fill="none" stroke="#00A8CC" strokeWidth="0.8" opacity="0.4"/>
                            <text x="116" y="184" fill="rgba(0,168,204,0.7)" fontSize="8">GATE B14</text>
                            <circle cx="280" cy="100" r="5" fill="#00A8CC" opacity="0.9"/>
                            <circle cx="280" cy="100" r="14" fill="none" stroke="#00A8CC" strokeWidth="0.8" opacity="0.4"/>
                            <text x="210" y="104" fill="rgba(0,168,204,0.7)" fontSize="8">GATE B15</text>
                            <circle cx="190" cy="160" r="3" fill="#6EE7B7" opacity="0.8"/>
                            <text x="198" y="164" fill="rgba(110,231,183,0.7)" fontSize="7">GATE C2</text>
                            <g className="animate-plane-flow">
                              <polygon points="0,-7 7,7 -7,7" fill="#00CFFF"/>
                              <circle cx="0" cy="0" r="15" fill="none" stroke="#00CFFF" strokeWidth="0.8" className="animate-ping"/>
                              <text x="12" y="3" fill="#7EE3F5" fontSize="8" fontWeight="bold">EK-201 (A380)</text>
                            </g>
                          </svg>
                          <div className="flex justify-between text-white/30 border-t border-white/8 pt-2">
                            <span>LATENCY: 12ms</span><span>TARGETS: 14 ACTIVE</span>
                          </div>
                        </div>
                      )}

                      {heroView==='density' && (
                        <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-[10px]">
                          <div className="flex justify-between text-white/40">
                            <span>CAM-11 PASSENGER HEATMAP</span>
                            <span className="text-aspireTeal font-bold">● SYNCED</span>
                          </div>
                          <div className="relative flex-1 flex items-center justify-center my-3">
                            <div className="absolute w-32 h-32 rounded-full bg-red-500/20 blur-2xl animate-pulse"></div>
                            <div className="absolute w-20 h-20 rounded-full bg-amber-400/15 blur-xl animate-pulse" style={{animationDelay:'1s'}}></div>
                            <div className="grid grid-cols-4 gap-3 w-full px-4 text-[9px]">
                              {[{n:'ZONE A',v:'88%',c:'text-red-400',b:'bg-red-500/20'},{n:'ZONE B',v:'42%',c:'text-emerald-400',b:'bg-emerald-500/10'},{n:'ZONE C',v:'14%',c:'text-emerald-400',b:'bg-emerald-500/10'},{n:'ZONE D',v:'67%',c:'text-amber-400',b:'bg-amber-400/15'}].map((z,i)=>(
                                <div key={i} className={`${z.b} border border-white/8 rounded-lg p-2 flex flex-col gap-1`}>
                                  <span className="text-white/40">{z.n}</span>
                                  <span className={`font-bold text-sm ${z.c}`}>{z.v}</span>
                                  <span className="text-white/30">density</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between text-white/30 border-t border-white/8 pt-2">
                            <span>FLOW: NOMINAL</span><span>QUEUE AVG: 4.8m</span>
                          </div>
                        </div>
                      )}

                      {heroView==='satellite' && (
                        <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-[10px]">
                          <div className="flex justify-between text-white/40">
                            <span>SPATIAL COGNITIVE ORBIT</span>
                            <span className="text-aspireTeal font-bold animate-pulse">● SCANNING</span>
                          </div>
                          <div className="relative flex-1 flex items-center justify-center my-2">
                            <div className="absolute w-44 h-44 border border-aspireTeal/20 rounded-full animate-pulse-ring"></div>
                            <div className="absolute w-44 h-44 border border-dashed border-white/8 rounded-full rotate-slow"></div>
                            <div className="absolute w-28 h-28 border border-white/6 rounded-full rotate-reverse"></div>
                            <div className="absolute top-[28%] left-[22%] w-2 h-2 bg-aspireTeal rounded-full animate-ping"></div>
                            <div className="absolute bottom-[28%] right-[22%] w-2 h-2 bg-emerald-400 rounded-full animate-ping" style={{animationDelay:'1.5s'}}></div>
                            <div className="text-center z-10 bg-aspireInk/80 backdrop-blur px-4 py-2 rounded-lg border border-aspireTeal/20">
                              <div className="text-[9px] text-white/30">SATELLITE POSITION</div>
                              <div className="text-sm text-aspireTeal font-bold">DXB_LON: 55.36°</div>
                            </div>
                          </div>
                          <div className="flex justify-between text-white/30 border-t border-white/8 pt-2">
                            <span>RESOLUTION: 0.5m</span><span>SPATIAL SYNC: 100%</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Status footer */}
                    <div className="px-5 py-3 flex justify-between items-center border-t border-white/8 font-mono text-[10px]">
                      <div className="flex items-center gap-2 text-white/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-pulse"></span>
                        COCKPIT ENGINE: ONLINE
                      </div>
                      <span className="text-white/20">V2.4.12</span>
                    </div>
                  </div>

                  {/* Floating stat chips below card */}
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {[
                      {v:'50+', l:'Airports', c:'text-white'},
                      {v:'12ms', l:'Avg Latency', c:'text-aspireTeal'},
                      {v:'99.98%', l:'Uptime', c:'text-emerald-400'},
                    ].map((s,i)=>(
                      <div key={i} className="text-center rounded-xl py-3 border border-white/8 bg-white/3 backdrop-blur-sm">
                        <div className={`font-montserrat font-extrabold text-lg ${s.c}`}>{s.v}</div>
                        <div className="text-[10px] text-white/35 font-mono">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>


        </header>

        {/* Stats Band */}
        <section className="bg-aspireBgBand py-7 border-y border-aspireBorder">
          <div className="max-w-[1200px] mx-auto px-6 flex justify-around flex-wrap gap-5 text-center max-md:flex-col">
            <div className="flex flex-col items-center gap-1">
              <div className="font-montserrat text-[28px] font-extrabold text-aspireBlue">{airportsCount}+</div>
              <div className="text-sm text-aspireBody font-medium">Airports</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="font-montserrat text-[28px] font-extrabold text-aspireBlue">Real-time</div>
              <div className="text-sm text-aspireBody font-medium">AI Monitoring</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="font-montserrat text-[28px] font-extrabold text-aspireBlue">{engineLayers}</div>
              <div className="text-sm text-aspireBody font-medium">Core Intelligence Layers</div>
            </div>
          </div>
        </section>

        {/* ===== MEET ASPIRE ===== */}
        <section className="py-24 max-md:py-16 overflow-hidden" id="meet">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="reveal text-center mb-14">
              <span className="inline-flex items-center gap-2 bg-aspireTeal/8 border border-aspireTeal/20 text-aspireTeal px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-ping"></span>
                Unified Intelligence
              </span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[52px] font-extrabold text-aspireInk leading-[1.2] mb-5">Meet ASPIRE</h2>
              <p className="text-[17px] text-aspireBody max-w-[680px] mx-auto leading-relaxed">
                The unified spatial intelligence layer that bridges the gap between raw data and operational excellence.
              </p>
            </div>

            {/* Hero Image */}
            <div className="reveal relative rounded-2xl overflow-hidden shadow-2xl border border-aspireBorder mb-14">
              <img src="/aspire-hero.png" alt="ASPIRE Digital Twin Platform" className="w-full object-cover" style={{maxHeight:'520px'}} />
              <div className="absolute inset-0 bg-gradient-to-t from-aspireInk/60 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
                <div>
                  <div className="text-white font-montserrat text-2xl font-extrabold drop-shadow">Real-Time Airport Digital Twin</div>
                  <div className="text-aspireTeal text-sm font-mono mt-1">Sub-second latency · AI-powered · Always-on</div>
                </div>
                <div className="flex gap-3">
                  {[{l:'Spatial Sync', v:'100%', c:'text-emerald-400'},{l:'AI Inference', v:'99.98%', c:'text-aspireTeal'},{l:'Latency', v:'12ms', c:'text-amber-400'}].map((s,i)=>(
                    <div key={i} className="bg-aspireInk/70 backdrop-blur border border-white/10 rounded-xl px-4 py-2.5 text-center">
                      <div className={`text-lg font-extrabold font-montserrat ${s.c}`}>{s.v}</div>
                      <div className="text-[10px] text-white/60 font-mono">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-column value props */}
            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
              {[
                { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>, title:'Real-time Monitoring', desc:'Continuous spatial awareness across all airport assets with sub-second latency data integration.' },
                { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><path d="M12 8v4l3 3"/></svg>, title:'AI Analytics', desc:'Neural processing of traffic patterns to predict delays and suggest optimal resource allocation.' },
                { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, title:'Unified Ecosystem', desc:'A single source of truth for security, logistics, and maintenance teams to collaborate seamlessly.' }
              ].map((item, i) => (
                <div key={i} className="reveal bg-white border border-aspireBorder rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-aspireBgBand flex items-center justify-center text-aspireBlue mb-4 border border-aspireBorder">{item.icon}</div>
                  <h3 className="font-montserrat font-bold text-aspireInk text-[17px] mb-2">{item.title}</h3>
                  <p className="text-sm text-aspireBody leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROBLEM SECTION ===== */}
        <section className="bg-aspireInk py-24 max-md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-40 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-aspireTeal/5 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="reveal text-center mb-14">
              <span className="inline-flex items-center gap-2 border border-aspireTeal/30 text-aspireTeal px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-pulse"></span>
                The Challenge
              </span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[48px] font-extrabold text-white leading-[1.2] mb-5">Airports Are Complex.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-aspireTeal to-[#00CFFF]">Systems Aren't Connected.</span></h2>
              <p className="text-[17px] text-white/60 max-w-[640px] mx-auto leading-relaxed">A unified AI platform powering every touchpoint of airport operations — from airside efficiency to terminal management and beyond.</p>
            </div>

            <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
              {[
                { icon: '⊞', label:'No Unified View', desc:'Critical information scattered across siloed dashboards and legacy software layers.', color:'border-red-500/30 bg-red-500/5' },
                { icon: '⛓', label:'Disconnected Systems', desc:'Lack of interoperability between airside, terminal, and landside monitoring protocols.', color:'border-amber-500/30 bg-amber-500/5' },
                { icon: '⏱', label:'Delayed Decisions', desc:'Reactive responses caused by delayed data reporting and manual communication chains.', color:'border-amber-500/30 bg-amber-500/5' },
                { icon: '🧠', label:'Limited Insights', desc:'Missing predictive capabilities to anticipate bottlenecks before they impact operations.', color:'border-red-500/30 bg-red-500/5' },
              ].map((p, i) => (
                <div key={i} className={`reveal border ${p.color} rounded-2xl p-7 backdrop-blur-sm`}>
                  <div className="text-3xl mb-4">{p.icon}</div>
                  <h3 className="font-montserrat font-bold text-white text-[18px] mb-2">{p.label}</h3>
                  <p className="text-sm text-white/55 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SYSTEM CAPABILITIES ===== */}
        <section className="py-24 max-md:py-16" id="capabilities">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="reveal text-center mb-14">
              <span className="inline-block text-aspireTeal font-semibold text-xs tracking-[0.16em] uppercase mb-5">System Capabilities</span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[48px] font-extrabold text-aspireInk leading-[1.2] mb-5">Built for Every Layer<br/>of Airport Operations</h2>
            </div>
            <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
              {[
                { tag:'Monitoring dashboard', title:'Real-Time Heatmaps & Live Asset Tracking', desc:'Live heatmaps and asset tracking across multiple airport terminals with instant alerting and drill-down analytics.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
                { tag:'AI Forecasting', title:'Predictive Passenger Flow Modeling', desc:'Gate assignment optimization and passenger flow modeling powered by neural forecasting algorithms.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 18l5-5 4 4 5-6 4 3"/><path d="M3 21h18"/></svg> },
                { tag:'Safety & Compliance', title:'Automated Incident Detection & Reporting', desc:'Spatial auditing with automated incident detection and regulatory compliance reporting.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg> },
                { tag:'Collaboration System', title:'Inter-Departmental Shared Operational Views', desc:'Real-time messaging and shared views enabling instant cross-team response and operational alignment.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
              ].map((cap, i) => (
                <div key={i} className="reveal group bg-white border border-aspireBorder rounded-2xl p-8 shadow-sm hover:shadow-lg hover:border-aspireTeal/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-aspireBlue/8 border border-aspireBlue/15 flex items-center justify-center text-aspireBlue flex-shrink-0 group-hover:bg-aspireTeal/10 group-hover:text-aspireTeal group-hover:border-aspireTeal/30 transition-all">{cap.icon}</div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-aspireTeal mb-1 block">{cap.tag}</span>
                      <h3 className="font-montserrat font-bold text-aspireInk text-[17px] mb-2">{cap.title}</h3>
                      <p className="text-sm text-aspireBody leading-relaxed">{cap.desc}</p>
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-aspireBorder flex items-center gap-1.5 text-xs font-semibold text-aspireTeal group-hover:gap-3 transition-all">
                    Explore capability
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== INDUSTRY USE CASES ===== */}
        <section className="bg-aspireBgAlt py-24 max-md:py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="reveal text-center mb-14">
              <span className="inline-block text-aspireTeal font-semibold text-xs tracking-[0.16em] uppercase mb-5">Industry Use Cases</span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[48px] font-extrabold text-aspireInk leading-[1.2] mb-5">Proven Across Every<br/>Airport Domain</h2>
            </div>
            <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
              {[
                { title:'Passenger Flow Optimization', desc:'Minimize wait times and identify congestion bottlenecks in real-time.', gradient:'from-aspireTeal/15 to-aspireTeal/5', accent:'text-aspireTeal', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
                { title:'Airside Monitoring', desc:'Track ground support equipment and enhance runway safety protocols.', gradient:'from-aspireBlue/10 to-aspireBlue/3', accent:'text-aspireBlue', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19V5M5 12l7-7 7 7"/><path d="M4 19h16"/></svg> },
                { title:'Resource Planning', desc:'Dynamic staffing and equipment deployment based on live demand data.', gradient:'from-emerald-500/10 to-emerald-500/3', accent:'text-emerald-600', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2M8 7V5a2 2 0 0 0-4 0v2M12 12v5M9.5 14.5h5"/></svg> },
                { title:'Emergency Coordination', desc:'Accelerate response times with precise spatial location of incidents.', gradient:'from-red-500/10 to-red-500/3', accent:'text-red-500', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/></svg> },
              ].map((uc, i) => (
                <div key={i} className={`reveal group bg-gradient-to-br ${uc.gradient} border border-aspireBorder rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 cursor-pointer`}>
                  <div className={`w-10 h-10 rounded-lg bg-white/80 flex items-center justify-center mb-4 border border-aspireBorder ${uc.accent} group-hover:scale-110 transition-transform`}>{uc.icon}</div>
                  <h3 className="font-montserrat font-bold text-aspireInk text-[15px] mb-2">{uc.title}</h3>
                  <p className="text-xs text-aspireBody leading-relaxed mb-4">{uc.desc}</p>
                  <span className={`text-[11px] font-bold ${uc.accent} flex items-center gap-1 group-hover:gap-2 transition-all`}>Explore Use Case <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TRANSFORM CTA ===== */}
        <section className="relative py-24 max-md:py-16 overflow-hidden bg-gradient-to-br from-aspireBlue via-[#112a52] to-aspireInk">
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-30 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-aspireTeal/8 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="max-w-[900px] mx-auto px-6 text-center relative z-10">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 border border-aspireTeal/40 text-aspireTeal px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-pulse"></span>Take Flight
              </span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[54px] font-extrabold text-white leading-[1.2] mb-6">
                Transform Airport Operations<br/>with Intelligence
              </h2>
              <p className="text-[17px] text-white/60 max-w-[580px] mx-auto leading-relaxed mb-10">
                Join the world's most advanced airports and take your operational control to the next altitude.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={() => { setModalMode('demo'); setIsModalOpen(true); }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-[15px] bg-aspireTeal text-white hover:bg-aspireTeal/90 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,168,204,0.35)] transition-all cursor-pointer"
                >
                  Request a Private Demo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </button>
                <a
                  href="mailto:info@mbstech.ai"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-[15px] border border-white/25 text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all"
                >
                  Talk to our Experts
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 max-md:py-16" id="features">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="reveal">
              <span className="inline-block text-aspireTeal font-semibold text-xs tracking-[0.16em] uppercase mb-6">How ASPIRE Works</span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[46px] leading-[1.25] text-aspireInk font-extrabold mb-6 max-w-[760px]">Six Layers of Airport Intelligence</h2>
              <p className="text-[17px] text-aspireBody max-w-[680px] mb-16 leading-relaxed">Each layer of ASPIRE works in concert — from satellite-grade spatial mapping to neural vision — delivering a single source of truth for airport operations.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
              {/* Card 1 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="2"/>
                    <path d="M4 12a8 8 0 0 1 8-8M20 12a8 8 0 0 1-8 8"/>
                    <path d="M2 12h2M20 12h2M12 2v2M12 20v2"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">Spatial Intelligence</h3>
                <p className="text-sm text-aspireBody leading-relaxed">AI-powered geospatial awareness and high-fidelity mapping across every terminal, apron, and runway.</p>
              </div>
              
              {/* Card 2 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 21V9l9-6 9 6v12"/>
                    <path d="M9 21v-8h6v8"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">Digitally Mapped Twin</h3>
                <p className="text-sm text-aspireBody leading-relaxed">A live digital replica of the physical airport — synchronized in real time with every asset and movement.</p>
              </div>

              {/* Card 3 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12a7 7 0 0 1 14 0"/>
                    <path d="M2 12a10 10 0 0 1 20 0"/>
                    <circle cx="12" cy="18" r="2"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">Interconnected IoT &amp; Infra</h3>
                <p className="text-sm text-aspireBody leading-relaxed">Sensors, RFID, cameras, and pressure detectors woven into one secure, low-latency data fabric.</p>
              </div>

              {/* Card 4 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="3"/>
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">ANSAS AI Vision</h3>
                <p className="text-sm text-aspireBody leading-relaxed">Neural analytics for fire, smoke, lane, speed, and object detection — surveillance that thinks ahead.</p>
              </div>

              {/* Card 5 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2C8 6 8 10 12 14c4-4 4-8 0-12z"/>
                    <path d="M5 22c0-6 3-9 7-9s7 3 7 9"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">Interoperable Services &amp; ESG</h3>
                <p className="text-sm text-aspireBody leading-relaxed">A sustainable, standards-based ecosystem designed for open integration and measurable ESG impact.</p>
              </div>

              {/* Card 6 */}
              <div className="card reveal bg-white border border-aspireBorder rounded-[14px] p-[30px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#cfdcef]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aspireBgBand to-white flex items-center justify-center text-aspireBlue border border-aspireBorder mb-[18px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M2 17l10-5 10 5"/>
                    <path d="M22 12L12 2 2 12"/>
                    <path d="M12 22v-7"/>
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-aspireInk mb-2">Phygital Experiences</h3>
                <p className="text-sm text-aspireBody leading-relaxed">Merging physical operations with digital intelligence for passengers, crews, and ground teams alike.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ANSAS Section */}
        <section className="bg-aspireBgAlt py-24 max-md:py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-[1fr_1.1fr] gap-12 items-start max-lg:grid-cols-1">
              <div className="reveal">
                <span className="inline-block text-aspireTeal font-semibold text-xs tracking-[0.16em] uppercase mb-6">ANSAS AI Engine</span>
                <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[42px] leading-[1.25] text-aspireInk font-extrabold mb-6">Advanced Neural &amp; Analytical System</h2>
                <p className="text-[16px] text-aspireBody mb-10 leading-relaxed max-w-[500px]">
                  A vision intelligence engine purpose-built for airport environments — trained on millions of operational scenarios to detect risk, optimize flow, and protect every meter of the apron.
                </p>
                
                {/* Interactive Feature Pills */}
                <div className="flex flex-wrap gap-2.5 max-w-[520px]">
                  {AI_FEATURES.map((item, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setSelectedAiFeature(idx)}
                      className={`border px-4 py-2.5 rounded-full text-[13.5px] font-semibold cursor-pointer transition-all duration-200 shadow-sm ${
                        selectedAiFeature === idx 
                          ? 'border-aspireTeal bg-aspireTeal text-white shadow-md -translate-y-0.5' 
                          : 'border-aspireBorder bg-white text-aspireInk hover:border-aspireTeal hover:text-aspireTeal'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Interactive Vision Display */}
              <div className="reveal bg-aspireInk border border-aspireBorder/10 rounded-2xl overflow-hidden shadow-xl w-full">
                {/* Header bar */}
                <div className="flex justify-between items-center px-5 py-3.5 bg-aspireBlue/40 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="text-[11px] font-mono tracking-wider font-semibold text-white/90">LIVE CAMERA FEED</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/50">{AI_FEATURES[selectedAiFeature].camera}</div>
                </div>
                
                {/* Simulation screen */}
                <div className="relative aspect-video bg-black/90 flex items-center justify-center border-b border-white/5 overflow-hidden">
                  {/* Grid pattern overlay */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none"></div>
                  
                  {/* Safety boundary indicators */}
                  <div className="absolute top-2 left-2 text-[9px] font-mono text-white/30">FPS: 60.0</div>
                  <div className="absolute top-2 right-2 text-[9px] font-mono text-white/30">SHUTTER: 1/250s</div>
                  
                  {/* CCTV scanlines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[size:100%_4px,_6px_100%] pointer-events-none"></div>
                  
                  {/* Feed simulation overlay */}
                  {AI_FEATURES[selectedAiFeature].sim}
                </div>
                
                {/* Terminal outputs */}
                <div className="p-5 font-mono text-xs text-white/90 bg-black/95 min-h-[140px] flex flex-col gap-1 overflow-y-auto">
                  <div className="text-aspireTeal/80 font-bold mb-1.5 flex justify-between">
                    <span>&gt;_ TELEMETRY_STREAM</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-sans ${
                      AI_FEATURES[selectedAiFeature].status === 'WARNING' 
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/20' 
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {AI_FEATURES[selectedAiFeature].status}
                    </span>
                  </div>
                  {AI_FEATURES[selectedAiFeature].logs.map((logLine, lIdx) => (
                    <div key={lIdx} className="text-white/70 leading-relaxed text-[11px]">{logLine}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-24 max-md:py-16" id="tech">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="reveal">
              <span className="inline-block text-aspireTeal font-semibold text-xs tracking-[0.16em] uppercase mb-6">Foundation</span>
              <h2 className="font-montserrat text-3xl md:text-4xl lg:text-[46px] leading-[1.25] text-aspireInk font-extrabold mb-6">Built on Enterprise-Grade Technology</h2>
              <p className="text-[17px] text-aspireBody max-w-[680px] mb-16 leading-relaxed">Mission-critical reliability, secure by design, engineered to scale across every gate and every region.</p>
            </div>
            
            <div className="grid grid-cols-6 gap-4 max-lg:grid-cols-3 max-md:grid-cols-1">
              {/* Tech 1 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="3"/>
                    <circle cx="12" cy="12" r="9"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">Optical Sensors</div>
              </div>

              {/* Tech 2 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="8" width="18" height="12" rx="2"/>
                    <path d="M7 8V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">IoT Devices</div>
              </div>

              {/* Tech 3 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">Computer Vision</div>
              </div>

              {/* Tech 4 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">Geospatial Systems</div>
              </div>

              {/* Tech 5 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M3 12h4l3-8 4 16 3-8h4"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">Real-time Data</div>
              </div>

              {/* Tech 6 */}
              <div className="tech reveal bg-white border border-aspireBorder rounded-xl py-6 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#cfdcef]">
                <div className="mx-auto mb-3 text-aspireBlue flex justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <ellipse cx="12" cy="6" rx="9" ry="3"/>
                    <path d="M3 6v6c0 1.7 4 3 9 3s9-1.3 9-3V6"/>
                    <path d="M3 12v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/>
                  </svg>
                </div>
                <div className="text-xs font-semibold text-aspireInk">Digital Twin Engine</div>
              </div>
            </div>
          </div>
        </section>

        {/* About Strip Section */}
        <section className="bg-aspireBlue text-white/85 py-16" id="about">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-[1.4fr_1fr] gap-10 items-center max-md:grid-cols-1 max-md:gap-7">
              <div className="reveal">
                <h2 className="text-white font-montserrat text-3xl font-bold mb-5 leading-[1.25]">About MBS Tech AI</h2>
                <p className="leading-relaxed">
                  Headquartered in Dubai with a growing global network, MBS Tech AI builds intelligent infrastructure platforms for the next generation of aviation. ASPIRE is our flagship Airport Spatial Platform — uniting AI, IoT, and digital twins into a single operational ecosystem.
                </p>
              </div>
              
              <div className="about-contact reveal flex flex-col gap-2 font-medium">
                <a href="mailto:info@mbstech.ai" className="text-white inline-flex items-center gap-2.5 hover:text-[#7ee3f5] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="M3 7l9 6 9-6"/>
                  </svg>
                  info@mbstech.ai
                </a>
                <a href="tel:+97142227307" className="text-white inline-flex items-center gap-2.5 hover:text-[#7ee3f5] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92V21a1 1 0 0 1-1.1 1 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.2 4.11 1 1 0 0 1 4.2 3h4.09a1 1 0 0 1 1 .75c.1.9.3 1.78.6 2.62a1 1 0 0 1-.23 1L8.1 8.91a16 16 0 0 0 6 6l1.54-1.55a1 1 0 0 1 1-.23c.84.3 1.72.5 2.62.6a1 1 0 0 1 .74 1z"/>
                  </svg>
                  +971 42227307
                </a>
                <a href="https://www.mbstech.ai" target="_blank" rel="noopener noreferrer" className="text-white inline-flex items-center gap-2.5 hover:text-[#7ee3f5] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
                  </svg>
                  www.mbstech.ai
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="bg-white text-aspireBody border-t border-aspireBorder py-16 pb-8">
          <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-[1.5fr_1fr_1.2fr] gap-12 items-start max-md:grid-cols-1 max-md:gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5 font-montserrat font-extrabold text-aspireBlue text-[22px] tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-aspireTeal shadow-[0_0_0_4px_rgba(0,168,204,0.15)]"></span>
                ASPIRE
              </div>
              <p className="text-sm leading-relaxed max-w-[340px]">
                Airport Spatial Platform for Intelligent Real-time Ecosystems. Synchronizing physical hubs with spatial intelligence.
              </p>
              
              {/* Uptime System Status badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg w-fit text-[11px] font-mono tracking-wide mt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>SYSTEM STATUS: ONLINE (99.98% UPTIME)</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <strong className="text-aspireInk font-montserrat font-bold text-sm tracking-wider uppercase">Platform</strong>
              <div className="flex flex-col gap-2.5 text-sm">
                <a href="#features" className="hover:text-aspireTeal transition-colors" onClick={(e) => handleNavLinkClick(e, 'features')}>Features</a>
                <a href="#tech" className="hover:text-aspireTeal transition-colors" onClick={(e) => handleNavLinkClick(e, 'tech')}>Technology</a>
                <a href="#about" className="hover:text-aspireTeal transition-colors" onClick={(e) => handleNavLinkClick(e, 'about')}>About MBS Tech AI</a>
                {isLoggedIn ? (
                  <a href="#" className="hover:text-aspireTeal transition-colors font-medium text-aspireTeal" onClick={(e) => { e.preventDefault(); swapPage('dashboard'); }}>Go to Cockpit</a>
                ) : (
                  <a href="#" className="hover:text-aspireTeal transition-colors" onClick={(e) => { e.preventDefault(); showLogin(); }}>Operator Login</a>
                )}
              </div>
            </div>
            
            <div className="flex flex-col gap-5">
              <strong className="text-aspireInk font-montserrat font-bold text-sm tracking-wider uppercase">Subscribe to Updates</strong>
              <p className="text-xs leading-relaxed">Get the latest insights on cognitive aviation infrastructure and AI vision research.</p>
              
              {/* High-tech subscribe input */}
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="name@airport.com"
                  className="bg-white border border-aspireBorder text-aspireInk placeholder:text-aspireBody/50 text-xs px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-aspireTeal focus:ring-2 focus:ring-aspireTeal/20 transition-all flex-1"
                />
                <button type="submit" className="bg-aspireTeal hover:bg-aspireTeal/90 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all cursor-pointer">
                  Subscribe
                </button>
              </form>
              
              <div className="flex gap-3 mt-1">
                <a href="#" className="w-[36px] h-[36px] rounded-lg bg-aspireBgAlt border border-aspireBorder flex items-center justify-center text-aspireBlue hover:bg-aspireBlue hover:text-white hover:border-aspireBlue transition-all" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.6v1.7h.05c.5-.95 1.7-1.95 3.5-1.95 3.75 0 4.45 2.45 4.45 5.65V21H17.6v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H10z"/>
                  </svg>
                </a>
                <a href="#" className="w-[36px] h-[36px] rounded-lg bg-aspireBgAlt border border-aspireBorder flex items-center justify-center text-aspireBlue hover:bg-aspireBlue hover:text-white hover:border-aspireBlue transition-all" aria-label="X">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 3h3l-7.5 8.6L22 21h-6.8l-5.3-6.9L3.8 21H1l8-9.2L1.5 3H8.4l4.8 6.4z"/>
                  </svg>
                </a>
                <a href="mailto:info@mbstech.ai" className="w-[36px] h-[36px] rounded-lg bg-aspireBgAlt border border-aspireBorder flex items-center justify-center text-aspireBlue hover:bg-aspireBlue hover:text-white hover:border-aspireBlue transition-all" aria-label="Email">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="M3 7l9 6 9-6"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="max-w-[1200px] mx-auto px-6 mt-12 pt-6 border-t border-aspireBorder flex justify-between items-center text-xs text-aspireBody/60 max-sm:flex-col max-sm:gap-3 max-sm:text-center">
            <span>© 2025 MBS Tech AI. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-aspireInk transition-colors" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <a href="#" className="hover:text-aspireInk transition-colors" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            </div>
          </div>
        </footer>

      </div>

      {/* ============ LOGIN PAGE ============ */}
      <div id="login" className={getPageClass('login')}>
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{background: 'linear-gradient(135deg, #0D1B2A 0%, #1A3C6E 50%, #0D1B2A 100%)'}}>
          {/* Background grid */}
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-30 pointer-events-none"></div>
          {/* Ambient glows */}
          <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] bg-aspireTeal/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-[-15%] right-[-10%] w-[500px] h-[500px] bg-aspireBlue/20 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 w-full max-w-[460px] px-4">
            <Card className="shadow-2xl border-white/10 bg-white/95 backdrop-blur-xl animate-card-in">
              <CardHeader className="text-center pb-2 pt-8 px-8">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2.5 mb-3">
                  <span className="w-3 h-3 rounded-full bg-aspireTeal shadow-[0_0_0_5px_rgba(0,168,204,0.18)]"></span>
                  <span className="font-montserrat font-extrabold text-aspireBlue text-2xl tracking-wider">ASPIRE</span>
                </div>
                <Badge variant="default" className="mx-auto mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-pulse"></span>
                  Operator Portal
                </Badge>
                <CardDescription className="mt-2 text-aspireBody/70 text-[13px]">
                  Airport Spatial Intelligence Platform
                </CardDescription>
              </CardHeader>

              <CardContent className="px-8 pb-8 pt-6">
                <form onSubmit={handleLoginSubmit} className="space-y-5">

                  {/* Email field */}
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email / Username</Label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-aspireBody/40 pointer-events-none">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="3" y="5" width="18" height="14" rx="2"/>
                          <path d="M3 7l9 6 9-6"/>
                        </svg>
                      </span>
                      <Input
                        id="login-email"
                        type="text"
                        placeholder="you@airport.com"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Password field */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-pw">Password</Label>
                      <a
                        href="#"
                        className="text-[11px] text-aspireTeal font-semibold hover:underline"
                        onClick={(e) => e.preventDefault()}
                      >
                        Forgot password?
                      </a>
                    </div>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-aspireBody/40 pointer-events-none">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="4" y="11" width="16" height="10" rx="2"/>
                          <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
                        </svg>
                      </span>
                      <Input
                        id="login-pw"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-11"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-aspireBody/40 hover:text-aspireBlue transition-colors p-1"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                            <line x1="1" y1="1" x2="23" y2="23"/>
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/>
                            <circle cx="12" cy="12" r="3"/>
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Sign In button */}
                  <Button type="submit" size="lg" className="w-full text-[15px] mt-1" disabled={isLoggingIn}>
                    {isLoggingIn ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Authenticating...
                      </span>
                    ) : (
                      <>
                        Sign In
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M13 5l7 7-7 7"/>
                        </svg>
                      </>
                    )}
                  </Button>

                  {/* Divider */}
                  <div className="flex items-center gap-3">
                    <Separator className="flex-1" />
                    <span className="text-[11px] text-aspireBody/50 font-medium uppercase tracking-wider">or</span>
                    <Separator className="flex-1" />
                  </div>

                  {/* Back to home */}
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="w-full text-[15px]"
                    onClick={showLanding}
                    disabled={isLoggingIn}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                    Back to Home
                  </Button>

                </form>

                {/* Footer note */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p className="text-[11px] text-aspireBody/50 font-mono">Secured by MBS Tech AI · Enterprise Auth</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* ============ DASHBOARD COCKPIT PAGE ============ */}
      <div id="dashboard" className={`${getPageClass('dashboard')} h-screen w-screen flex flex-col bg-[#070F19] overflow-hidden text-white`}>
        {/* Dashboard Topbar */}
        <header className="h-16 border-b border-white/10 bg-[#0D1B2A]/90 backdrop-blur-md flex items-center justify-between px-6 z-20 flex-shrink-0 select-none">
          {/* Left Logo and Badge */}
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-2.5 font-montserrat font-extrabold text-white text-lg tracking-wider" onClick={(e) => { e.preventDefault(); swapPage('landing'); }}>
              <span className="relative flex">
                <span className="w-2.5 h-2.5 rounded-full bg-aspireTeal animate-ping absolute opacity-50"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-aspireTeal relative"></span>
              </span>
              ASPIRE
            </a>
            <div className="h-4 w-px bg-white/20"></div>
            {selectedAirport === 'KOLKATA' && (
              <div className="flex items-center gap-2 bg-aspireTeal/10 border border-aspireTeal/30 px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wider text-aspireTeal">
                <span className="w-1.5 h-1.5 rounded-full bg-aspireTeal animate-pulse"></span>
                KOLKATA COCKPIT
              </div>
            )}
          </div>

          {/* Right logout & user info */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setSelectedAirport('');
                localStorage.removeItem('aspire_isLoggedIn');
                localStorage.removeItem('aspire_activePage');
                swapPage('landing');
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 hover:border-red-500/40 text-red-400 text-xs font-semibold tracking-wider cursor-pointer transition-all"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
              </svg>
              <span>LOGOUT</span>
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden relative">
          {selectedAirport === 'KOLKATA' ? (
            <div className="flex-1 h-full w-full relative bg-[#040D1A]">
              {activePage === 'dashboard' && (
                <iframe
                  src="https://kolkata-sim.sandbox.spatialverse.online/"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  title="ASPIRE - Kolkata Airport Spatial Twin"
                  onLoad={() => setIframeLoaded(true)}
                />
              )}

              {/* Loader Overlay */}
              {!iframeLoaded && (
                <div className="absolute inset-0 bg-[#070F19] z-30 flex flex-col items-center justify-center p-6">
                  <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>

                  {/* High tech loader animation */}
                  <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 border-2 border-dashed border-aspireTeal/20 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                    <div className="absolute inset-4 border border-white/5 rounded-full"></div>
                    <div className="absolute inset-6 border border-aspireTeal/30 rounded-full animate-pulse"></div>
                    <div className="absolute inset-10 border border-dashed border-aspireBlue/40 rounded-full rotate-reverse" style={{ animationDuration: '10s' }}></div>
                    
                    {/* Center pulsing radar dot */}
                    <div className="relative z-10 w-16 h-16 rounded-full bg-aspireInk border border-aspireTeal/40 flex items-center justify-center shadow-[0_0_30px_rgba(0,168,204,0.3)]">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aspireTeal opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-aspireTeal"></span>
                      </span>
                    </div>
                  </div>

                  <h3 className="font-montserrat font-bold text-lg text-white mb-2 tracking-wide uppercase">
                    Loading Spatial Simulation
                  </h3>
                  <p className="text-xs text-aspireTeal font-mono mb-6 tracking-widest uppercase">
                    Kolkata, IN (CCU)
                  </p>

                  {/* Progress sequence */}
                  <div className="w-full max-w-[360px] bg-white/5 border border-white/10 rounded-full h-1 overflow-hidden mb-4">
                    <div 
                      className="bg-gradient-to-r from-aspireTeal to-aspireTeal/40 h-full transition-all duration-700 ease-out"
                      style={{ width: `${(loadingStep + 1) * 20}%` }}
                    ></div>
                  </div>

                  <div className="text-[11px] font-mono text-white/50 h-5 flex items-center animate-pulse">
                    {LOADING_STEPS[loadingStep] || "Establishing secure network connection..."}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center relative bg-[#040D1A]">
              <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>
              
              <div className="relative z-10 w-full max-w-[440px] p-8 bg-[#0D1B2A]/80 border border-white/10 rounded-xl backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-aspireTeal animate-pulse"></span>
                  <h2 className="text-xl font-montserrat font-bold text-white tracking-widest uppercase">Select Terminal</h2>
                </div>
                <p className="text-[13px] text-aspireBody/60 mb-8 text-center font-mono">Initialize secure spatial environment connection</p>
                
                <div className="space-y-5 relative">
                  <div className="relative">
                    <select 
                      className="w-full bg-[#070F19] border border-white/10 hover:border-white/20 text-white rounded-lg p-4 pl-5 outline-none focus:border-aspireTeal focus:ring-1 focus:ring-aspireTeal transition-all appearance-none cursor-pointer font-mono text-sm"
                      value={selectedAirport}
                      onChange={(e) => {
                        if (e.target.value === 'KOLKATA') {
                          setSelectedAirport('KOLKATA');
                        }
                      }}
                    >
                      <option value="" disabled>-- Connect to Airport Node --</option>
                      <option value="KOLKATA">Netaji Subhash Chandra Bose Intl (CCU)</option>
                      <option value="DELHI" disabled>Indira Gandhi Intl (DEL) - OFFLINE</option>
                      <option value="MUMBAI" disabled>Chhatrapati Shivaji Maharaj Intl (BOM) - OFFLINE</option>
                      <option value="BENGALURU" disabled>Kempegowda Intl (BLR) - OFFLINE</option>
                      <option value="CHENNAI" disabled>Chennai Intl (MAA) - OFFLINE</option>
                    </select>
                    
                    {/* Custom dropdown arrow */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-aspireTeal">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-[10px] text-emerald-400/80 text-center font-mono mt-4 bg-emerald-950/20 py-2 rounded border border-emerald-500/20">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Only Kolkata (CCU) is authorized for your clearance tier.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ============ INTERACTIVE MODAL OVERLAY ============ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-aspireInk/60 backdrop-blur-md">
          {/* Modal Card */}
          <div className="relative w-full max-w-[540px] bg-white border border-aspireBorder rounded-2xl p-8 shadow-2xl animate-card-in">
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 text-aspireInk/50 hover:text-aspireInk text-2xl transition-colors cursor-pointer bg-transparent border-0 p-1"
              onClick={() => { setIsModalOpen(false); setIsDemoSubmitted(false); }}
              aria-label="Close modal"
            >
              ×
            </button>
            
            {modalMode === 'demo' ? (
              <div>
                {isDemoSubmitted ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center mx-auto mb-5">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <h3 className="font-montserrat text-2xl font-bold text-aspireBlue mb-3">Request Received</h3>
                    <p className="text-sm text-aspireBody leading-relaxed max-w-[380px] mx-auto mb-6">
                      Thank you, {demoName}! An ASPIRE integration specialist will contact you at {demoEmail} within 24 hours.
                    </p>
                    <button 
                      onClick={() => { setIsModalOpen(false); setIsDemoSubmitted(false); }}
                      className="px-6 py-2.5 rounded-lg bg-aspireBlue text-white font-semibold text-sm hover:bg-aspireBlueDeep transition-all"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-montserrat text-2xl font-extrabold text-aspireBlue mb-2">Request an ASPIRE Demo</h3>
                    <p className="text-xs text-aspireBody mb-6">Experience how AI vision and spatial twins transform airport operations.</p>
                    
                    <form onSubmit={(e) => { e.preventDefault(); setIsDemoSubmitted(true); }}>
                      <div className="mb-4">
                        <label className="block text-xs font-semibold text-aspireInk mb-2" htmlFor="demo-name">Full Name</label>
                        <input 
                          id="demo-name"
                          type="text" 
                          required
                          value={demoName}
                          onChange={(e) => setDemoName(e.target.value)}
                          placeholder="Captain John Doe"
                          className="w-full px-4 py-3 border border-aspireBorder rounded-lg text-sm bg-white text-aspireInk placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-aspireTeal focus:ring-4 focus:ring-aspireTeal/12 transition-all"
                        />
                      </div>
                      
                      <div className="mb-4">
                        <label className="block text-xs font-semibold text-aspireInk mb-2" htmlFor="demo-email">Work Email</label>
                        <input 
                          id="demo-email"
                          type="email" 
                          required
                          value={demoEmail}
                          onChange={(e) => setDemoEmail(e.target.value)}
                          placeholder="j.doe@dxbairport.ae"
                          className="w-full px-4 py-3 border border-aspireBorder rounded-lg text-sm bg-white text-aspireInk placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-aspireTeal focus:ring-4 focus:ring-aspireTeal/12 transition-all"
                        />
                      </div>

                      <div className="mb-6">
                        <label className="block text-xs font-semibold text-aspireInk mb-2" htmlFor="demo-role">Your Role</label>
                        <select 
                          id="demo-role"
                          value={demoRole}
                          onChange={(e) => setDemoRole(e.target.value)}
                          className="w-full px-4 py-3 border border-aspireBorder rounded-lg text-sm bg-white text-aspireInk focus:outline-none focus:border-aspireTeal focus:ring-4 focus:ring-aspireTeal/12 transition-all"
                        >
                          <option>Airport Operator</option>
                          <option>Ground Support Executive</option>
                          <option>Perimeter Security Chief</option>
                          <option>IT & Digital Twin Director</option>
                          <option>Other Aviation Professional</option>
                        </select>
                      </div>
                      
                      <button type="submit" className="w-full py-3 rounded-lg font-semibold text-[15px] cursor-pointer transition-all bg-aspireBlue text-white hover:bg-aspireBlueDeep hover:-translate-y-0.5 shadow-md">
                        Schedule Live Walkthrough
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <h3 className="font-montserrat text-xl font-bold text-aspireBlue mb-1">ASPIRE Platform Overview</h3>
                <p className="text-[11px] text-aspireBody mb-4">Live Spatial Intelligence Dashboard Playback</p>
                
                {/* Simulated high-tech video player */}
                <div className="relative aspect-video rounded-xl bg-aspireInk border border-aspireBorder/10 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
                  
                  {/* Glowing center visualization */}
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <div className="absolute inset-0 border border-aspireTeal/30 rounded-full animate-ping"></div>
                    <div className="absolute inset-4 border border-aspireTeal/40 rounded-full animate-pulse"></div>
                    <div className="absolute inset-8 border border-aspireBlue/50 rounded-full animate-pulse-ring-slow"></div>
                    <div className="relative z-10 w-12 h-12 rounded-full bg-aspireTeal flex items-center justify-center text-white cursor-pointer shadow-lg hover:scale-105 transition-transform">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="6 4 20 12 6 20 6 4"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Status Overlay HUD details */}
                  <div className="absolute bottom-2 left-3 right-3 flex justify-between text-[8.5px] font-mono text-white/50">
                    <span>SECTOR_08_FLOW: SECURE</span>
                    <span>TEL_LOCK: 99.4%</span>
                  </div>
                </div>
                
                <p className="text-[12px] text-aspireBody leading-relaxed mt-4 mb-1">
                  Learn how ASPIRE coordinates live spatial analytics, IoT signals, and ANSAS CCTV cameras inside a single high-fidelity cockpit.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
