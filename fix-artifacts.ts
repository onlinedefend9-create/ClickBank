import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Fix text color collisions: if there are multiple text colors, keep the /opacity one or the rose one
content = content.replace(/text-stone-500 font-medium text-stone-800\/(\d+)/g, 'text-stone-800/$1');
content = content.replace(/text-stone-500 font-medium text-rose-600/g, 'text-rose-600');
content = content.replace(/text-stone-500 font-medium font-bold text-stone-800/g, 'text-stone-800 font-bold');
content = content.replace(/text-stone-500 font-medium font-medium text-stone-800\/60/g, 'text-stone-800 font-medium');

// 128: mb-8 text-stone-900" -> already fine, wait, "text-stone-900 max-w-4xl mx-auto mb-8"
// 145: mb-3 text-stone-800" -> Remove double: text-stone-800 text-stone-800 -> text-stone-800
content = content.replace(/text-stone-800(\s+)text-stone-800/g, 'text-stone-800');
content = content.replace(/text-stone-900(\s+)text-stone-800/g, 'text-stone-900');

// Fix duplicate font weights: "font-medium font-medium"
content = content.replace(/font-medium(\s+)font-medium/g, 'font-medium');
content = content.replace(/font-semibold tracking-normal text-stone-900 text-stone-800/g, 'font-semibold tracking-normal text-stone-900');

// WebkitTextStroke
content = content.replace(/style={{ WebkitTextStroke: '1px white' }}/g, "style={{ WebkitTextStroke: '1px #a8a29e' }}");

fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log('Artifacts fixed!');
