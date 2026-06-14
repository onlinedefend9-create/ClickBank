/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

const AFF = 'https://e0cc13s6f6fxcz17qydlzhpd5k.hop.clickbank.net';

export default function App() {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [zip, setZip] = useState('');
  const [email, setEmail] = useState('');
  const [tyProgress, setTyProgress] = useState(0);

  useEffect(() => {
    let exitShown = false;
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10 && !exitShown) {
        exitShown = true;
        setShowExitPopup(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  useEffect(() => {
    if (showThankYou) {
      let w = 0;
      const iv = setInterval(() => {
        w += 2;
        setTyProgress(w);
        if (w >= 100) {
          clearInterval(iv);
          window.location.href = AFF;
        }
      }, 55);
      return () => clearInterval(iv);
    }
  }, [showThankYou]);

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zip.trim() || !email.trim()) {
      alert('Please enter your zip code and email to continue.');
      return;
    }
    setShowThankYou(true);
    setTimeout(() => {
      window.location.href = AFF;
    }, 3500);
  };

  const handleGlobalClick = (e: React.MouseEvent) => {
    const el = (e.target as HTMLElement).closest('a, button');
    if (!el) return;
    const href = el.getAttribute('href') || '';
    if (
      el.id === 'formBtn' ||
      href.startsWith('mailto:') ||
      href.includes('terms-conditions') ||
      href.includes('privacy-policy') ||
      href.includes('clkbank.com')
    ) {
      return;
    }
    e.preventDefault();
    window.location.href = AFF;
  };

  if (showThankYou) {
    const statusText = tyProgress < 40 
      ? 'Checking availability near you…' 
      : tyProgress < 80 
        ? 'Matching routes in your area…' 
        : 'Your kit is ready — opening now!';

    return (
      <div className="bg-[#FAF6F0] min-h-screen flex items-center justify-center p-4 font-serif">
        <div className="flex flex-col items-center justify-center p-12 bg-white border border-stone-200 rounded-2xl max-w-[520px] w-full text-center relative shadow-2xl mx-auto shadow-stone-200">
          <div className="w-16 h-16 rounded-full border-2 border-[#0A0A0A] bg-rose-600 flex items-center justify-center text-2xl text-stone-800 mb-6">✓</div>
          <h1 className="text-4xl font-semibold tracking-normal text-stone-900 mb-4 text-stone-800">You're All Set! 🎉</h1>
          <p className="text-sm font-normal text-stone-800/50 leading-relaxed mb-10">
            Great news — medical courier opportunities are available in your area.<br />
            We're preparing your <strong className="text-stone-800">free starter kit</strong> now.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10 w-full">
            <div className="bg-stone-50 border border-stone-200 rounded-lg p-5 flex-1 min-w-[120px]">
              <span className="block text-3xl mb-3 grayscale">📦</span>
              <span className="text-xs tracking-widest uppercase text-stone-800/60 font-bold">Kit Ready</span>
            </div>
            <div className="bg-stone-50 border border-stone-200 rounded-lg p-5 flex-1 min-w-[120px]">
              <span className="block text-3xl mb-3 grayscale">🗺️</span>
              <span className="text-xs tracking-widest uppercase text-stone-800/60 font-bold">Routes Found</span>
            </div>
            <div className="bg-stone-50 border border-stone-200 rounded-lg p-5 flex-1 min-w-[120px]">
               <span className="block text-3xl mb-3">💰</span>
               <span className="text-xs tracking-widest uppercase text-rose-600 font-bold">Up to $5K/mo</span>
            </div>
          </div>
          <div className="w-full bg-stone-50 rounded-full h-1.5 mb-4 overflow-hidden">
            <div className="bg-rose-600 h-full transition-all duration-75" style={{ width: `${tyProgress}%` }}></div>
          </div>
          <span className="text-xs tracking-widest uppercase text-stone-800/40 block mb-10 font-bold">{statusText}</span>
          <a href={AFF} className="text-xs tracking-widest uppercase text-stone-800/30 underline hover:text-stone-800 transition-colors">Click here if not redirected automatically →</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] text-stone-800 flex flex-col font-serif overflow-x-hidden min-h-screen" onClick={handleGlobalClick}>
      {/* TOP BAR */}
      <div className="bg-white border-b border-stone-200 text-center px-4 py-3 text-xs tracking-widest uppercase text-stone-800 font-medium">
        🚨 <strong className="text-rose-600 font-bold">Limited Availability:</strong> Medical courier routes are filling up fast in your area. Claim your free info kit now.
      </div>

      {/* HERO */}
      <section className="relative flex flex-col items-center pt-24 pb-32 px-6 text-center border-b border-stone-200 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-300/30 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        
        <span className="px-4 py-1.5 bg-stone-50 border border-stone-200 rounded text-xs uppercase tracking-[0.2em] text-rose-500 mb-8 inline-block">
          🚗 #1 Side Hustle in America Right Now
        </span>
        
        <h1 className="text-[clamp(40px,8vw,90px)] leading-[0.9] font-semibold tracking-normal text-stone-900 max-w-4xl mx-auto mb-8">
          Get Paid to Drive.<br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1px #a8a29e' }}>Up to $5,000/Month</span><br />
          as a Medical Courier.
        </h1>
        
        <p className="text-lg md:text-xl max-w-2xl mx-auto font-normal text-stone-800/60 leading-relaxed mb-10">
          Use your own vehicle. Set your own hours. No degree, no boss, no experience needed.
        </p>
        
        <div className="flex items-center justify-center gap-3 mb-16 text-xs text-stone-500 tracking-widest uppercase font-medium">
          <span className="text-rose-600 tracking-[0.2em] text-lg">★★★★★</span>
          <span>4.3/5 based on 290 verified reviews</span>
        </div>

        {/* INLINE FORM */}
        <form onSubmit={handleForm} className="bg-white/80 backdrop-blur-md border border-stone-200 rounded-2xl p-8 md:p-10 max-w-[480px] w-full mx-auto relative z-10 shadow-2xl">
          <h2 className="text-2xl font-medium tracking-normal text-stone-800 mb-3 text-stone-800">Check Availability in Your Area</h2>
          <p className="text-xs tracking-widest uppercase text-stone-800/40 mb-8 font-medium">Enter your details below to receive your free medical courier starter kit</p>
          
          <div className="mb-5 text-left">
            <label htmlFor="zip" className="block text-xs tracking-widest uppercase text-stone-800/60 mb-2">Your Zip Code</label>
            <input 
              id="zip" 
              type="text" 
              placeholder="e.g. 90210" 
              value={zip}
              onChange={e => setZip(e.target.value)}
              className="w-full px-4 py-3.5 bg-[#FAF6F0] border border-stone-200 text-stone-800 rounded text-sm outline-none focus:border-rose-500 focus:bg-stone-50 transition-all" 
            />
          </div>
          
          <div className="mb-5 text-left">
            <label htmlFor="email" className="block text-xs tracking-widest uppercase text-stone-800/60 mb-2">Your Email Address</label>
            <input 
              id="email" 
              type="email" 
              placeholder="you@email.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 bg-[#FAF6F0] border border-stone-200 text-stone-800 rounded text-sm outline-none focus:border-rose-500 focus:bg-stone-50 transition-all" 
            />
          </div>
          
          <button id="formBtn" type="submit" className="w-full px-8 py-5 bg-stone-900 text-white font-bold tracking-widest uppercase text-sm hover:bg-rose-600 hover:text-stone-800 transition-all mt-4">
            Check My Eligibility — It's Free →
          </button>
          
          <p className="text-xs tracking-widest uppercase text-stone-800/40 mt-6 text-center leading-loose">
            🔒 100% Free <span className="mx-2 text-stone-800/20">|</span> No Spam <br className="sm:hidden" /> <span className="hidden sm:inline mx-2 text-stone-800/20">|</span> Unsubscribe Anytime
          </p>
        </form>
      </section>

      {/* PROOF STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-stone-200 bg-white">
        <div className="flex flex-col items-center justify-center p-8 border-r border-b md:border-b-0 border-stone-200">
          <div className="text-4xl md:text-5xl font-black tracking-tighter text-rose-600 mb-2">$5,000</div>
          <div className="text-xs tracking-widest uppercase text-stone-800/40 text-center">Avg. Monthly Earning Potential*</div>
        </div>
        <div className="flex flex-col items-center justify-center p-8 border-r-0 md:border-r border-b md:border-b-0 border-stone-200">
          <div className="text-4xl md:text-5xl font-black tracking-tighter text-stone-800 mb-2">290+</div>
          <div className="text-xs tracking-widest uppercase text-stone-800/40 text-center">Verified 5-Star Reviews</div>
        </div>
        <div className="flex flex-col items-center justify-center p-8 border-r border-stone-200">
          <div className="text-4xl md:text-5xl font-black tracking-tighter text-rose-600 mb-2">50,000+</div>
          <div className="text-xs tracking-widest uppercase text-stone-800/40 text-center">Routes Available Nationwide</div>
        </div>
        <div className="flex flex-col items-center justify-center p-8">
          <div className="text-4xl md:text-5xl font-black tracking-tighter text-stone-800 mb-2">$0</div>
          <div className="text-xs tracking-widest uppercase text-stone-800/40 text-center">Startup Cost to Get Started</div>
        </div>
      </div>

      {/* WHAT'S INSIDE */}
      <section className="py-24 px-6 border-b border-stone-200 relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-300/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        <div className="max-w-[1024px] w-full mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-8 md:w-16 bg-white/20"></div>
              <span className="px-3 py-1 bg-stone-50 border border-stone-200 rounded text-xs uppercase tracking-[0.2em] text-rose-500">What You Get</span>
              <div className="h-[1px] w-8 md:w-16 bg-white/20"></div>
            </div>
            
            <h2 className="text-[clamp(32px,5vw,56px)] leading-[0.9] font-semibold tracking-normal text-stone-900 mb-6">
              Your Complete <span className="text-transparent" style={{ WebkitTextStroke: '1px #a8a29e' }}>Medical Courier</span><br /> Starter Blueprint
            </h2>
            <p className="text-lg font-normal text-stone-800/60 max-w-2xl mx-auto">
              Everything you need to go from zero to your first paying route — step by step, no guesswork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📦', title: 'Types of Medical Deliveries', desc: 'Discover the most in-demand and highest-paying delivery types — biological specimens, prescription medications, medical supplies, and sensitive healthcare documents.' },
              { icon: '🗺️', title: 'Find Clients & Profitable Routes', desc: 'Connect with clinics, hospitals, labs, and pharmacies actively hiring independent couriers. Build recurring routes that generate consistent weekly income.' },
              { icon: '📋', title: 'Certifications & Compliance', desc: 'Know exactly which certifications give you a competitive edge — HIPAA compliance, bloodborne pathogen training, and chain-of-custody best practices explained simply.' },
              { icon: '🛡️', title: 'Insurance, Equipment & Paperwork', desc: 'Get the complete checklist: vehicle insurance, temperature-controlled carriers, tracking tools, and legally sound contracts — before your first delivery.' },
              { icon: '💰', title: 'Set Your Rates & Avoid Bad Deals', desc: 'Price your services to win — without underselling yourself. Spot red flags in contracts and protect your time, income, and business from day one.' },
              { icon: '⚡', title: 'Fast-Start Action Plan', desc: 'A done-for-you roadmap to land your first client in days, not months. Skip the costly beginner mistakes most independent couriers make.' },
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white border border-stone-200 rounded-2xl text-left hover:border-rose-500/50 hover:bg-rose-50 transition-all group cursor-pointer">
                <span className="text-4xl mb-6 block grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-stone-800">{item.title}</h3>
                <p className="text-sm font-normal text-stone-800/50 leading-relaxed group-hover:text-stone-800/70 transition-colors">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR & WHY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-stone-200">
        
        {/* WHO IT'S FOR */}
        <section className="py-24 px-8 md:px-16 bg-[#F2ECE4] border-b lg:border-b-0 lg:border-r border-stone-200">
          <p className="text-xs tracking-widest uppercase text-rose-600 mb-6 font-bold">Is This For You?</p>
          <h2 className="text-4xl md:text-5xl leading-[0.9] font-semibold tracking-normal text-stone-900 mb-12 text-stone-800">
            This Works For Anyone Who Wants <span className="text-transparent" style={{ WebkitTextStroke: '1px #a8a29e' }}>Real Flexible Income</span>
          </h2>
          <ul className="flex flex-col gap-6">
            {[
              "You have a reliable vehicle and some free time",
              "You're tired of low-paying gig apps like DoorDash or Uber",
              "You want to earn $1,000–$5,000/month on your own schedule",
              "You want a professional side hustle — not just a gig",
              "You have no experience but want clear step-by-step guidance",
              "You want to work with purpose — supporting healthcare delivery"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-6 h-6 shrink-0 rounded border border-stone-200 bg-stone-50 flex items-center justify-center text-rose-600 text-sm mt-0.5 font-bold">✓</div>
                <span className="text-stone-800/70 font-normal text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* WHY MEDICAL COURIER */}
        <section className="py-24 px-8 md:px-16 bg-white">
          <p className="text-xs tracking-widest uppercase text-rose-600 mb-6 font-bold">Why Medical Courier?</p>
          <h2 className="text-4xl md:text-5xl leading-[0.9] font-semibold tracking-normal text-stone-900 mb-6 text-stone-800">
            A <span className="text-rose-600">Billion-Dollar Industry</span> That Needs Drivers Every Day
          </h2>
          <p className="text-lg font-normal text-stone-800/50 mb-12">
            Unlike food delivery, medical courier work offers higher pay, repeat clients, and long-term stability.
          </p>
          <div className="flex flex-col gap-8">
            {[
              { icon: '🏥', title: 'Non-Stop Demand', desc: 'Hospitals, clinics, and labs need reliable drivers 365 days a year — demand never dries up.' },
              { icon: '💵', title: 'Higher Pay Than Gig Apps', desc: 'Medical courier routes pay significantly more per mile than typical food or package delivery.' },
              { icon: '🔄', title: 'Recurring Clients', desc: 'Once you land a medical client, they book you again and again — predictable, stable income.' },
              { icon: '🕐', title: 'Work on Your Schedule', desc: 'Choose your hours, your routes, your clients. Full control over your time and earnings.' }
            ].map((item, i) => (
              <div key={i} className="pl-6 border-l-2 border-rose-500/50 hover:border-rose-500 transition-colors">
                <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-stone-800">{item.icon} {item.title}</h4>
                <p className="text-sm font-normal text-stone-800/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 border-b border-stone-200 bg-[#FAF6F0] flex flex-col items-center text-center">
        <div className="max-w-[1024px] w-full mx-auto">
          <p className="text-xs tracking-widest uppercase text-rose-600 mb-6 font-bold">Real Results</p>
          <h2 className="text-[clamp(32px,5vw,48px)] leading-[0.9] font-semibold tracking-normal text-stone-900 mb-16 text-stone-800">
            What People <span className="text-transparent" style={{ WebkitTextStroke: '1px #a8a29e' }}>Are Saying</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl relative">
              <div className="text-rose-600 text-lg tracking-[0.2em] mb-6">★★★★★</div>
              <p className="font-normal text-stone-800/70 leading-relaxed mb-8 italic text-sm">"I started part-time while keeping my day job. Within 3 weeks I had two regular hospital routes and was making an extra $1,400 a month."</p>
              <div>
                <div className="text-xs tracking-widest uppercase text-stone-800 font-bold mb-1">Marcus T.</div>
                <div className="text-xs tracking-widest uppercase text-stone-800/40">Atlanta, GA</div>
              </div>
            </div>
            <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl relative md:-translate-y-4">
              <div className="text-rose-600 text-lg tracking-[0.2em] mb-6">★★★★★</div>
              <p className="font-normal text-stone-800/70 leading-relaxed mb-8 italic text-sm">"I didn't think it was possible without a medical background. The guide made it so clear — I had my first client in under 2 weeks."</p>
              <div>
                <div className="text-xs tracking-widest uppercase text-stone-800 font-bold mb-1">Jennifer R.</div>
                <div className="text-xs tracking-widest uppercase text-stone-800/40">Dallas, TX</div>
              </div>
            </div>
            <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl relative">
              <div className="text-stone-800/40 text-lg tracking-[0.2em] mb-6"><span className="text-rose-600">★★★★</span>★</div>
              <p className="font-normal text-stone-800/70 leading-relaxed mb-8 italic text-sm">"Best side hustle I've ever tried. The certification section alone saved me from making expensive mistakes. Totally worth it."</p>
              <div>
                <div className="text-xs tracking-widest uppercase text-stone-800 font-bold mb-1">Devon K.</div>
                <div className="text-xs tracking-widest uppercase text-stone-800/40">Chicago, IL</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-32 px-6 text-center relative overflow-hidden flex flex-col justify-center items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-rose-400/20 rounded-full blur-[140px] -z-10 pointer-events-none"></div>
        
        <h2 className="text-[clamp(40px,7vw,72px)] leading-[0.9] font-semibold tracking-normal text-stone-900 mb-6 text-stone-800 max-w-4xl">
          Ready to Start Earning?<br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1px #a8a29e' }}>Get Your Free Info Kit Now.</span>
        </h2>
        
        <p className="text-lg md:text-xl font-normal text-stone-800/70 mb-12 max-w-2xl">
          Takes 30 seconds. 100% free. No credit card required.
        </p>
        
        <a href={AFF} target="_blank" rel="noreferrer" className="inline-block px-10 md:px-14 py-6 md:py-8 bg-stone-900 text-white font-bold tracking-widest uppercase text-sm hover:bg-rose-600 hover:text-stone-800 transition-all rounded-full shadow-xl shadow-rose-900/10 hover:shadow-2xl hover:shadow-rose-900/20">
          Yes, Show Me How It Works →
        </a>
        
        <p className="mt-12 text-xs tracking-widest uppercase text-stone-800/40 font-medium">
          ⭐ 4.3/5 Stars <span className="mx-2">|</span> 290+ Reviews <span className="mx-2">|</span> Trusted by Thousands of Independent Couriers
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-[1024px] mx-auto px-6 py-16 text-center text-stone-500 text-xs tracking-widest uppercase font-medium leading-loose">
          <div className="flex flex-wrap justify-center gap-6 mb-10 text-stone-800/40 font-bold">
            <a href="https://cf.medicalcouriercash.com/terms-conditions-920b7" target="_blank" rel="noreferrer" className="hover:text-stone-800 transition-colors">Terms & Conditions</a>
            <a href="https://cf.medicalcouriercash.com/privacy-policy-80dc1" target="_blank" rel="noreferrer" className="hover:text-stone-800 transition-colors">Privacy Policy</a>
            <a href="mailto:info@medicalcouriercash.com" className="hover:text-stone-800 transition-colors">Contact Us</a>
          </div>
          
          <p className="mb-6">Copyright 2025 — All Rights Reserved — MedicalCourierCash.com</p>
          
          <p className="max-w-4xl mx-auto mb-6 opacity-60">ClickBank is the retailer of products on this site. CLICKBANK® is a registered trademark of Click Sales, Inc., a Delaware corporation located at 1444 S. Entertainment Ave., Suite 410 Boise, ID 83709, USA and used by permission. ClickBank's role as retailer does not constitute an endorsement, approval or review of these products or any claim, statement or opinion used in promotion of these products.</p>
          
          <p className="max-w-4xl mx-auto mb-6 opacity-60">For Product Support, please contact the seller at <a href="mailto:info@medicalcouriercash.com" className="text-rose-600/50 hover:text-rose-600">info@medicalcouriercash.com</a>. For Order Support, contact ClickBank at <a href="https://www.clkbank.com/" target="_blank" rel="noreferrer" className="text-rose-600/50 hover:text-rose-600">clkbank.com</a>.</p>
          
          <p className="max-w-4xl mx-auto opacity-60">*Income figures referenced from ZipRecruiter data on independent medical courier salaries. Testimonials reflect individual results and are not guarantees of earnings. Your results will vary based on effort, location, and market conditions.</p>
        </div>
      </footer>

      {/* EXIT POPUP */}
      {showExitPopup && (
        <div className="fixed inset-0 z-[9999] bg-[#FAF6F0]/90 backdrop-blur-sm flex items-center justify-center p-5 transition-opacity duration-300">
          <div className="bg-white border border-stone-200 rounded-2xl p-10 max-w-[480px] w-full text-center relative shadow-2xl">
            <button onClick={() => setShowExitPopup(false)} className="absolute top-5 right-5 text-stone-800/30 hover:text-stone-800 transition-colors text-xl">✕</button>
            <div className="text-5xl mb-6">🚗</div>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-normal text-stone-900 mb-4 text-stone-800">Wait! Don't Miss Out.</h2>
            <p className="text-sm font-normal text-stone-800/50 leading-relaxed mb-8">Thousands of people are already earning <strong className="text-stone-800">$1,000–$5,000/month</strong> as medical couriers.<br />Get your <strong className="text-stone-800">free starter kit</strong> before routes fill up in your area.</p>
            <a href={AFF} className="block w-full px-8 py-5 bg-stone-900 text-white font-bold tracking-widest uppercase text-sm hover:bg-rose-600 hover:text-stone-800 transition-all rounded shadow-lg mb-6">Yes, Show Me How It Works →</a>
            <div onClick={() => setShowExitPopup(false)} className="text-xs tracking-widest uppercase text-stone-800/30 underline cursor-pointer hover:text-stone-800 transition-colors font-bold">No thanks, I don't want extra income</div>
          </div>
        </div>
      )}
    </div>
  );
}
