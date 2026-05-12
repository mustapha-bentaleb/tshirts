import Canvas from 'react-native-canvas';

import { PATTERN_CONFIG } from './patternConfig';
import { drawName, drawNumber, drawSponsor, drawBrand, drawLogo } from './textRenderer';

export const PATTERNS = {
  NORMAL: 'normal',
  PSV: 'psv',
  BARCA2019: 'barca2019',
  DEG_V: 'deg_V',
  PERU: 'peru',
  ARSENAL: 'arsenal',
  JUVE2019: 'juve2019',
} as const;

type TextData = {
  number?: string;
  name?: string;
  name_number_color?: string;
  textFont?: string;
  sponsor?: string;
  sponsorColor?: string;
  sponsorFont?: string;
  brand?: string;
  brandLogo?: string;
  collarColor?: string;
  logo?: string;
  logoPosition?: 'center' | 'side';
};

export async function renderPatternToDataUrl(
  canvas: Canvas,
  pattern: string,
  mainColor: string,
  secondColor: string,
  size = 1024,
  textData: TextData = {}
): Promise<string> {
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const half = size * PATTERN_CONFIG.half;

  switch (pattern) {
    case PATTERNS.PERU: {
      ctx.fillStyle = mainColor;
      ctx.fillRect(0, 0, size, size);

      const bandWidth = size * PATTERN_CONFIG.bandWidth;
      ctx.fillStyle = secondColor;

      const drawSash = (centerX: number) => {
        ctx.save();
        ctx.translate(centerX, size / 2);
        ctx.rotate(-Math.PI / 4);
        ctx.fillRect(-size, -bandWidth / 2, size * 2, bandWidth);
        ctx.restore();
      };

      drawSash(half * 0.5);
      drawSash(half + (size - half) * 0.5);
      break;
    }

    case PATTERNS.PSV: {
      ctx.fillStyle = mainColor;
      ctx.fillRect(0, 0, half, size);

      ctx.fillStyle = secondColor;
      ctx.fillRect(half, 0, half, size);
      break;
    }

    case PATTERNS.BARCA2019: {
      ctx.fillStyle = mainColor;
      ctx.fillRect(0, 0, size, size);

      const stripeWidth = Math.max(4, size * 0.02);
      const spacing = stripeWidth * 2;

      ctx.fillStyle = secondColor;
      for (let x = 0; x < size; x += spacing) {
        ctx.fillRect(x, 0, stripeWidth, size);
      }
      break;
    }

    case PATTERNS.DEG_V: {
      const gradient = ctx.createLinearGradient(0, 0, size, 0);
      const tW = PATTERN_CONFIG.transitionWidth;

      gradient.addColorStop(0, mainColor);
      gradient.addColorStop(PATTERN_CONFIG.half - tW, mainColor);
      gradient.addColorStop(PATTERN_CONFIG.half + tW, secondColor);
      gradient.addColorStop(1, secondColor);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      break;
    }

    case PATTERNS.ARSENAL: {
      ctx.fillStyle = secondColor;
      ctx.fillRect(0, 0, size, size);

      const brandWidth = size * 0.46;
      const stripeX = (size - brandWidth - 98) / 2;

      ctx.fillStyle = mainColor;
      ctx.fillRect(stripeX, 0, brandWidth, size);
      break;
    }

    case PATTERNS.JUVE2019: {
      ctx.fillStyle = mainColor;
      ctx.fillRect(0, 0, size, size);

      const Width = size * 0.17;
      const centerX = (size - Width - 98) / 2;
      const lineWidth = Width * 0.35;

      ctx.fillStyle = secondColor;
      ctx.fillRect(centerX, 0, lineWidth, size);
      ctx.fillRect(centerX + Width - lineWidth, 0, lineWidth, size);
      break;
    }

    default: {
      ctx.fillStyle = mainColor;
      ctx.fillRect(0, 0, size, size);
      break;
    }
  }

  if (textData.brand === 'adidas') {
    const centerX = size * PATTERN_CONFIG.half;
    const startY = size * PATTERN_CONFIG.adidasStripeY;

    const thickness = size * PATTERN_CONFIG.adidasStripeThickness;
    const spacing = size * PATTERN_CONFIG.adidasStripeSpacing;
    const length = size * PATTERN_CONFIG.adidasStripeLength;
    const angle = (PATTERN_CONFIG.adidasStripeAngle * Math.PI) / 180;

    ctx.fillStyle = textData.collarColor;

    for (let i = 0; i < PATTERN_CONFIG.adidasStripeCount; i++) {
      const y = startY + i * (thickness + spacing);

      ctx.save();
      ctx.translate(centerX, y);
      ctx.rotate(-angle);
      ctx.fillRect(-length, 0, length, thickness);
      ctx.restore();

      ctx.save();
      ctx.translate(centerX, y);
      ctx.rotate(angle);
      ctx.fillRect(0, 0, length, thickness);
      ctx.restore();
    }
  }

  await drawSponsor(ctx, textData.sponsor, textData.sponsorColor, textData.sponsorFont);
  await drawLogo(ctx, textData.logo, textData.logoPosition);
  await drawName(ctx, textData.name, textData.name_number_color, textData.textFont);
  await drawNumber(ctx, textData.number, textData.name_number_color, textData.textFont);
  await drawBrand(ctx, textData.brandLogo, { color: textData.collarColor });

  const dataUrl = await canvas.toDataURL('image/png');
  return dataUrl;
}