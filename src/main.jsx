import React, { useCallback, useState } from 'react';
import { createRoot } from 'react-dom/client';
import FlexCarousel from './components/FlexCarousel';
import FlowingMenu from './components/FlowingMenu';
import ColorStudio from './components/ColorStudio';
import GridMotion from './components/GridMotion';


import './style.css';

const items = Array.from({ length: 5 }, (_, index) => ({
  src: '/images/your-bag.png',
  alt: `Здесь будет твоя сумка. Карточка ${index + 1}`,
  title: 'Здесь будет твоя сумка.',
}));

const menuItems = [
  { text: 'Готовые сумки', marquee: 'Твоя уже здесь', image: '/images/your-bag.png' },
  { text: 'На заказ', marquee: 'По твоей идее', image: '/images/your-bag.png' },
  { text: 'Созданы вручную', marquee: 'Стежок за стежком', image: '/images/your-bag.png' },
  { text: 'С характером', marquee: 'Красота в деталях', image: '/images/your-bag.png' },
];
const workExamples = Array.from({ length: 28 }, () => ({ src: '/images/work-examples.png', alt: 'Твои примеры работы' }));



function App() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);


  return <div className="app" data-ready={ready}>
    <header className="header">
      <a className="brand" href="#" aria-label="JX handmade — главная"><span>J<span className="brand-divider">|</span>X</span><small>handmade</small></a>
      
      <div className="contact-group"><nav className="contact-links" aria-label="Социальные сети"><a href="https://api.whatsapp.com/send?phone=79107621000" target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp">WhatsApp</a><a href="https://t.me/UliaKhar" target="_blank" rel="noreferrer" aria-label="Telegram — @UliaKhar">Telegram</a><a href="https://www.instagram.com/direct/t/17842636913277055/" target="_blank" rel="noreferrer" aria-label="Написать в Instagram Direct">Instagram</a></nav></div>
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-heading"><span>Сумки</span><em>ручной работы</em></h1>
        </div>
        <div className="gallery" id="collection" aria-label="Галерея вдохновения">
          <FlexCarousel onReady={handleReady} initialScroll={3} items={items} preset="liquid" intro="fade" cardHeight={0.52} fit="portrait" gap={22} radius={4} bend={0.147} dispersion={0.12} captions={false} captureWheel={false} autoplay={false} interval={5} />
          {ready && <span className="drag-hint">Потяните, чтобы рассмотреть<svg className="drag-chevron" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg></span>}
        </div>

      </section>
      <section className="personal-section" aria-label="Готовые сумки и работа на заказ">
        <div className="personal-menu">
          <FlowingMenu items={menuItems} informational ariaLabel="О сумках и ручной работе" bgColor="#f6f5f2" textColor="#232220" marqueeBgColor="#dce0d4" marqueeTextColor="#30372d" borderColor="#d4d2cc" speed={45} align="left" followCursor={0.25} imageShape="rounded" intro={false} />
        </div>

      </section>
      <div className="showcase-transition">
        <section className="work-examples" aria-label="Примеры работ — движущаяся сетка">
        <GridMotion items={workExamples} theme="light" rows={4} aspectRatio={1.2} angle={-10} speed={18} gap={18} radius={8} parallax={0.3} spotlight={0.25} dim={0.08} fade={0.35} />
      </section>
        <ColorStudio />
      </div>
      
    </main>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);






















