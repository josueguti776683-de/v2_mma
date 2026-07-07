import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function generate() {
  const logFile = './debug.log';
  fs.writeFileSync(logFile, '--- Generacion de Activos Inciada --- \n');
  
  const log = (...args) => {
    const msg = args.join(' ');
    console.log(msg);
    fs.appendFileSync(logFile, msg + '\n');
  };

  try {
    log('Iniciando renderizado de plantillas de interfaz...');
    
    const svgPath = './public/icon.svg';
    if (!fs.existsSync(svgPath)) {
      throw new Error('No se encontró el archivo /public/icon.svg');
    }
    const svgBuffer = fs.readFileSync(svgPath);

    // 1. Icono 192 (Para teléfonos antiguos)
    await sharp(svgBuffer)
      .resize(192, 192)
      .png({ compressionLevel: 9, palette: true, quality: 80 })
      .toFile('./public/icon-192.png');
    log('✔ Generado public/icon-192.png');

    // 2. Icono 512 (Para teléfonos modernos)
    await sharp(svgBuffer)
      .resize(512, 512)
      .png({ compressionLevel: 9, palette: true, quality: 80 })
      .toFile('./public/icon-512.png');
    log('✔ Generado public/icon-512.png');

    // 3. Generar captura horizontal (1280x720) para PWABuilder
    const svgScreenshot1 = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0b1329" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#e87722" />
          <stop offset="100%" stop-color="#ff9d42" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bgGrad)"/>
      <g opacity="0.1">
        <circle cx="640" cy="360" r="300" stroke="#e87722" stroke-width="2" fill="none" />
        <circle cx="640" cy="360" r="500" stroke="#ffffff" stroke-width="1" fill="none" />
        <line x1="0" y1="360" x2="1280" y2="360" stroke="#ffffff" stroke-width="1"/>
        <line x1="640" y1="0" x2="640" y2="720" stroke="#ffffff" stroke-width="1"/>
      </g>
      <!-- Title Card -->
      <g transform="translate(100, 260)">
        <text x="0" y="0" font-family="'Inter', system-ui, sans-serif" font-weight="900" font-size="52" fill="#ffffff" letter-spacing="2">A2 AVIATION MASTERPORTAL</text>
        <text x="0" y="50" font-family="'Inter', system-ui, sans-serif" font-weight="700" font-size="22" fill="#e87722" letter-spacing="1">TECHNICAL MAINTENANCE ACADEMY | TMA STE</text>
        <text x="0" y="110" font-family="'Inter', system-ui, sans-serif" font-weight="400" font-size="16" fill="#94a3b8" max-width="800">
          Entrenamiento forzado y memorización técnica para mecánicos de aviación (MMA 1, 2, 3, 4).
        </text>
      </g>
      <!-- Sub-indicators -->
      <g transform="translate(100, 480)">
        <rect width="250" height="70" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
        <text x="25" y="42" font-family="'Inter', sans-serif" font-weight="800" font-size="14" fill="#ffffff">🚀 MMA 1: VERBOS (180)</text>

        <rect x="280" width="250" height="70" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
        <text x="305" y="42" font-family="'Inter', sans-serif" font-weight="800" font-size="14" fill="#ffffff">⚡ MMA 2: ESTADOS (120)</text>

        <rect x="560" width="250" height="70" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
        <text x="585" y="42" font-family="'Inter', sans-serif" font-weight="800" font-size="14" fill="#ffffff">🛡️ MMA 3: SEGURIDAD (80)</text>

        <rect x="840" width="250" height="70" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
        <text x="865" y="42" font-family="'Inter', sans-serif" font-weight="800" font-size="14" fill="#ffffff">✈️ MMA 4: SISTEMAS (200)</text>
      </g>

      <!-- Watermark logo in corner -->
      <g transform="translate(1100, 80) scale(0.25)">
        <rect width="512" height="512" rx="112" fill="#0f172a"/>
        <path d="M 256,45 L 420,110 L 420,260 C 420,365 256,465 256,465 C 256,465 92,365 92,260 L 92,110 Z" fill="none" stroke="#e87722" stroke-width="20" stroke-linejoin="round"/>
        <path d="M 256,130 L 380,320 L 290,300 L 256,360 L 222,300 L 132,320 Z" fill="#ffffff" stroke="#e87722" stroke-width="8" stroke-linejoin="round"/>
      </g>
    </svg>`;
    await sharp(Buffer.from(svgScreenshot1))
      .png({ compressionLevel: 8 })
      .toFile('./public/screenshot-1.png');
    log('✔ Generado screenshot-1.png (Horizontal)');

    // 4. Generar captura vertical (1080x1920) para PWABuilder
    const svgScreenshot2 = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
      <defs>
        <linearGradient id="bgGradVert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0b1329" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#bgGradVert)"/>
      <g opacity="0.1">
        <circle cx="540" cy="960" r="400" stroke="#e87722" stroke-width="2" fill="none" />
        <circle cx="540" cy="960" r="700" stroke="#ffffff" stroke-width="1" fill="none" />
      </g>
      
      <!-- Logo center top -->
      <g transform="translate(384, 250) scale(0.6)">
        <rect width="512" height="512" rx="112" fill="#0f172a" stroke="#e87722" stroke-width="8"/>
        <path d="M 256,45 L 420,110 L 420,260 C 420,365 256,465 256,465 C 256,465 92,365 92,260 L 92,110 Z" fill="none" stroke="#e87722" stroke-width="20" stroke-linejoin="round"/>
        <path d="M 256,130 L 380,320 L 290,300 L 256,360 L 222,300 L 132,320 Z" fill="#ffffff" stroke="#e87722" stroke-width="8" stroke-linejoin="round"/>
      </g>

      <!-- Titles -->
      <g transform="translate(100, 700)" text-anchor="middle">
        <text x="440" y="0" font-family="'Inter', system-ui, sans-serif" font-weight="950" font-size="64" fill="#ffffff" letter-spacing="4">TMA STE</text>
        <text x="440" y="70" font-family="'Inter', system-ui, sans-serif" font-weight="700" font-size="28" fill="#e87722">AVIONICS &amp; MAINTENANCE</text>
        <text x="440" y="120" font-family="'Inter', system-ui, sans-serif" font-weight="700" font-size="24" fill="#ffffff">A2 MASTERPORTAL</text>
      </g>

      <!-- App description cards -->
      <g transform="translate(140, 1000)">
        <rect width="800" height="150" rx="20" fill="#1e293b" stroke="#334155" stroke-width="3" />
        <text x="50" y="65" font-family="'Inter', sans-serif" font-weight="900" font-size="28" fill="#e87722">⏱ ESTUDIO FORCE-MEMO</text>
        <text x="50" y="110" font-family="'Inter', sans-serif" font-weight="500" font-size="22" fill="#cbd5e1">5 a 15 Minutos diarios obligatorios de S-SRS</text>

        <rect y="220" width="800" height="150" rx="20" fill="#1e293b" stroke="#334155" stroke-width="3" />
        <text x="50" y="285" font-family="'Inter', sans-serif" font-weight="900" font-size="28" fill="#ffffff">⭐ REPETICIÓN ESPACIADA</text>
        <text x="50" y="330" font-family="'Inter', sans-serif" font-weight="500" font-size="22" fill="#94a3b8">Sistema de Inteligencia Reactiva de Mantenimiento</text>

        <rect y="440" width="800" height="150" rx="20" fill="#1e293b" stroke="#334155" stroke-width="3" />
        <text x="50" y="505" font-family="'Inter', sans-serif" font-weight="900" font-size="28" fill="#ffffff">✈ DESDE EL CELULAR</text>
        <text x="50" y="550" font-family="'Inter', sans-serif" font-weight="500" font-size="22" fill="#94a3b8">Aplicación PWA con soporte 100% Offline</text>
      </g>

      <!-- Footer indicator -->
      <text x="540" y="1800" font-family="'Inter', sans-serif" font-weight="700" font-size="22" fill="#475569" text-anchor="middle">SOPORTE DE JUEGOS Y EXÁMENES DIRECTOS</text>
    </svg>`;
    await sharp(Buffer.from(svgScreenshot2))
      .png({ compressionLevel: 8 })
      .toFile('./public/screenshot-2.png');
    log('✔ Generado screenshot-2.png (Vertical)');
    log('--- Generación de Activos Completa con Éxito ---');
  } catch (error) {
    log('❌ ERROR durante la generación de activos:', error.stack || error.message);
    process.exit(1);
  }
}

generate();
