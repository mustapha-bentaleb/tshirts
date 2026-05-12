import { PATTERN_CONFIG } from './patternConfig';
import { CanvasImage } from './canvasImage';

type BrandOptions = {
  x?: number;
  y?: number;
  size?: number;
  rotation?: number;
  opacity?: number;
  color?: string;
};

const imagePromiseCache = new Map<string, Promise<any>>();

function getImageAsync(ctx: any, src: string): Promise<any> {
  const cached = imagePromiseCache.get(src);
  if (cached) return cached;

  const p = new Promise<any>((resolve, reject) => {
    const img = new CanvasImage(ctx.canvas);

    (img as any).addEventListener('load', () => resolve(img));
    (img as any).addEventListener('error', (e: any) => {
      imagePromiseCache.delete(src); // don't cache failures
      reject(e);
    });

    (img as any).src = src;
  });

  imagePromiseCache.set(src, p);
  return p;
}

export async function drawSponsor(ctx: any, sponsor?: string, color?: string, font = 'Arial') {
  if (!sponsor) return;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const extra = Math.max(0, sponsor.length - 6);
  let sizeSponsor = PATTERN_CONFIG.sponsorSize - extra * 4;
  sizeSponsor = Math.max(sizeSponsor, 18);

  ctx.fillStyle = color;
  ctx.font = `bold italic ${sizeSponsor}px ${font}`;
  ctx.shadowColor = 'rgba(0,0,0,0.2)';
  ctx.shadowBlur = 3;

  ctx.fillText(sponsor, PATTERN_CONFIG.centerX, PATTERN_CONFIG.sponsorY);
  ctx.restore();
}

export async function drawName(ctx: any, name?: string, color?: string, font = 'Arial') {
  if (!name) return;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const extra = Math.max(0, name.length - 5);
  let sizeName = PATTERN_CONFIG.nameSize - extra * 5;
  sizeName = Math.max(sizeName, 20);

  ctx.fillStyle = color;
  ctx.font = `bold ${sizeName}px ${font}`;
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 4;

  ctx.fillText(name, PATTERN_CONFIG.centerX, PATTERN_CONFIG.nameY);
  ctx.restore();
}

export async function drawNumber(ctx: any, number?: string, color?: string, font = 'Arial') {
  if (!number) return;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const extra = Math.max(0, number.length - 3);
  let sizeNumber = PATTERN_CONFIG.numberSize - extra * 30;
  sizeNumber = Math.max(sizeNumber, 80);

  ctx.fillStyle = color;
  ctx.font = `bold ${sizeNumber}px ${font}`;
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 4;

  ctx.fillText(number, PATTERN_CONFIG.centerX, PATTERN_CONFIG.nameY + PATTERN_CONFIG.spacing);
  ctx.restore();
}

export async function drawBrand(ctx: any, brand?: string, options: BrandOptions = {}) {
  if (!brand) return;

  const {
    x = PATTERN_CONFIG.brandX,
    y = PATTERN_CONFIG.brandY,
    size = PATTERN_CONFIG.brandSize,
    rotation = 0,
    opacity = 1,
    color = '#000000',
  } = options;

  const img = await getImageAsync(ctx, brand);
  const tmpCanvas = new (ctx.canvas.constructor as any)();
  tmpCanvas.width = size;
  tmpCanvas.height = size;
  const tmpCtx = tmpCanvas.getContext('2d');

  tmpCtx.drawImage(img, 0, 0, size, size);
  tmpCtx.globalCompositeOperation = 'source-in';
  tmpCtx.fillStyle = color;
  tmpCtx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(rotation);
  ctx.drawImage(tmpCanvas, -size / 2, -size / 2);
  ctx.restore();
}

export async function drawLogo(ctx: any, logoSrc?: string, logoPosition: 'center' | 'side' = 'center') {
  if (!logoSrc) return;

  const { logoSize, centerLogoX, centerLogoY, sideLogoX, sideLogoY } = PATTERN_CONFIG;

  const cx = logoPosition === 'side' ? sideLogoX : centerLogoX;
  const cy = logoPosition === 'side' ? sideLogoY : centerLogoY;

  const img = await getImageAsync(ctx, logoSrc);
  const w = (img as any).width || logoSize;
  const h = (img as any).height || logoSize;

  let drawW: number;
  let drawH: number;

  if (w >= h) {
    drawW = logoSize;
    drawH = (h / w) * logoSize;
  } else {
    drawH = logoSize;
    drawW = (w / h) * logoSize;
  }

  ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
}