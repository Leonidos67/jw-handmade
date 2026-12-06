import React, { useEffect, useRef, useState } from 'react';
import CircularGallery from './CircularGallery';
import LightRays from './LightRays';
import ContactSheet from './ContactSheet';
import { palette, swatches } from '../palette';
import './ColorStudio.css';

// A product configurator: recolor the pink material while keeping the neutral tag,
// logo and alpha untouched. Paint directly to canvas to avoid PNG encode/decode delays.
const previews = new Map();
let sourcePromise;
function loadSource() {
  if (!sourcePromise) sourcePromise = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.round(image.naturalWidth * scale); canvas.height = Math.round(image.naturalHeight * scale);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve({ width: canvas.width, height: canvas.height, pixels: ctx.getImageData(0, 0, canvas.width, canvas.height) });
    };
    image.onerror = () => { sourcePromise = null; reject(new Error('Не удалось загрузить сумку')); };
    image.src = '/images/bag-front.png';
  });
  return sourcePromise;
}
async function preview(hex) {
  if (previews.has(hex)) return previews.get(hex);
  const task = loadSource().then(({ width, height, pixels }) => {
    const data = new Uint8ClampedArray(pixels.data);
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      // Saturated rose material only; the ivory paper and black ink stay original.
      const chroma = max ? (max - min) / max : 0;
      const rose = r > g * 1.08 && b > g * 1.035;
      const mask = rose ? Math.min(1, Math.max(0, (chroma - .075) / .12)) : 0;
      if (!mask) continue;
      const light = (.2126 * r + .7152 * g + .0722 * b) / 170;
      const shade = Math.pow(Math.max(.04, light), .85);
      for (let c = 0; c < 3; c++) {
        const value = shade <= 1 ? rgb[c] * shade : rgb[c] + (255 - rgb[c]) * Math.min(.38, (shade - 1) * .55);
        data[i + c] = data[i + c] * (1 - mask) + value * mask;
      }
    }
    return new ImageData(data, width, height);
  });
  if (previews.size >= 8) previews.delete(previews.keys().next().value);
  previews.set(hex, task);
  return task;
}
export default function ColorStudio() {
  const [selected, setSelected] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  const canvasRef = useRef(null);
  const previousRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(true);
  const request = useRef(0);
  const color = palette[selected];
  useEffect(() => {
    let alive = true;
    const id = ++request.current;
    setBusy(true);
    preview(color.hex).then(pixels => {
      const canvas = canvasRef.current;
      if (alive && id === request.current && canvas) {
        const previous = previousRef.current;
        canvas.getAnimations().forEach(animation => animation.cancel());
        if (previous) {
          previous.width = canvas.width; previous.height = canvas.height;
          previous.getContext('2d').drawImage(canvas, 0, 0);
          previous.style.visibility = 'visible';
        }
        canvas.width = pixels.width; canvas.height = pixels.height;
        canvas.getContext('2d').putImageData(pixels, 0, 0);
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const reveal = canvas.animate([
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)' },
          ], { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)' });
          reveal.onfinish = () => { if (previous) previous.style.visibility = 'hidden'; };
        } else if (previous) previous.style.visibility = 'hidden';
        setFailed(false); setBusy(false);
      }
    }).catch(() => { if (alive) { setFailed(true); setBusy(false); } });
    return () => { alive = false; };
  }, [color.hex]);
  return <section className="color-studio" style={{ '--selected-color': color.hex }} aria-labelledby="color-title">
    <div className="color-studio-rays" aria-hidden="true"><LightRays raysOrigin="top-center" raysColor={color.hex} lightMode raysSpeed={0.45} lightSpread={0.8} rayLength={2.5} intensity={1.25} opacity={0.6} haze={0.3} atmosphere={0.15} followMouse mouseInfluence={0.08} cursorShadow={false} clickPulse={false} /></div>
    <h2 id="color-title">С какими цветами <em>работаю</em></h2>
    <div className="bag-stage" style={{ '--selected-color': color.hex }} aria-busy={busy}>
      <div className="bag-halo" aria-hidden="true"/>
      <canvas ref={previousRef} className="bag-preview" aria-hidden="true" style={{ visibility: 'hidden' }} />
      <canvas ref={canvasRef} className="bag-preview" role="img" aria-label={`Сумка макраме с биркой JX handmade — ${color.name.toLowerCase()}`} />
    </div>
    {failed && <p className="color-note" role="status">Не удалось обновить изображение. Попробуй выбрать другой цвет.</p>}

    <div className="palette-gallery">
      <CircularGallery items={swatches} bend={1.4} itemAspect={1} itemSize={0.56} borderRadius={0.5} gap={0.38} wave={0} shadow={0.08} grayscale={false} showTitles={false} textColor="#232220" openOnClick={false} intro={false} scrollSpeed={1.3} onActiveChange={setSelected} onItemClick={(_, index) => setSelected(index)} aria-label="Палитра цветов: перетаскивайте или используйте стрелки" />
    </div>

    <p className="selected-color" aria-live="polite" aria-atomic="true">{color.name}</p>
    <button type="button" className="want-bag" onClick={() => setContactOpen(true)} aria-haspopup="dialog">ХОЧУ ТАКУЮ!</button>
    <ContactSheet open={contactOpen} onClose={() => setContactOpen(false)} color={color.name} />
  </section>;
}
















