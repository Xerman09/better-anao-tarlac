#!/usr/bin/env node
'use strict';

/**
 * Generates original geometric civic branding for BetterAnao (Municipality of Anao, Tarlac):
 * - Inspired by Anao's Ylang-Ylang (Cananga odorata) heritage: 6-petal stylized geometric blossom
 *   in ylang-ylang gold (#f2c91d) framed by civic navy (#0032a0) arcs.
 * - Strictly original geometric artwork (never copies or traces the official LGU seal).
 * - Outputs SVGs and a multi-resolution ICO (16x16, 32x32, 48x48) using Node built-ins only.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'images', 'logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const EMBLEM_MARK_INNER = `
  <defs>
    <linearGradient id="anao-navy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#002370" />
      <stop offset="100%" stop-color="#0032a0" />
    </linearGradient>
    <linearGradient id="anao-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe055" />
      <stop offset="100%" stop-color="#f2c91d" />
    </linearGradient>
  </defs>
  <!-- Civic Shield Base -->
  <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#anao-navy)" />
  <rect x="6.5" y="6.5" width="51" height="51" rx="11.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" />
  <!-- Civic Orbit Arcs -->
  <circle cx="32" cy="32" r="21" fill="none" stroke="rgba(242,201,29,0.28)" stroke-width="1.4" stroke-dasharray="18 8" />
  <!-- Original 6-Petal Geometric Ylang-Ylang (Cananga odorata) Blossom -->
  <g transform="translate(32,32)">
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(0)" />
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(60)" />
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(120)" />
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(180)" />
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(240)" />
    <path d="M0,-4 C4,-11 3,-19 0,-21 C-3,-19 -4,-11 0,-4 Z" fill="url(#anao-gold)" transform="rotate(300)" />
    <circle cx="0" cy="0" r="5.2" fill="#ffffff" />
    <circle cx="0" cy="0" r="2.8" fill="#1e6b3a" />
  </g>
`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="BetterAnao Civic Emblem">${EMBLEM_MARK_INNER}</svg>\n`;

const wordmarkDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 64" width="280" height="64" role="img" aria-label="BetterAnao — Anao, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="25" font-weight="800" fill="#0f172a" letter-spacing="-0.4">Better<tspan fill="#0032a0">Anao</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.5" font-weight="600" fill="#475569" letter-spacing="0.8">ANAO, TARLAC · ZIP 2310</text>
</svg>\n`;

const wordmarkLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 64" width="280" height="64" role="img" aria-label="BetterAnao — Anao, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="25" font-weight="800" fill="#ffffff" letter-spacing="-0.4">Better<tspan fill="#f2c91d">Anao</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.5" font-weight="600" fill="#cbd5e1" letter-spacing="0.8">ANAO, TARLAC · ZIP 2310</text>
</svg>\n`;

fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-mark.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-dark.svg'), wordmarkDarkSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-light.svg'), wordmarkLightSvg, 'utf8');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderEmblemPng(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const s = size / 64;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5) / s;
      const y = (py + 0.5) / s;
      const idx = (py * size + px) * 4;

      // Rounded rect [4..60] with radius 14
      const rx = Math.max(0, Math.abs(x - 32) - 14);
      const ry = Math.max(0, Math.abs(y - 32) - 14);
      const dist = Math.hypot(rx, ry);
      if (dist > 14.5) {
        rgba[idx + 3] = 0;
        continue;
      }

      // Civic navy gradient (#002370 -> #0032a0)
      const t = Math.min(1, Math.max(0, (x + y) / 128));
      let r = 0;
      let g = Math.round(35 + (50 - 35) * t);
      let b = Math.round(112 + (160 - 112) * t);
      let a = dist > 13.5 ? Math.round((14.5 - dist) * 255) : 255;

      // 6-petal ylang-ylang polar rose in gold (#f2c91d)
      const dx = x - 32;
      const dy = y - 32;
      const rad = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const petalR = 7 + 14.5 * Math.pow(Math.max(0, Math.cos(3 * (ang - Math.PI / 6))), 2);
      if (rad <= petalR && rad >= 4.2) {
        r = 242; g = 201; b = 29;
      }
      if (rad <= 5.2) {
        r = 255; g = 255; b = 255;
      }
      if (rad <= 2.8) {
        r = 30; g = 107; b = 58;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

function buildIco(sizes) {
  const images = sizes.map((sz) => ({ size: sz, data: renderEmblemPng(sz) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry[0] = img.size >= 256 ? 0 : img.size;
    entry[1] = img.size >= 256 ? 0 : img.size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(img.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += img.data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoBuf = buildIco([16, 32, 48]);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), icoBuf);

console.log('Generated BetterAnao emblem & favicons in', OUT_DIR);
for (const f of ['favicon.svg', 'logo-mark.svg', 'logo-wordmark-dark.svg', 'logo-wordmark-light.svg', 'favicon.ico']) {
  const st = fs.statSync(path.join(OUT_DIR, f));
  console.log(`  - ${f} (${st.size} bytes)`);
}
