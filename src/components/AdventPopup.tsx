import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronDown } from './icons';

const ADVENT_START = '2026-11-29';
const ADVENT_END = '2026-12-24';
const HIDE_KEY = 'advent-popup-hidden-on';

const POEM_TITLE = '너를 기다리는 동안';
const POEM_AUTHOR = '황지우';
const POEM_TEXT = `네가 오기로 한 그 자리에
내가 미리 가 너를 기다리는 동안
다가오는 모든 발자국은
내 가슴에 쿵쿵거린다
바스락거리는 나뭇잎 하나도 다 내게 온다
기다려본 적이 있는 사람은 안다
세상에서 기다리는 일처럼 가슴 애리는 일 있을까
네가 오기로 한 그 자리, 내가 미리 와 있는 이곳에서
문을 열고 들어오는 모든 사람이
너였다가
너였다가, 너일 것이었다가
다시 문이 닫힌다

사랑하는 이여
오지 않는 너를 기다리며
마침내 나는 너에게 간다
아주 먼 데서 나는 너에게 가고
아주 오랜 세월을 다하여 너는 지금 오고 있다
아주 먼 데서 지금도 천천히 오고 있는 너를…
너를 기다리는 동안 나도 가고 있다
남들이 열고 들어오는 문을 통해
내 가슴에 쿵쿵거리는 모든 발자국 따라
너를 기다리는 동안 나는 너에게 가고 있다.`;

const CANDLES = [
  { color: '#7e22ce', height: 84 },
  { color: '#c4b5fd', height: 96 },
  { color: '#f9a8d4', height: 108 },
  { color: '#f8fafc', height: 120 },
];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const CandleScene: React.FC = () => (
  <svg viewBox="0 0 400 230" className="w-full h-auto block" aria-hidden="true">
    <defs>
      <radialGradient id="advent-glow">
        <stop offset="0%" stopColor="#fde68a" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="advent-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="55%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <linearGradient id="advent-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
        <stop offset="45%" stopColor="#fff" stopOpacity="0" />
        <stop offset="100%" stopColor="#000" stopOpacity="0.25" />
      </linearGradient>
    </defs>

    <ellipse cx="200" cy="150" rx="190" ry="110" fill="url(#advent-glow)" />

    {CANDLES.map((c, i) => {
      const x = 95 + i * 70;
      const top = 205 - c.height;
      return (
        <g key={c.color}>
          <circle cx={x} cy={top - 18} r="34" fill="url(#advent-glow)" />
          <rect x={x - 17} y={top} width="34" height={c.height} rx="4" fill={c.color} stroke="#cbd5e1" strokeWidth="1" />
          <rect x={x - 17} y={top} width="34" height={c.height} rx="4" fill="url(#advent-shade)" />
          <line x1={x} y1={top} x2={x} y2={top - 7} stroke="#1f2937" strokeWidth="2" strokeLinecap="round" />
          <path
            className="advent-flame"
            style={{ animationDelay: `${i * -0.45}s` }}
            d={`M${x},${top - 34} C${x + 9},${top - 20} ${x + 9},${top - 8} ${x},${top - 6} C${x - 9},${top - 8} ${x - 9},${top - 20} ${x},${top - 34} Z`}
            fill="url(#advent-flame)"
          />
        </g>
      );
    })}

    {Array.from({ length: 15 }, (_, i) => {
      const x = 30 + i * 24;
      return (
        <g key={i}>
          <ellipse cx={x} cy="212" rx="20" ry="9" fill={i % 2 ? '#166534' : '#15803d'} transform={`rotate(${i % 2 ? 12 : -12} ${x} 212)`} />
          {i % 3 === 1 && <circle cx={x + 6} cy="206" r="3.5" fill="#dc2626" />}
        </g>
      );
    })}
  </svg>
);

export const AdventPopup: React.FC = () => {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t = today();
    if (t < ADVENT_START || t > ADVENT_END) return;
    try {
      if (localStorage.getItem(HIDE_KEY) === t) return;
    } catch {}
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  const hideToday = () => {
    try {
      localStorage.setItem(HIDE_KEY, today());
    } catch {}
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="advent-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[90vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl bg-white text-slate-800 border border-slate-200"
      >
        <button
          ref={closeRef}
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-white transition-colors cursor-pointer"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="relative pt-16 bg-gradient-to-b from-violet-100 via-violet-50 to-white">
            <CandleScene />
            <div className="absolute inset-x-0 top-0 pt-5 text-center">
              <p className="text-xs tracking-[0.3em] text-violet-500">ADVENT</p>
              <h2 id="advent-title" className="text-2xl font-bold mt-1 text-slate-900">대림절</h2>
            </div>
          </div>

          <div className="px-6 pb-6 space-y-6 text-left">
            <div className="space-y-2 text-sm leading-relaxed text-slate-600 break-keep">
              <p className="text-violet-700 font-semibold">2026년 11월 29일(주일) ~ 12월 24일</p>
              <p>
                대림절은 아기 예수님의 오심을 기억하고, 다시 오실 주님을 소망하며 기다리는 절기입니다.
                성탄을 앞둔 네 번의 주일 동안 대림초를 하나씩 밝히며 주님 맞을 준비를 합니다.
              </p>
              <p>하늘소리교회가 기다림의 이 계절을 여러분과 함께합니다.</p>
            </div>

            <details className="group border-t border-slate-200 pt-5">
              <summary className="flex items-center justify-between gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-xl bg-violet-50 border border-violet-100 px-4 py-3 hover:bg-violet-100 transition-colors">
                <span className="text-base font-bold text-slate-900">대림절을 위한 시 읽기</span>
                <ChevronDown className="w-4 h-4 text-violet-700 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-5 px-1 space-y-4">
                <p className="text-base font-bold text-slate-900">
                  {POEM_TITLE} <span className="text-sm font-normal text-slate-500 ml-1">{POEM_AUTHOR}</span>
                </p>
                <p className="text-sm leading-loose text-slate-700 whitespace-pre-line break-keep">{POEM_TEXT}</p>
              </div>
            </details>
          </div>
        </div>

        <div className="flex border-t border-slate-200 text-sm shrink-0">
          <button onClick={hideToday} className="flex-1 py-3 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer">
            오늘 하루 보지 않기
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex-1 py-3 border-l border-slate-200 font-semibold text-sky-600 hover:text-sky-700 transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
