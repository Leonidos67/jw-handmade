import React, { useEffect, useRef } from 'react';
import './ContactSheet.css';

export default function ContactSheet({ open, onClose, color }) {
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open]);
  const message = encodeURIComponent(`Здравствуйте! Хочу такую сумку в цвете «${color}».`);
  return <dialog ref={dialogRef} className="contact-sheet" aria-labelledby="contact-sheet-title"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="contact-sheet-card">
      <div className="contact-sheet-grip" aria-hidden="true"
        onPointerDown={event => { touchStart.current = event.clientY; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerUp={event => { if (touchStart.current !== null && event.clientY - touchStart.current > 65) onClose(); touchStart.current = null; }}
        onPointerCancel={() => { touchStart.current = null; }}><span/></div>
      <h2 id="contact-sheet-title">Напиши <em>мне</em></h2>
      <p className="contact-sheet-copy">Обсудим твою сумку в удобном мессенджере.</p>
      <div className="contact-sheet-links">
        <a href={`https://api.whatsapp.com/send?phone=79107621000&text=${message}`} target="_blank" rel="noreferrer"><span>WhatsApp</span><small>+7 910 762-10-00</small></a>
        <a href="https://t.me/UliaKhar" target="_blank" rel="noreferrer"><span>Telegram</span><small>@UliaKhar</small></a>
        <a href="https://www.instagram.com/direct/t/17842636913277055/" target="_blank" rel="noreferrer"><span>Instagram</span><small>Написать в Direct</small></a>
      </div>
    </div>
  </dialog>;
}

