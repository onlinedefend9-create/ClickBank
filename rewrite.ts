import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

const replacements: [RegExp, string][] = [
  // Typography
  [/\bfont-sans\b/g, 'font-serif'],
  [/\btext-white\b/g, 'text-stone-800'],
  [/\bfont-black tracking-tighter uppercase\b/g, 'font-semibold tracking-normal text-stone-900'],
  [/\bfont-bold tracking-tighter uppercase\b/g, 'font-medium tracking-normal text-stone-800'],
  [/\bfont-light\b/g, 'font-normal'],
  [/\buppercase tracking-widest\b/g, 'tracking-widest uppercase text-stone-500 font-medium'],
  [/text-\[10px\]/g, 'text-xs'],

  // Backgrounds & Borders
  [/\bbg-\[\#0A0A0A\]/g, 'bg-[#FAF6F0]'],
  [/\bbg-\[\#0C0C0C\]/g, 'bg-white'],
  [/\bbg-\[\#080808\]/g, 'bg-[#F2ECE4]'],
  [/\bborder-white\/10\b/g, 'border-stone-200'],
  [/\bbg-white\/5\b/g, 'bg-stone-50'],
  [/\bbg-white\/10\b/g, 'bg-stone-100'],
  [/\bbg-[#0C0C0C]\/80\b/g, 'bg-white/90'],

  // Accents (Blue -> Artistic Rose/Gold)
  [/\btext-blue-500\b/g, 'text-rose-600'],
  [/\btext-blue-400\b/g, 'text-rose-500'],
  [/\bbg-blue-500\b/g, 'bg-rose-600'],
  [/\bhover:text-blue-500\b/g, 'hover:text-rose-600'],
  [/\bhover:bg-blue-500\b/g, 'hover:bg-rose-600'],
  [/\bborder-blue-500\b/g, 'border-rose-500'],
  [/\bhover:border-blue-500\/50\b/g, 'hover:border-rose-400/50'],
  [/\bhover:border-blue-500\b/g, 'hover:border-rose-500'],
  [/\bbg-blue-900\/10\b/g, 'bg-rose-50'],
  [/\btext-blue-500\/50\b/g, 'text-rose-600/50'],

  // Opacities & Text colors
  [/\btext-white\/60\b/g, 'text-stone-600'],
  [/\btext-white\/50\b/g, 'text-stone-500'],
  [/\btext-white\/40\b/g, 'text-stone-400'],
  [/\btext-white\/30\b/g, 'text-stone-300'],
  [/\btext-white\/70\b/g, 'text-stone-600'],

  // Special effects
  [/\bbg-blue-600\/20\b/g, 'bg-rose-300/30'],
  [/\bbg-blue-600\/10\b/g, 'bg-amber-300/20'],
  [/\bbg-blue-600\/30\b/g, 'bg-rose-400/20'],
  [/\bbg-white text-black\b/g, 'bg-stone-900 text-white'],
  [/\bshadow-\[0_0_40px_rgba\(255,255,255,0\.2\)\]/g, 'shadow-xl shadow-rose-900/10'],
  [/\bhover:shadow-\[0_0_40px_rgba\(45,139,255,0\.4\)\]/g, 'hover:shadow-2xl hover:shadow-rose-900/20'],
  [/\bshadow-black\b/g, 'shadow-stone-200'],
  [/\bWebkitTextStroke: '1px white'\b/g, "WebkitTextStroke: '1px #78716c'"],
  [/\bbg-[#0A0A0A]\/90\b/g, 'bg-[#FAF6F0]/90'],

  // Rounded corners artistic adjustments
  [/\brounded-xl\b/g, 'rounded-2xl'],
  [/\brounded-full border-2 border-\[\#0A0A0A\]\b/g, 'rounded-full border-4 border-white shadow-sm'],
  
  // Specific tweaks
  [/\<h1 className="text-\[clamp\\(40px,8vw,90px\\)\] leading-\[0.9\] font-black tracking-tighter uppercase max-w-4xl mx-auto mb-8"\>/, '<h1 className="text-[clamp(40px,8vw,90px)] leading-[1.1] font-serif font-bold max-w-4xl mx-auto mb-8 text-stone-900">'],
  [/\<h2 className="text-\[clamp\\(32px,5vw,56px\\)\] leading-\[0.9\] font-black tracking-tighter uppercase mb-6"\>/, '<h2 className="text-[clamp(32px,5vw,56px)] leading-[1.1] font-serif font-bold mb-6 text-stone-900">'],
  [/\<h2 className="text-4xl md:text-5xl leading-\[0.9\] font-black tracking-tighter uppercase mb-12 text-white"\>/, '<h2 className="text-4xl md:text-5xl leading-[1.1] font-serif font-bold mb-12 text-stone-800">'],
  [/\<h2 className="text-4xl md:text-5xl leading-\[0.9\] font-black tracking-tighter uppercase mb-6 text-white"\>/, '<h2 className="text-4xl md:text-5xl leading-[1.1] font-serif font-bold mb-6 text-stone-800">'],
  [/\<h2 className="text-\[clamp\\(32px,5vw,48px\\)\] leading-\[0.9\] font-black tracking-tighter uppercase mb-16 text-white"\>/, '<h2 className="text-[clamp(32px,5vw,48px)] leading-[1.1] font-serif font-bold mb-16 text-stone-800">'],
  [/\<h2 className="text-\[clamp\\(40px,7vw,72px\\)\] leading-\[0.9\] font-black tracking-tighter uppercase mb-6 text-white max-w-4xl"\>/, '<h2 className="text-[clamp(40px,7vw,72px)] leading-[1.1] font-serif font-bold mb-6 text-stone-900 max-w-4xl">'],
  [/\<h2 className="text-3xl lg:text-4xl font-black tracking-tighter uppercase mb-4 text-white"\>/, '<h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4 text-stone-900">']
];

for (const [pattern, replacement] of replacements) {
  content = content.replace(pattern, replacement);
}

// Ensure the form gets updated nicely
content = content.replace(
  'bg-[#0C0C0C]/80 backdrop-blur-md border border-white/10 rounded-xl',
  'bg-white/90 backdrop-blur-md border border-stone-200 rounded-3xl shadow-xl'
);
content = content.replace(
  'bg-[#0A0A0A] border border-white/10 text-white rounded outline-none focus:border-blue-500 focus:bg-white/5 transition-all text-sm',
  'bg-stone-50 border border-stone-200 text-stone-800 rounded-xl outline-none focus:border-rose-500 focus:bg-white transition-all text-sm'
);

// We need to catch 'bg-[#0A0A0A]' inside inputs which had extra stuff
content = content.replace(/bg-\[\#0A0A0A\] border border-stone-200 text-stone-800/g, 'bg-stone-50 border border-stone-200 text-stone-800');

fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log('App.tsx transformed successfully!');
