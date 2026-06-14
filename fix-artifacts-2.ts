import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Fix text-stone-800/40 tracking-widest uppercase text-stone-500 font-medium
content = content.replace(/text-stone-800\/40 tracking-widest uppercase text-stone-500 font-medium/g, 'text-stone-500 tracking-widest uppercase font-medium');

// font-bold tracking-widest uppercase text-stone-500 font-medium
content = content.replace(/font-bold tracking-widest uppercase text-stone-500 font-medium/g, 'font-bold tracking-widest uppercase');

// text-stone-800/30 text-xs tracking-widest uppercase text-stone-500 font-medium
content = content.replace(/text-stone-800\/30 text-xs tracking-widest uppercase text-stone-500 font-medium/g, 'text-stone-500 text-xs tracking-widest uppercase font-medium');

fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log('Fixed more artifacts');
