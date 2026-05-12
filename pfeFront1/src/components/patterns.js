import { drawName, drawNumber, drawSponsor, drawBrand, drawLogo } from './textRenderer';

export let redrawSignal = 0;
export const triggerRedraw = () => redrawSignal++;

export const FONTS = [
  { label: "Arial", value: "Arial" },
  { label: "Impact", value: "Impact" },
  { label: "Courier New", value: "'Courier New'" },
  { label: "Times New Roman", value: "'Times New Roman'" },
];

export const SPONSOR_FONTS = [...FONTS];

export const BRANDS = {
  ADIDAS: "adidas",
  NIKE: "nike",
  PUMA: "puma",
};

export const PATTERN_CONFIG = {
  half: 0.452,
  nameSize: 55,
  numberSize: 185,
  nameY: 660,
  spacing: 130,
  centerX: 460,
  bandWidth: 0.07,
  stripeWidth: 0.04,
  transitionWidth: 0.05,
  sponsorSize: 45,
  sponsorY: 260,
  brandSize: 40,
  brandX: 378,
  brandY: 150,
  adidasStripeCount: 3,
  adidasStripeThickness: 0.005,
  adidasStripeSpacing: 0.006,
  adidasStripeAngle: 20,
  adidasStripeLength: 0.23,
  adidasStripeY: 0.042,
  adidasStripeColor: "#ffffff",
  logoSize: 44,
  centerLogoX: 460,
  centerLogoY: 200,
  sideLogoX: 515,
  sideLogoY: 174,
};

export const PATTERNS = {
  NORMAL: 'normal',
  PSV: 'psv',
  BARCA2019: 'barca2019',
  DEG_V: 'deg_V',
  PERU: 'peru',
  ARSENAL: 'arsenal',
  JUVE2019: 'juve2019',
  AJAX: 'ajax',
  CELTIC: 'celtic',
  CROATIA: 'croatia',
  PSG: 'psg',
  DEG_H: 'deg_H',
};

// Cache pour les textures
const textureCache = new Map();

// Fonctions de dessin optimisées
const drawSolidRect = (ctx, x, y, w, h, color) => {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
};

const drawStripes = (ctx, size, mainColor, secondColor, stripeWidth, spacing) => {
  drawSolidRect(ctx, 0, 0, size, size, mainColor);
  ctx.fillStyle = secondColor;
  
  const actualStripeWidth = Math.max(4, size * stripeWidth);
  const actualSpacing = spacing || actualStripeWidth * 2;
  
  for (let x = 0; x < size; x += actualSpacing) {
    ctx.fillRect(x, 0, actualStripeWidth, size);
  }
};

const drawVerticalGradient = (ctx, size, mainColor, secondColor) => {
  const gradient = ctx.createLinearGradient(0, 0, size, 0);
  const tW = PATTERN_CONFIG.transitionWidth;
  const halfPos = PATTERN_CONFIG.half;
  
  gradient.addColorStop(0, mainColor);
  gradient.addColorStop(halfPos - tW, mainColor);
  gradient.addColorStop(halfPos + tW, secondColor);
  gradient.addColorStop(1, secondColor);
  
  drawSolidRect(ctx, 0, 0, size, size, gradient);
};

const drawAdidasStripes = (ctx, size, collarColor) => {
  const centerX = size * PATTERN_CONFIG.half;
  const startY = size * PATTERN_CONFIG.adidasStripeY;
  const thickness = size * PATTERN_CONFIG.adidasStripeThickness;
  const spacing = size * PATTERN_CONFIG.adidasStripeSpacing;
  const length = size * PATTERN_CONFIG.adidasStripeLength;
  const angle = PATTERN_CONFIG.adidasStripeAngle * Math.PI / 180;
  const cosAngle = Math.cos(angle);
  const sinAngle = Math.sin(angle);
  
  ctx.fillStyle = collarColor;
  
  for (let i = 0; i < PATTERN_CONFIG.adidasStripeCount; i++) {
    const y = startY + i * (thickness + spacing);
    
    ctx.save();
    ctx.transform(cosAngle, -sinAngle, sinAngle, cosAngle, centerX, y);
    ctx.fillRect(-length, 0, length, thickness);
    ctx.fillRect(0, 0, length, thickness);
    ctx.restore();
  }
};

