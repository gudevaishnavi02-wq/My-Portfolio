export interface ThemeStyle {
  id: string;
  name: string;
  icon: string;
  bg: string;
  panelBg: string;
  panelBgAlt: string;
  border: string;
  accent: string;
  accentHover: string;
  text: string;
  subtext: string;
  terminalBg: string;
  terminalText: string;
  badge: string;
  wishlist: string;
  applied: string;
  interviewing: string;
  offer: string;
  rejected: string;
}

export const themes: Record<'obsidian' | 'cyberpunk' | 'forest' | 'retro', ThemeStyle> = {
  obsidian: {
    id: 'obsidian',
    name: 'Classic Obsidian',
    icon: '🔮',
    bg: 'bg-slate-950 text-slate-100',
    panelBg: 'bg-slate-900/90 border-slate-800',
    panelBgAlt: 'bg-slate-950',
    border: 'border-slate-850',
    accent: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/30',
    accentHover: 'hover:bg-indigo-500',
    text: 'text-slate-100',
    subtext: 'text-slate-400',
    terminalBg: 'bg-slate-950 border-slate-850',
    terminalText: 'text-slate-300',
    badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    wishlist: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    applied: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    interviewing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    offer: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    icon: '⚡',
    bg: 'bg-zinc-950 text-rose-50',
    panelBg: 'bg-purple-950/20 border-fuchsia-900/40',
    panelBgAlt: 'bg-black/40',
    border: 'border-fuchsia-950/60',
    accent: 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white shadow-fuchsia-900/50',
    accentHover: 'hover:bg-fuchsia-500',
    text: 'text-rose-100',
    subtext: 'text-fuchsia-300/60',
    terminalBg: 'bg-zinc-950 border-fuchsia-900/30',
    terminalText: 'text-cyan-400',
    badge: 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20',
    wishlist: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    applied: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
    interviewing: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    offer: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    rejected: 'bg-rose-500/20 text-rose-300 border-rose-500/30'
  },
  forest: {
    id: 'forest',
    name: 'Forest Sage',
    icon: '🌿',
    bg: 'bg-stone-950 text-stone-100',
    panelBg: 'bg-stone-900 border-emerald-950/40',
    panelBgAlt: 'bg-stone-950/70',
    border: 'border-stone-800',
    accent: 'bg-emerald-700 hover:bg-emerald-600 text-stone-100 shadow-emerald-950/50',
    accentHover: 'hover:bg-emerald-600',
    text: 'text-stone-100',
    subtext: 'text-stone-400',
    terminalBg: 'bg-stone-950 border-emerald-950/30',
    terminalText: 'text-stone-300',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    wishlist: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
    applied: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    interviewing: 'bg-amber-600/20 text-amber-400 border-amber-500/20',
    offer: 'bg-lime-600/20 text-lime-400 border-lime-500/20',
    rejected: 'bg-stone-700/35 text-stone-400 border-stone-600/20'
  },
  retro: {
    id: 'retro',
    name: 'Retro Terminal',
    icon: '💾',
    bg: 'bg-zinc-950 text-green-400 font-mono',
    panelBg: 'bg-black border-green-900/60',
    panelBgAlt: 'bg-zinc-950',
    border: 'border-green-900/40',
    accent: 'bg-green-700 hover:bg-green-600 text-black font-bold uppercase tracking-wide',
    accentHover: 'hover:bg-green-600',
    text: 'text-green-400',
    subtext: 'text-green-600',
    terminalBg: 'bg-black border-green-950',
    terminalText: 'text-green-400',
    badge: 'bg-green-950/60 text-green-400 border-green-900/60',
    wishlist: 'bg-black text-green-500 border border-green-900/60',
    applied: 'bg-green-950/40 text-green-400 border border-green-800/80',
    interviewing: 'bg-green-900/25 text-green-300 border border-green-700/60',
    offer: 'bg-green-400 text-black border border-green-400 font-extrabold',
    rejected: 'bg-black text-red-500 border border-red-900'
  }
};
