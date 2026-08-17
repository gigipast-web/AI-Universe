import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicIconsDir = path.join(process.cwd(), 'public', 'icons');
if (!fs.existsSync(publicIconsDir)) {
  fs.mkdirSync(publicIconsDir, { recursive: true });
}

// SVG content for icon
const svgIconContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#4f46e5"/>
    </linearGradient>
    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="110" fill="url(#bgGrad)"/>
  <rect x="12" y="12" width="488" height="488" rx="98" fill="none" stroke="#6366f1" stroke-width="4" stroke-opacity="0.3"/>
  <circle cx="256" cy="256" r="140" fill="none" stroke="url(#accentGrad)" stroke-width="8" stroke-dasharray="16 12" stroke-opacity="0.6"/>
  <circle cx="256" cy="256" r="95" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-opacity="0.4"/>
  <circle cx="256" cy="116" r="18" fill="#38bdf8" />
  <circle cx="396" cy="256" r="18" fill="#818cf8" />
  <circle cx="256" cy="396" r="18" fill="#a855f7" />
  <circle cx="116" cy="256" r="18" fill="#6366f1" />
  <path d="M256 160 L285 227 L352 256 L285 285 L256 352 L227 285 L160 256 L227 227 Z" fill="url(#accentGrad)"/>
  <circle cx="256" cy="256" r="24" fill="#ffffff"/>
  <path d="M330 150 L338 170 L358 178 L338 186 L330 206 L322 186 L302 178 L322 170 Z" fill="#38bdf8"/>
  <path d="M182 310 L188 325 L203 331 L188 337 L182 352 L176 337 L161 331 L176 325 Z" fill="#a855f7"/>
</svg>`;

// SVG content for maskable icon (full square without rounded corners for safe-zone cropping)
const svgMaskableContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <linearGradient id="accentGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#4f46e5"/>
    </linearGradient>
    <linearGradient id="glowGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bgGrad2)"/>
  <circle cx="256" cy="256" r="110" fill="none" stroke="url(#accentGrad2)" stroke-width="6" stroke-dasharray="14 10" stroke-opacity="0.6"/>
  <circle cx="256" cy="256" r="75" fill="none" stroke="url(#glowGrad2)" stroke-width="3" stroke-opacity="0.4"/>
  <circle cx="256" cy="146" r="14" fill="#38bdf8" />
  <circle cx="366" cy="256" r="14" fill="#818cf8" />
  <circle cx="256" cy="366" r="14" fill="#a855f7" />
  <circle cx="146" cy="256" r="14" fill="#6366f1" />
  <path d="M256 180 L278 234 L332 256 L278 278 L256 332 L234 278 L180 256 L234 234 Z" fill="url(#accentGrad2)"/>
  <circle cx="256" cy="256" r="18" fill="#ffffff"/>
</svg>`;

async function buildIcons() {
  console.log('Generating PNG and SVG icon assets...');
  
  // 1. icon-192.png
  await sharp(Buffer.from(svgIconContent))
    .resize(192, 192)
    .png()
    .toFile(path.join(publicIconsDir, 'icon-192.png'));
  console.log('✓ Created icon-192.png');

  // 2. icon-192-maskable.png
  await sharp(Buffer.from(svgMaskableContent))
    .resize(192, 192)
    .png()
    .toFile(path.join(publicIconsDir, 'icon-192-maskable.png'));
  console.log('✓ Created icon-192-maskable.png');

  // 3. icon-512.png
  await sharp(Buffer.from(svgIconContent))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicIconsDir, 'icon-512.png'));
  console.log('✓ Created icon-512.png');

  // 4. icon-512-maskable.png
  await sharp(Buffer.from(svgMaskableContent))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicIconsDir, 'icon-512-maskable.png'));
  console.log('✓ Created icon-512-maskable.png');

  // 5. apple-touch-icon.png
  await sharp(Buffer.from(svgIconContent))
    .resize(180, 180)
    .png()
    .toFile(path.join(publicIconsDir, 'apple-touch-icon.png'));
  console.log('✓ Created apple-touch-icon.png');

  // 6. favicon.png
  await sharp(Buffer.from(svgIconContent))
    .resize(64, 64)
    .png()
    .toFile(path.join(publicIconsDir, 'favicon.png'));
  console.log('✓ Created favicon.png');

  // 7. screenshots (Desktop & Mobile PNG)
  const desktopSvg = path.join(publicIconsDir, 'screenshot-desktop.svg');
  if (fs.existsSync(desktopSvg)) {
    const desktopSvgBuf = fs.readFileSync(desktopSvg);
    await sharp(desktopSvgBuf)
      .resize(1280, 720)
      .png()
      .toFile(path.join(publicIconsDir, 'screenshot-desktop.png'));
    console.log('✓ Created screenshot-desktop.png');
  }

  const mobileSvg = path.join(publicIconsDir, 'screenshot-mobile.svg');
  if (fs.existsSync(mobileSvg)) {
    const mobileSvgBuf = fs.readFileSync(mobileSvg);
    await sharp(mobileSvgBuf)
      .resize(750, 1334)
      .png()
      .toFile(path.join(publicIconsDir, 'screenshot-mobile.png'));
    console.log('✓ Created screenshot-mobile.png');
  }

  console.log('All PWA PNG assets successfully generated!');
}

buildIcons().catch(err => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
