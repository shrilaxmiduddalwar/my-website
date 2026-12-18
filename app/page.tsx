"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { CloudShader } from "@/components/ui/cloud-shader";
import { PaperPlanesWind } from "@/components/paper-planes-wind";
import { ProjectInquiryForm } from "@/components/project-inquiry-form";
import { GrasshopperMascot } from "@/components/grasshopper-mascot";

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const clientTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Fade-up observer
    const observerOptions = {
      threshold: 0.08,
      rootMargin: "0px 0px -30px 0px",
    };

    const scrollObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll(".fade-up");
    fadeElements.forEach((el) => scrollObserver.observe(el));

    // Fallback timer to ensure elements are visible
    const timer = setTimeout(() => {
      fadeElements.forEach((el) => el.classList.add("is-visible"));
    }, 300);

    // Section scrollspy
    const sections = document.querySelectorAll("main section[id]");
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      { threshold: 0.25 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));

    // Auto-scroll client track (pauses on touch or hover, syncs with user scroll)
    const clientTrack = clientTrackRef.current;
    let interval: NodeJS.Timeout | null = null;
    let isUserInteracting = false;

    let handlePointerDown: (() => void) | null = null;
    let handlePointerUp: (() => void) | null = null;

    if (clientTrack) {
      handlePointerDown = () => {
        isUserInteracting = true;
      };
      handlePointerUp = () => {
        setTimeout(() => {
          isUserInteracting = false;
        }, 4000);
      };

      clientTrack.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointerup", handlePointerUp, { passive: true });

      interval = setInterval(() => {
        if (isUserInteracting || clientTrack.matches(":hover")) return;
        const cardWidth = 320;
        const maxScroll = clientTrack.scrollWidth - clientTrack.clientWidth;
        const nextScroll = clientTrack.scrollLeft + cardWidth;
        const targetScroll = nextScroll >= maxScroll - 10 ? 0 : nextScroll;
        clientTrack.scrollTo({ left: targetScroll, behavior: "smooth" });
      }, 5000);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      scrollObserver.disconnect();
      spyObserver.disconnect();
      clearTimeout(timer);
      if (interval) clearInterval(interval);
      if (clientTrack && handlePointerDown) {
        clientTrack.removeEventListener("pointerdown", handlePointerDown);
      }
      if (handlePointerUp) {
        window.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, []);

  // Records the lead conversion without opening the link a second time
  const handleTrackConversion = () => {
    if (typeof window !== "undefined" && (window as any).gtag_track_conversion) {
      (window as any).gtag_track_conversion();
    }
  };

  return (
    <>
      {/* 1. FIXED FULLPAGE CLOUD SHADER */}
      <div className="fullpage-cloud-bg" aria-hidden="true">
        <CloudShader
          className="h-full w-full opacity-90 pointer-events-none"
          speed={0.7}
          count={6}
          cloudColor="#ffffff"
          skyTopColor="#1d4ed8"
          skyBottomColor="#dbeafe"
        />
      </div>

      {/* 2. ANIMATED WIND BREEZE & FLOATING PAPER PLANES */}
      <PaperPlanesWind />

      {/* 3. INTERACTIVE 3D BABYCO MASCOT */}
      <GrasshopperMascot />



      {/* Header Navigation with Frosted Blur Glass */}
      <header id="site-header" className={`sticky top-0 z-50 ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#about" className="brand" onClick={() => setMobileMenuOpen(false)}>
            <img src="/ignito-logo.png" alt="Ignito Corporation Logo" width={44} height={44} />
            <span className="brand-text">
              Ignito <span>Corporation</span>
            </span>
          </a>

          <button
            className="mobile-menu-btn"
            id="mobile-toggle"
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className={mobileMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
          </button>

          {/* Mobile Overlay to dismiss menu on tap */}
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`} id="nav-menu">
            <a
              href="#inquiry"
              className={activeSection === "inquiry" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              Inquiry
            </a>
            <a
              href="#ilikepdfs"
              className={activeSection === "ilikepdfs" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              PDF Tools
            </a>
            <a
              href="#about"
              className={activeSection === "about" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className={activeSection === "services" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#project"
              className={activeSection === "project" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              Project
            </a>
            <a
              href="#tachyon"
              className={activeSection === "tachyon" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              Tachyon
            </a>
            <a
              href="#clients"
              className={activeSection === "clients" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              Clients
            </a>
            <Link href="/privacy" onClick={() => setMobileMenuOpen(false)}>
              Privacy
            </Link>
            <a
              href="/PORTFOLIOO.pdf"
              download
              className="nav-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              <i className="fas fa-download"></i> Portfolio
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative pt-4 sm:pt-6 pb-12 sm:pb-20">
          <div className="hero">
            <div className="hero-grid">
              <div className="hero-content fade-up">
                <a className="ilp-announce" href="#ilikepdfs">
                  <span className="ilp-announce-new">New</span>
                  <img src="/ilikepdfs-logo.svg" alt="" width={18} height={18} aria-hidden="true" />
                  <span>I Like PDFs: free PDF tools, now live</span>
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
                <div className="hero-badge bg-white/90 backdrop-blur-md border border-blue-200 shadow-sm">
                  <i className="fas fa-wand-magic-sparkles text-blue-600"></i> AI & Business Automation Specialists
                </div>
                <h1 className="hero-title text-slate-900 drop-shadow-sm">
                  Automate & Scale Your Business With Intelligent{" "}
                  <span className="marker-highlight">AI Solutions</span> &{" "}
                  <span className="wavy-underline">Smart Software</span>
                </h1>
                <p className="hero-subtitle text-slate-800 font-medium drop-shadow-sm">
                  Ignito Corporation engineers autonomous AI agents, intelligent business automation pipelines, custom web & mobile apps, and cloud systems to eliminate repetitive manual work, streamline operations, and accelerate business growth.
                </p>
                <div className="hero-actions-wrapper">
                  <div className="hero-actions">
                    <a className="btn btn-primary shadow-lg" href="#inquiry">
                      <i className="fas fa-robot"></i> Automate My Business
                    </a>
                    <a className="btn btn-secondary bg-white/90 backdrop-blur-md" href="/PORTFOLIOO.pdf" download>
                      <i className="fas fa-file-arrow-down"></i> Download Portfolio
                    </a>
                  </div>
                  <div className="hero-pricing-note">
                    <span className="handwritten-text">
                      <i className="fas fa-circle-check"></i> Transparent pricing &bull; No hidden fees
                    </span>
                  </div>
                </div>
                <div className="hero-stats-grid">
                  <div className="mini-stat-card glass-card shadow-sm">
                    <div className="mini-stat-num">AI + Cloud</div>
                    <div className="mini-stat-label">End-to-end intelligent business automation</div>
                  </div>
                  <div className="mini-stat-card glass-card shadow-sm">
                    <div className="mini-stat-num">90%+</div>
                    <div className="mini-stat-label">Reduction in manual tasks & operational friction</div>
                  </div>
                </div>
              </div>

              <aside className="hero-card-panel fade-up delay-2 glass-card shadow-xl">
                <div className="hero-card-header">
                  <div className="hero-card-title">
                    <i className="fas fa-robot" style={{ color: "var(--primary)" }}></i> AI Automation Leader
                  </div>
                  <div className="status-tag">
                    <span className="status-dot"></span> AI Engines Active
                  </div>
                </div>
                <p className="hero-card-desc">
                  We engineer tailor-made AI agents, automated workflow pipelines, and intelligent business systems that eliminate repetitive overhead and scale your company with speed and precision.
                </p>
                <div className="hero-stats-grid">
                  <div className="mini-stat-card bg-slate-50/90 border border-slate-200">
                    <div style={{ color: "var(--primary)", fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.3rem" }}>
                      AI Workflows
                    </div>
                    <div className="mini-stat-label">Custom AI agents, LLM integrations & task automation.</div>
                  </div>
                  <div className="mini-stat-card bg-slate-50/90 border border-slate-200">
                    <div style={{ color: "var(--teal)", fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.3rem" }}>
                      Enterprise Ready
                    </div>
                    <div className="mini-stat-label">Secure, compliant AI integrations tailored for business scale.</div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* I Like PDFs - New Product */}
        <section id="ilikepdfs" className="ilp-section">
          <div className="ilp-card fade-up">
            <div className="ilp-grid">
              <div className="ilp-info">
                <div className="ilp-brand">
                  <img src="/ilikepdfs-logo.svg" alt="I Like PDFs logo" width={56} height={56} />
                  <div>
                    <div className="ilp-brand-name">I Like PDFs</div>
                    <div className="ilp-brand-url">www.ilikepdfs.com</div>
                  </div>
                  <span className="ilp-live">
                    <span className="ilp-live-dot"></span> New &bull; Live now
                  </span>
                </div>

                <h2 className="ilp-title">
                  All the PDF tools you need, <span>100% free</span>
                </h2>
                <p className="ilp-desc">
                  Our new product. Merge, split, compress, convert, sign and edit PDFs in a few clicks, in Hindi or English. No sign-up and no watermark.
                </p>

                <div className="ilp-perks">
                  <span><i className="fas fa-circle-check"></i> 100% free</span>
                  <span><i className="fas fa-user-slash"></i> No sign-up</span>
                  <span><i className="fas fa-droplet-slash"></i> No watermark</span>
                  <span><i className="fas fa-language"></i> Hindi &amp; English</span>
                </div>

                <div className="ilp-actions">
                  <a
                    className="btn ilp-btn"
                    href="https://www.ilikepdfs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-file-pdf"></i> Open I Like PDFs
                    <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.8rem" }}></i>
                  </a>
                </div>
              </div>

              <div className="ilp-tools" aria-label="Popular tools on I Like PDFs">
                {[
                  { icon: "fa-object-group", name: "Merge PDF" },
                  { icon: "fa-compress", name: "Compress PDF" },
                  { icon: "fa-file-word", name: "PDF to Word" },
                  { icon: "fa-file-image", name: "JPG to PDF" },
                  { icon: "fa-signature", name: "Sign PDF" },
                  { icon: "fa-unlock", name: "Unlock PDF" },
                  { icon: "fa-pen-to-square", name: "Edit PDF" },
                  { icon: "fa-wand-magic-sparkles", name: "Chat with PDF (AI)" },
                ].map((tool) => (
                  <a
                    key={tool.name}
                    className="ilp-tool"
                    href="https://www.ilikepdfs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={`fas ${tool.icon}`}></i>
                    <span>{tool.name}</span>
                  </a>
                ))}
                <div className="ilp-tool-note">
                  <i className="fas fa-id-card"></i>
                  <span>
                    Also: OCR, PDF to Excel/PPT, watermark, redact, AI summary, image tools, plus presets for Indian government forms (exact file sizes, Aadhaar and e-PAN unlock).
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Generation & Qualification Form Section */}
        <ProjectInquiryForm />

        {/* About Section */}
        <section id="about" className="section-block glass-section-light">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag bg-white/90 shadow-sm border border-blue-200">
                <i className="fas fa-building-user"></i> ABOUT IGNITO
              </div>
              <h2 className="section-title">
                Built for <span className="marker-yellow">Enterprise Excellence</span>
              </h2>
              <p className="section-subtitle">
                A registered <span className="doodle-circle">MSME</span> from Ratlam, Madhya Pradesh, Ignito Corporation delivers digital excellence for businesses that need polished products with enterprise appeal.
                <br />
                <span className="doodle-note" style={{ marginTop: "0.5rem" }}>
                  <i className="fas fa-award"></i> 100% Client Satisfaction &bull; Built with care
                </span>
              </p>
            </div>

            <div className="cards-grid-3">
              <article className="enterprise-card glass-card fade-up delay-1">
                <div className="icon-box icon-blue">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3 className="card-title">Trusted Digital Delivery</h3>
                <p className="card-text">
                  We combine reliability, UX clarity, and powerful workflows to create software solutions that feel as good as they perform.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-2">
                <div className="icon-box icon-purple">
                  <i className="fas fa-layer-group"></i>
                </div>
                <h3 className="card-title">End-to-End Services</h3>
                <p className="card-text">
                  Web, mobile, cloud, analytics, deployment, and ongoing support — all engineered to work together seamlessly for business growth.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-3">
                <div className="icon-box icon-teal">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3 className="card-title">Business-First Thinking</h3>
                <p className="card-text">
                  Every feature is validated for operational efficiency, user clarity, and measurable business performance metrics.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-block glass-section-alt">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag bg-white/90 shadow-sm border border-blue-200">
                <i className="fas fa-sliders"></i> OUR CAPABILITIES
              </div>
              <h2 className="section-title">
                Everything to <span className="marker-teal">scale your business</span>{" "}
                <span className="wavy-underline">fast</span>
              </h2>
              <p className="section-subtitle">
                We deliver professional software products with modern aesthetics, streamlined processes, and enterprise-ready execution.
                <br />
                <span className="doodle-note" style={{ marginTop: "0.4rem" }}>
                  <i className="fas fa-sliders"></i> Custom-tailored for your industry
                </span>
              </p>
            </div>

            <div className="cards-grid-3">
              <article className="enterprise-card glass-card fade-up delay-1">
                <div className="icon-box icon-blue">
                  <i className="fas fa-laptop-code"></i>
                </div>
                <h3 className="card-title">Corporate Websites</h3>
                <p className="card-text">
                  Responsive websites built for brand authority, conversions, and speed, with strong accessibility standards and SEO optimization.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-2">
                <div className="icon-box icon-purple">
                  <i className="fas fa-mobile-screen-button"></i>
                </div>
                <h3 className="card-title">Mobile & Web Apps</h3>
                <p className="card-text">
                  Scalable mobile applications with clean user interfaces, intuitive workflows, and robust backend integrations.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-3">
                <div className="icon-box icon-cyan">
                  <i className="fas fa-server"></i>
                </div>
                <h3 className="card-title">API & Backend Systems</h3>
                <p className="card-text">
                  Secure data systems, cloud-connected microservices, and custom API integrations designed for enterprise scale.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-1">
                <div className="icon-box icon-amber">
                  <i className="fas fa-robot"></i>
                </div>
                <h3 className="card-title">AI & Business Automation</h3>
                <p className="card-text">
                  Autonomous AI agents, intelligent workflow pipelines, custom LLMs, and real-time operational automation to eliminate manual tasks and scale business output.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-2">
                <div className="icon-box icon-teal">
                  <i className="fas fa-cubes-stacked"></i>
                </div>
                <h3 className="card-title">Cloud & Deployment</h3>
                <p className="card-text">
                  Managed cloud deployments, containerized infrastructure, and CI/CD pipelines tailored for maximum uptime.
                </p>
              </article>

              <article className="enterprise-card glass-card fade-up delay-3">
                <div className="icon-box icon-rose">
                  <i className="fas fa-headset"></i>
                </div>
                <h3 className="card-title">Support & Maintenance</h3>
                <p className="card-text">
                  Continuous monitoring, security updates, feature enhancements, and dedicated technical support for your ecosystem.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Flagship Product Showcase */}
        <section id="project" className="section-block glass-section-light">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag bg-white/90 shadow-sm border border-blue-200">
                <i className="fas fa-fire-flame-curved"></i> FLAGSHIP PRODUCT
              </div>
              <h2 className="section-title">
                Smart LPG Distribution <span className="marker-pink">in action</span>
              </h2>
              <p className="section-subtitle">
                A comprehensive software suite built to streamline gas distribution, real-time delivery tracking, inventory management, and logistics operations.
              </p>
            </div>

            <div className="showcase-wrapper glass-card fade-up delay-1">
              <div className="showcase-grid">
                <div className="showcase-info">
                  <h3>Modern Logistics Software for LPG Distributors</h3>
                  <p>
                    The Smart LPG Distribution App empowers distributors, managers, and field delivery agents with digital order workflows, automated dispatching, and role-based operational controls.
                  </p>

                  <div className="pill-features">
                    <div className="pill-badge bg-white/90 border border-slate-200">
                      <i className="fas fa-circle-check"></i> Live Delivery Tracking
                    </div>
                    <div className="pill-badge bg-white/90 border border-slate-200">
                      <i className="fas fa-circle-check"></i> Stock Analytics
                    </div>
                    <div className="pill-badge bg-white/90 border border-slate-200">
                      <i className="fas fa-circle-check"></i> Role-Based Access
                    </div>
                    <div className="pill-badge bg-white/90 border border-slate-200">
                      <i className="fas fa-circle-check"></i> Digital Invoicing
                    </div>
                    <div className="pill-badge bg-white/90 border border-slate-200">
                      <i className="fas fa-circle-check"></i> Secure Data Vault
                    </div>
                  </div>

                  <div style={{ marginTop: "1.5rem" }}>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.ignito.smartDistributorApp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary inline-flex items-center justify-center gap-2 text-xs sm:text-sm py-2.5 sm:py-3 px-5 w-full sm:w-auto shadow-md"
                    >
                      <i className="fab fa-google-play"></i> View Smart LPG App on Google Play
                    </a>
                  </div>
                </div>

                <div className="highlight-stack">
                  <div className="highlight-item bg-white/80 border border-slate-200">
                    <h5>
                      <i className="fas fa-bolt"></i> Rapid Engineering
                    </h5>
                    <p>
                      Engineered in just 30 days by an 8-member distributed team, demonstrating rapid delivery capabilities.
                    </p>
                  </div>

                  <div className="highlight-item bg-white/80 border border-slate-200">
                    <h5>
                      <i className="fas fa-chart-line"></i> Direct ROI
                    </h5>
                    <p>
                      Reduces manual entry errors by up to 90% and accelerates order-to-delivery reporting for distributors.
                    </p>
                  </div>

                  <div className="highlight-item bg-white/80 border border-slate-200">
                    <h5>
                      <i className="fas fa-handshake"></i> Trusted Partner Deployment
                    </h5>
                    <p>
                      Actively deployed across major LPG supply chains and regional logistics networks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tachyon Trading Terminal (Bloom Street) - Coming Soon */}
        <section id="tachyon" className="section-block glass-section-alt">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag tachyon-section-tag shadow-sm border">
                <i className="fas fa-sun"></i> COMING SOON &bull; BLOOM STREET
              </div>
              <h2 className="section-title">
                Tachyon, our in-house <span className="marker-bloom">trading terminal</span>
              </h2>
              <p className="section-subtitle">
                We build algorithmic trading bots tailored to each client&apos;s own strategy and rules. Tachyon, the terminal behind that work, is launching soon as a subscription-based web terminal and mobile app.
              </p>
            </div>

            <div className="tachyon-card fade-up delay-1">
              <div className="tachyon-grid">
                <div className="tachyon-info">
                  <div className="tachyon-brand">
                    <img src="/bloomstreet-logo.png" alt="" width={64} height={64} loading="lazy" aria-hidden="true" />
                    <div>
                      <div className="tachyon-brand-name">Bloom Street</div>
                      <div className="tachyon-brand-tagline">Terminal for Trading</div>
                    </div>
                  </div>

                  <h3>
                    Tachyon Terminal{" "}
                    <span className="tachyon-soon">
                      <span className="tachyon-soon-dot"></span> Launching Soon
                    </span>
                  </h3>
                  <p>
                    Tachyon is the in-house trading terminal built and owned by <strong>Bloom Street</strong>, a subsidiary of <strong>Ignito Corporation</strong>. It powers the custom algo trading bots we develop for clients, and will soon be open to everyone on a subscription plan.
                  </p>

                  <div className="tachyon-features">
                    <span><i className="fas fa-diagram-project"></i> Strategy automation</span>
                    <span><i className="fas fa-flask"></i> Backtesting &amp; paper trading</span>
                    <span><i className="fas fa-shield-halved"></i> Built-in risk controls</span>
                    <span><i className="fas fa-power-off"></i> One-tap kill switch</span>
                    <span><i className="fas fa-display"></i> Live dashboard</span>
                    <span><i className="fas fa-building-columns"></i> NSE &amp; BSE markets</span>
                  </div>

                  <div className="tachyon-actions">
                    <a
                      className="btn tachyon-btn-sun"
                      href="https://wa.me/916232480899?text=Hello%20Ignito%20Corporation,%20I%20would%20like%20early%20access%20to%20the%20Tachyon%20trading%20terminal."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleTrackConversion()}
                    >
                      <i className="fas fa-bell"></i> Get Early Access
                    </a>
                    <a className="btn tachyon-btn-outline" href="#inquiry">
                      <i className="fas fa-robot"></i> Build My Trading Bot
                    </a>
                  </div>
                </div>

                <div className="tachyon-side">
                  <div className="tachyon-logo-wrap">
                    <img src="/bloomstreet-logo.png" alt="Bloom Street - Terminal for Trading" width={240} height={240} loading="lazy" />
                    <div className="tachyon-logo-caption">A subsidiary of Ignito Corporation</div>
                  </div>
                  <div className="tachyon-launch-list">
                    <div className="tachyon-launch-item">
                      <div className="tachyon-launch-icon"><i className="fas fa-globe"></i></div>
                      <div>
                        <div className="tachyon-launch-title">Web Terminal</div>
                        <div className="tachyon-launch-desc">Full terminal in your browser, on subscription</div>
                      </div>
                      <span className="tachyon-status">Coming soon</span>
                    </div>
                    <div className="tachyon-launch-item">
                      <div className="tachyon-launch-icon"><i className="fas fa-mobile-screen-button"></i></div>
                      <div>
                        <div className="tachyon-launch-title">Mobile App</div>
                        <div className="tachyon-launch-desc">Monitor and control your bots on the go</div>
                      </div>
                      <span className="tachyon-status">Coming soon</span>
                    </div>
                    <div className="tachyon-launch-item">
                      <div className="tachyon-launch-icon"><i className="fas fa-robot"></i></div>
                      <div>
                        <div className="tachyon-launch-title">Custom Algo Trading Bots</div>
                        <div className="tachyon-launch-desc">Built to your strategy and requirements</div>
                      </div>
                      <span className="tachyon-status tachyon-status-live">Available now</span>
                    </div>
                  </div>

                  <div className="tachyon-terminal" aria-hidden="true">
                    <div className="tachyon-terminal-bar">
                      <span></span><span></span><span></span>
                      <em>bloom street ~ tachyon</em>
                    </div>
                    <pre>{`$ tachyon status
› web terminal ..... launching soon
› mobile app ....... in development
› custom bots ...... available now
› risk controls .... on by default`}</pre>
                  </div>
                </div>
              </div>

              <div className="tachyon-disclaimer" role="note">
                <i className="fas fa-circle-info"></i>
                <p>
                  <strong>Disclaimer:</strong> Ignito Corporation and Bloom Street are technology companies, not financial advisors. We are not registered with SEBI as investment advisers or research analysts, and we do not provide investment advice, stock tips, recommendations or portfolio management. We only design and build algorithmic trading software based on each client&apos;s own strategy and requirements. Trading in securities and derivatives involves substantial risk of loss; backtests and past performance do not guarantee future results. All trading decisions and their outcomes remain solely the client&apos;s responsibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clients & Client Stores Section */}
        <section id="clients" className="section-block glass-section-alt">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag bg-white/90 shadow-sm border border-blue-200">
                <i className="fas fa-store"></i> CLIENT STORIES & STORES
              </div>
              <h2 className="section-title">
                Loved by <span className="doodle-underline-orange">real business leaders & client stores</span>
              </h2>
              <p className="section-subtitle">
                Here is what our enterprise partners, client stores, and businesses say about working with Ignito Corporation.
                <br />
                <span className="doodle-note" style={{ marginTop: "0.4rem" }}>
                  <span className="rating-stars" aria-label="5 out of 5 stars">
                    <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                  </span>{" "}
                  5.0 rating from client stores & enterprise partners
                </span>
              </p>
            </div>

            <div className="client-track-container fade-up delay-1" id="client-container" ref={clientTrackRef}>
              <div className="client-track" id="clients-track">
                <a
                  href="https://play.google.com/store/apps/details?id=com.ignito.filedockuser"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fab fa-google-play"></i> Google Play
                      </span>
                    </div>
                    <p className="client-quote">"Best and fast service for application development."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/filedoc.jpeg" alt="FileDoc Client Store" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        FILEDOC <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Application Development</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.fixkar.android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fab fa-google-play"></i> Google Play
                      </span>
                    </div>
                    <p className="client-quote">"Exceptional work delivered application on time."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/fixkar.jpeg" alt="Fixkar Client Store" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        FIXKAR <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Service & Retail Client</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.uawauto.uaw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fab fa-google-play"></i> Google Play
                      </span>
                    </div>
                    <p className="client-quote">"Fully automated our business with application, thanks to all Ignito team!"</p>
                  </div>
                  <div className="client-profile">
                    <img src="/uaw auto.jpeg" alt="UAW Auto Client Store" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        UAW AUTO <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Automotive & Enterprise Client</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.bainadabroothers.user"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fab fa-google-play"></i> Google Play
                      </span>
                    </div>
                    <p className="client-quote">"The e-commerce app built by Ignito transformed our shopping experience—super smooth checkout, fast catalog browsing, and reliable performance."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/bainada.jpeg" alt="Bainada Brothers Client Store" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        BAINADA BROTHERS <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>E-Commerce & Retail App</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.vetalproductionhouse.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fas fa-globe"></i> Live Website
                      </span>
                    </div>
                    <p className="client-quote">"Ignito crafted a stunning, cinematic digital web platform for our production house. The performance, visual depth, and client showcase experience are extraordinary!"</p>
                  </div>
                  <div className="client-profile">
                    <img src="/vetal.jpg" alt="Vetal Production House" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        VETAL PRODUCTION HOUSE <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Film & Media Production</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.hungrykya.shop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fas fa-globe"></i> Live Website
                      </span>
                    </div>
                    <p className="client-quote">"Ignito built our food ordering website exactly how we imagined it. Customers can browse the menu and order fresh food in just a few taps. Quick, reliable and very easy to manage!"</p>
                  </div>
                  <div className="client-profile">
                    <img src="/hungrykya.png" alt="HungryKya" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        HUNGRYKYA <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Food Ordering Platform</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://kopalvani-cwo.web.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fas fa-globe"></i> Live Website
                      </span>
                    </div>
                    <p className="client-quote">"Ignito gave our organisation a clean, welcoming website to share our work with hearing and speech impaired children and help supporters connect with us easily."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/kopalvani.png" alt="Kopal Vani Child Welfare Organisation" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        KOPAL VANI <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>NGO &bull; Child Welfare Organisation</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.televisia.co.in/lander"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fas fa-globe"></i> Live Website
                      </span>
                    </div>
                    <p className="client-quote">"Ignito built a bold, modern website that brings our news agency, production house and digital services together under one brand. Smooth delivery from start to finish."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/televisia.png" alt="Televisia Media Services" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        TELEVISIA MEDIA <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>News, Production & Digital Media</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://www.ultraivioilette.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fas fa-globe"></i> Live Website
                      </span>
                    </div>
                    <p className="client-quote">"Our customers can now explore every electric model, compare variants and prices, and book online. Ignito delivered a fast, premium showroom website."</p>
                  </div>
                  <div className="client-profile">
                    <div
                      className="client-avatar"
                      aria-hidden="true"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: "linear-gradient(135deg, #5B2EFF, #B14BFF)",
                        color: "#ffffff",
                        fontSize: "1.25rem",
                      }}
                    >
                      <i className="fas fa-bolt"></i>
                    </div>
                    <div>
                      <div className="client-name">
                        ULTRAVIOLETTE DEALER <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Authorised EV Showroom</div>
                    </div>
                  </div>
                </a>

                <article className="client-card glass-card">
                  <div>
                    <i className="fas fa-quote-left client-quote-icon"></i>
                    <p className="client-quote">"User-friendly system and exceptionally fast execution. Highly satisfied with the results."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/matru.jpeg" alt="Matruchaya Corporation" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">MATRUCHAYA CORPORATION</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>LPG Distributor</div>
                    </div>
                  </div>
                </article>

                <article className="client-card glass-card">
                  <div>
                    <i className="fas fa-quote-left client-quote-icon"></i>
                    <p className="client-quote">"Streamlined distribution and significantly better reporting transparency across our operational teams."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/salasar.jpeg" alt="Salasar Logistics" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">SALASAR LOGISTICS</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Logistics & Supply</div>
                    </div>
                  </div>
                </article>

                <a
                  href="https://play.google.com/store/apps/details?id=com.ignito.smartDistributorApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-card glass-card"
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                      <i className="fas fa-quote-left client-quote-icon" style={{ marginBottom: 0 }}></i>
                      <span className="store-badge">
                        <i className="fab fa-google-play"></i> Google Play
                      </span>
                    </div>
                    <p className="client-quote">"Delivery tracking became reliable overnight, and operational reports are available instantly."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/lpg.jpeg" alt="Smart LPG Distribution App" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">
                        SMART LPG DISTRIBUTION <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", marginLeft: "0.3rem" }}></i>
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>HPCL | BPCL | GOGAS Network</div>
                    </div>
                  </div>
                </a>

                <article className="client-card glass-card">
                  <div>
                    <i className="fas fa-quote-left client-quote-icon"></i>
                    <p className="client-quote">"Ignito helped us go digital in less than a month with a clean, stable, and intuitive mobile application."</p>
                  </div>
                  <div className="client-profile">
                    <img src="/mahaveer.jpeg" alt="Mahaveer Oils" className="client-avatar" loading="lazy" decoding="async" />
                    <div>
                      <div className="client-name">MAHAVEER OILS</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>Industrial Client</div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-block glass-section-light">
          <div className="section-container">
            <div className="section-header fade-up">
              <div className="section-tag bg-white/90 shadow-sm border border-blue-200">
                <i className="fas fa-paper-plane"></i> GET IN TOUCH
              </div>
              <h2 className="section-title">
                Let's <span className="marker-cyan">build something great</span> together
              </h2>
              <p className="section-subtitle">
                Connect with our team to discuss software development, enterprise integration, or digital product strategy.
                <br />
                <span className="doodle-note" style={{ marginTop: "0.4rem" }}>
                  <i className="fas fa-clock"></i> Direct support &bull; Response within 24 hours
                </span>
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card glass-card fade-up delay-1">
                <h3>Ignito Corporation HQ</h3>
                <div style={{ marginBottom: "1.2rem" }}>
                  <div style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-subtle)", fontWeight: 700, marginBottom: "0.4rem" }}>
                    Office Location
                  </div>
                  <a
                    href="https://maps.app.goo.gl/NfseV8JJjN7QofnH6?g_st=ac"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--text-main)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontWeight: 600,
                      lineHeight: 1.5,
                      marginBottom: "0.6rem",
                    }}
                  >
                    <i className="fas fa-location-dot" style={{ color: "#ef4444", fontSize: "1.1rem", flexShrink: 0, marginTop: "4px" }}></i>
                    <span>Katju Nagar, Mahesh Nagar, Laxman Pura, Ratlam, Madhya Pradesh 457001, India</span>
                    <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.75rem", color: "var(--primary)", flexShrink: 0, marginTop: "6px" }}></i>
                  </a>
                  <div>
                    <a
                      href="https://maps.app.goo.gl/NfseV8JJjN7QofnH6?g_st=ac"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary inline-flex items-center gap-2 text-xs py-2 px-3.5 shadow-sm"
                    >
                      <i className="fas fa-map-location-dot"></i> View on Google Maps
                    </a>
                  </div>
                </div>

                <p style={{ marginTop: "1rem", lineHeight: 1.7 }}>
                  <strong>Official Email:</strong>{" "}
                  <a
                    href="mailto:support@ignitocorporation.live"
                    onClick={() => handleTrackConversion()}
                    style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600, wordBreak: "break-all" }}
                  >
                    support@ignitocorporation.live
                  </a>
                  <br />
                  <strong>Call Support:</strong>{" "}
                  <a
                    href="tel:+916232480899"
                    onClick={() => handleTrackConversion()}
                    style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}
                  >
                    +91 6232480899
                  </a>
                </p>

                <div style={{ marginBottom: "1.8rem", borderTop: "1px solid var(--border-light)", paddingTop: "1.4rem" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      marginBottom: "0.8rem",
                      color: "var(--text-main)",
                    }}
                  >
                    Direct Channels
                  </div>
                  <div className="social-strip">
                    <a
                      className="social-btn bg-white/90"
                      href="https://maps.app.goo.gl/NfseV8JJjN7QofnH6?g_st=ac"
                      aria-label="Google Maps Office Location"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Maps Office Location"
                    >
                      <i className="fas fa-map-location-dot" style={{ color: "#ef4444" }}></i>
                    </a>
                    <a
                      className="social-btn bg-white/90"
                      href="https://wa.me/916232480899?text=Hello%20Ignito%20Corporation,%20I%20would%20like%20to%20inquire%20about%20your%20services."
                      aria-label="WhatsApp"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleTrackConversion()}
                    >
                      <i className="fab fa-whatsapp"></i>
                    </a>
                    <a
                      className="social-btn bg-white/90"
                      href="tel:+916232480899"
                      aria-label="Call Directly"
                      onClick={() => handleTrackConversion()}
                    >
                      <i className="fas fa-phone-alt"></i>
                    </a>
                    <a className="social-btn bg-white/90" href="mailto:support@ignitocorporation.live" aria-label="Email" onClick={() => handleTrackConversion()}>
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a
                      className="social-btn bg-white/90"
                      href="https://x.com/Ignito485001"
                      aria-label="X Twitter"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-x-twitter"></i>
                    </a>
                    <a
                      className="social-btn bg-white/90"
                      href="https://www.linkedin.com/company/ignito-corporation/about/"
                      aria-label="LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                  </div>
                </div>
              </div>

              <div className="map-card glass-card fade-up delay-2" style={{ position: "relative" }}>
                <iframe
                  loading="lazy"
                  title="Ignito Location Map - Ratlam, Madhya Pradesh"
                  src="https://maps.google.com/maps?q=Katju+Nagar,+Mahesh+Nagar,+Laxman+Pura,+Ratlam,+Madhya+Pradesh+457001&t=&z=16&ie=UTF8&iwloc=&output=embed"
                />
                <a
                  href="https://maps.app.goo.gl/NfseV8JJjN7QofnH6?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    color: "#0f172a",
                    padding: "6px 12px",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.18)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    border: "1px solid rgba(226, 232, 240, 0.9)",
                    zIndex: 10,
                  }}
                >
                  <i className="fas fa-location-dot" style={{ color: "#ef4444" }}></i>
                  <span>Open in Maps</span>
                  <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "0.68rem", opacity: 0.7 }}></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Frosted Blur Glass */}
      <footer className="site-footer glass-section-alt relative z-10 pb-28 sm:pb-12">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#about" className="brand">
                <img src="/ignito-logo.png" alt="Ignito Corporation Logo" width={44} height={44} loading="lazy" />
                <span className="brand-text">
                  Ignito <span>Corporation</span>
                </span>
              </a>
              <p>
                AI automation, custom software, mobile apps and websites for businesses that want to work faster and grow. A registered MSME from Ratlam, Madhya Pradesh.
              </p>
              <div className="footer-social">
                <a href="https://www.linkedin.com/company/ignito-corporation/about/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="https://x.com/Ignito485001" target="_blank" rel="noopener noreferrer" aria-label="X Twitter">
                  <i className="fab fa-x-twitter"></i>
                </a>
                <a
                  href="https://wa.me/916232480899?text=Hello%20Ignito%20Corporation,%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  onClick={() => handleTrackConversion()}
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="https://www.ilikepdfs.com" target="_blank" rel="noopener noreferrer">I Like PDFs (New)</a>
              <a href="#project">Flagship Product</a>
              <a href="#tachyon">Tachyon (Coming Soon)</a>
              <a href="#clients">Clients</a>
              <a href="/PORTFOLIOO.pdf" download>Portfolio</a>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <a href="#services">AI & Business Automation</a>
              <a href="#services">Mobile & Web Apps</a>
              <a href="#services">Corporate Websites</a>
              <a href="#tachyon">Algo Trading Bots</a>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <a href="tel:+916232480899" onClick={() => handleTrackConversion()}>
                <i className="fas fa-phone"></i> +91 6232480899
              </a>
              <a href="mailto:support@ignitocorporation.live" onClick={() => handleTrackConversion()}>
                <i className="fas fa-envelope"></i> support@ignitocorporation.live
              </a>
              <span>
                <i className="fas fa-location-dot"></i> Ratlam, Madhya Pradesh, India
              </span>
              <a href="#inquiry" className="footer-cta">
                Start a Project <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              © 2025-2026 <strong>Ignito Corporation</strong>. All rights reserved. &bull;{" "}
              <Link href="/privacy" style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}>
                Privacy Policy & Terms
              </Link>
              {" "}&bull;{" "}
              <a
                href="https://maps.app.goo.gl/NfseV8JJjN7QofnH6?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}
              >
                <i className="fas fa-location-dot" style={{ color: "#ef4444", marginRight: "3px" }}></i> Office Location
              </a>
            </div>
            <div>
              Official Enquiries:{" "}
              <a href="mailto:support@ignitocorporation.live">support@ignitocorporation.live</a>
            </div>
          </div>
          <p className="footer-disclaimer">
            Ignito Corporation and its subsidiary Bloom Street are technology companies, not financial advisors or SEBI-registered investment advisers. We build trading software to each client&apos;s own requirements and do not give investment advice. Trading involves risk of loss.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <a
        href="https://wa.me/916232480899?text=Hello%20Ignito%20Corporation,%20I%20would%20like%20to%20inquire%20about%20your%20services."
        className="whatsapp-float-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        id="whatsapp-chat-button"
        onClick={() =>
          handleTrackConversion()
        }
      >
        <span className="whatsapp-pulse" aria-hidden="true"></span>
        <span className="wa-icon">
          <i className="fab fa-whatsapp"></i>
        </span>
        <span className="wa-text">Chat with us</span>
      </a>
    </>
  );
}
