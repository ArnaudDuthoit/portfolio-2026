'use client';

import { useState } from 'react';
import RetroWizard from './RetroWizard';

export default function RetroAd() {
  const [closed, setClosed]     = useState(false);
  const [minimized, setMin]     = useState(false);
  const [wizard, setWizard]     = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pos, setPos]           = useState({ x: 0, y: 0 });
  const [origin, setOrigin]     = useState({ mx: 0, my: 0, px: 0, py: 0 });

  if (closed) return null;

  const onMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    setOrigin({ mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y });
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setPos({ x: origin.px + e.clientX - origin.mx, y: origin.py + e.clientY - origin.my });
  };
  const onMouseUp = () => setDragging(false);

  return (
    <>
    <div className="hidden lg:block">
    <div
      className="fixed z-40 select-none"
      style={{
        bottom: '5.5rem',
        right: '1.5rem',
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: 210,
        fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
        filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.5))',
      }}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* ── Title bar ── */}
      <div
        className="flex items-center justify-between px-1.5 py-0.5 cursor-move"
        style={{ background: 'linear-gradient(to right, #000080, #1084d0)', userSelect: 'none' }}
        onMouseDown={onMouseDown}
      >
        <span className="text-white text-[0.6rem] font-bold tracking-wide flex items-center gap-1">
          🌐 Publicité
        </span>
        <div className="flex gap-0.5">
          <button
            onClick={() => setMin(p => !p)}
            className="w-3.5 h-3.5 bg-[#d4d0c8] text-black text-[0.5rem] font-black flex items-center justify-center leading-none hover:bg-[#000080] hover:text-white cursor-pointer"
            style={{ border: '1.5px outset #fff', lineHeight: 1 }}
          >_</button>
          <button
            onClick={() => setClosed(true)}
            className="w-3.5 h-3.5 bg-[#d4d0c8] text-black text-[0.55rem] font-black flex items-center justify-center leading-none hover:bg-red-600 hover:text-white cursor-pointer"
            style={{ border: '1.5px outset #fff' }}
          >✕</button>
        </div>
      </div>

      {/* ── Body ── */}
      {!minimized && (
        <div
          className="text-center overflow-hidden"
          style={{ background: '#ffff00', border: '2px inset #808080' }}
        >
          {/* Flashing top banner */}
          <div
            className="animate-blink text-[#ff0000] font-black text-[0.8rem] py-1 px-2"
            style={{ background: '#ff0000', color: '#ffff00', textShadow: '1px 1px 0 #000' }}
          >
            ⚡ ATTENTION ⚡
          </div>

          {/* Star burst */}
          <div className="animate-shake inline-block text-[2rem] mt-1">⭐</div>

          {/* Main message */}
          <div className="px-2 pb-1">
            <p className="text-[#000080] font-black text-[0.75rem] leading-tight">
              FÉLICITATIONS !
            </p>
            <p className="animate-rainbow font-black text-[0.85rem] leading-tight mt-0.5">
              Vous êtes le
            </p>
            <p
              className="font-black text-[1.4rem] leading-none my-0.5"
              style={{ color: '#ff0000', textShadow: '2px 2px 0 #000' }}
            >
              1.000.000<span className="text-[0.7rem]">ème</span>
            </p>
            <p className="text-[#000080] font-black text-[0.75rem] leading-tight">
              VISITEUR DU SITE !
            </p>
          </div>

          {/* Prize */}
          <div
            className="mx-2 my-1.5 py-1 px-1 text-[0.65rem] font-bold text-black leading-tight"
            style={{ background: '#00ff00', border: '2px dashed #ff0000' }}
          >
            🎁 GAGNEZ UN<br />
            <span className="text-[#000080] font-black">PC PENTIUM III</span><br />
            + WINAMP 2.0 !
          </div>

          {/* Fake progress bar */}
          <div className="mx-2 mb-1.5">
            <div className="text-[0.55rem] text-black text-left mb-0.5">Chargement du cadeau…</div>
            <div className="h-2.5 w-full" style={{ background: '#d4d0c8', border: '1px inset #808080' }}>
              <div
                className="h-full animate-flash"
                style={{ width: '73%', background: 'linear-gradient(to right, #000080, #1084d0)' }}
              />
            </div>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            onClick={() => setWizard(true)}
            className="animate-float mx-auto mb-2 block font-black text-[0.7rem] px-3 py-1 cursor-pointer hover:brightness-110 active:brightness-90"
            style={{
              background: 'linear-gradient(to bottom, #ff6600, #ff0000)',
              color: '#ffff00',
              border: '2px outset #fff',
              textShadow: '1px 1px 0 #000',
              boxShadow: '2px 2px 0 #000',
            }}
          >
            👉 CLIQUEZ ICI !!! 👈
          </button>

          {/* Fine print */}
          <div
            className="text-[0.45rem] text-[#808080] pb-1 px-2"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            *Offre valable jusqu&#39;au 31/12/1999. Connexion 56K requise.
          </div>
        </div>
      )}
    </div>
    </div>
    {wizard && <RetroWizard onClose={() => setWizard(false)} />}
    </>
  );
}