// Patterns optimisés
const patternRenderers = {
  [PATTERNS.PERU]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, mainColor);
    const bandWidth = size * PATTERN_CONFIG.bandWidth;
    ctx.fillStyle = secondColor;
    
    const drawSash = (centerX) => {
      ctx.save();
      ctx.translate(centerX, size / 2);
      ctx.rotate(-Math.PI / 4);
      ctx.fillRect(-size, -bandWidth / 2, size * 2, bandWidth);
      ctx.restore();
    };
    
    const half = size * PATTERN_CONFIG.half;
    drawSash(half * 0.5);
    drawSash(half + (size - half) * 0.5);
  },
  
  [PATTERNS.PSV]: (ctx, size, mainColor, secondColor) => {
    const half = size * PATTERN_CONFIG.half;
    drawSolidRect(ctx, 0, 0, half, size, mainColor);
    drawSolidRect(ctx, half, 0, half, size, secondColor);
  },
  
  [PATTERNS.AJAX]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, secondColor);
    const brandWidth = size * 0.16;
    const stripeX = (size - brandWidth - 98) / 2;
    drawSolidRect(ctx, stripeX, 0, brandWidth, size, mainColor);
  },
  
  [PATTERNS.PSG]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, mainColor);
    const brandWidth = size * 0.05;
    const stripeX = (size - brandWidth - 98) / 2;
    drawSolidRect(ctx, stripeX, 0, brandWidth, size, secondColor);
  },
  
  [PATTERNS.CELTIC]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, secondColor);
    const hoopHeight = Math.max(8, size * 0.06);
    ctx.fillStyle = mainColor;
    
    for (let y = 0; y < size; y += hoopHeight * 2) {
      ctx.fillRect(0, y, size, hoopHeight);
    }
  },
  
  [PATTERNS.CROATIA]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, secondColor);
    const squareSize = size * 0.06;
    
    for (let y = 0; y < size; y += squareSize) {
      for (let x = 0; x < size; x += squareSize) {
        const isRed = ((Math.floor(x / squareSize) + Math.floor(y / squareSize)) & 1) === 0;
        drawSolidRect(ctx, x, y, squareSize, squareSize, isRed ? mainColor : secondColor);
      }
    }
  },
  
  [PATTERNS.BARCA2019]: (ctx, size, mainColor, secondColor) => {
    drawStripes(ctx, size, mainColor, secondColor, 0.02);
  },
  
  [PATTERNS.DEG_V]: (ctx, size, mainColor, secondColor) => {
    drawVerticalGradient(ctx, size, mainColor, secondColor);
  },
  
  [PATTERNS.DEG_H]: (ctx, size, mainColor, secondColor) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, size);
    const t = PATTERN_CONFIG.transitionWidth;
    const halfPos = PATTERN_CONFIG.half;
    
    gradient.addColorStop(0, mainColor);
    gradient.addColorStop(halfPos - t, mainColor);
    gradient.addColorStop(halfPos + t, secondColor);
    gradient.addColorStop(1, secondColor);
    
    drawSolidRect(ctx, 0, 0, size, size, gradient);
    drawSolidRect(ctx, 0, size * 0.5, size, size * 4, mainColor);
  },
  
  [PATTERNS.ARSENAL]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, secondColor);
    const brandWidth = size * 0.46;
    const stripeX = (size - brandWidth - 98) / 2;
    drawSolidRect(ctx, stripeX, 0, brandWidth, size, mainColor);
  },
  
  [PATTERNS.JUVE2019]: (ctx, size, mainColor, secondColor) => {
    drawSolidRect(ctx, 0, 0, size, size, mainColor);
    const width = size * 0.17;
    const centerX = (size - width - 98) / 2;
    const lineWidth = width * 0.35;
    
    ctx.fillStyle = secondColor;
    ctx.fillRect(centerX, 0, lineWidth, size);
    ctx.fillRect(centerX + width - lineWidth, 0, lineWidth, size);
  },
  
  [PATTERNS.NORMAL]: (ctx, size, mainColor) => {
    drawSolidRect(ctx, 0, 0, size, size, mainColor);
  }
};

// Fonction principale optimisée
export function createPatternTexture(
  pattern,
  mainColor,
  secondColor,
  size = 1024,
  textData = {}
) {
  // Cache key
  const cacheKey = `${pattern}|${mainColor}|${secondColor}|${size}|${textData.brand}|${textData.sponsor}|${textData.name}|${textData.number}`;
  
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey);
  }
  
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return canvas;
  
  // Dessiner le pattern
  const renderer = patternRenderers[pattern] || patternRenderers[PATTERNS.NORMAL];
  renderer(ctx, size, mainColor, secondColor);
  
  // Ajouter les stripes Adidas si nécessaire
  if (textData.brand === "adidas") {
    drawAdidasStripes(ctx, size, textData.collarColor);
  }
  
  // Dessiner les textes et logos
  drawSponsor(ctx, textData.sponsor, textData.sponsorColor, textData.sponsorFont);
  drawLogo(ctx, textData.logo, textData.logoPosition);
  drawName(ctx, textData.name, textData.name_number_color, textData.textFont);
  drawNumber(ctx, textData.number, textData.name_number_color, textData.textFont);
  drawBrand(ctx, textData.brand, { color: textData.collarColor });
  
  // Mettre en cache
  textureCache.set(cacheKey, canvas);
  
  // Déclencher le redraw une seule fois à la fin
  triggerRedraw();
  
  return canvas;
}

// Option pour vider le cache si nécessaire
export const clearTextureCache = () => textureCache.clear();