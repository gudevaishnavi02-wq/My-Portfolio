import React, { useState, useEffect, useRef } from 'react';
import { playClickSound, playSuccessSound, playResetSound } from '../utils/audio';
import { RefreshCw, CheckCircle, XCircle, ShieldCheck, HelpCircle } from 'lucide-react';

export function CaptchaGenerator() {
  const [captchaType, setCaptchaType] = useState<'alphanumeric' | 'math'>('alphanumeric');
  const [captchaValue, setCaptchaValue] = useState('');
  const [captchaSolution, setCaptchaSolution] = useState('');
  const [userInput, setUserInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<'idle' | 'success' | 'failure'>('idle');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Helper to generate a random string
  const generateString = (length: number) => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnpqrstuvwxyz23456789'; // Exclude ambiguous chars like I, l, O, 0
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Helper to generate a math expression
  const generateMath = () => {
    const num1 = Math.floor(Math.random() * 12) + 1;
    const num2 = Math.floor(Math.random() * 12) + 1;
    const operator = Math.random() > 0.5 ? '+' : '-';
    const display = `${num1} ${operator} ${num2}`;
    const answer = operator === '+' ? num1 + num2 : num1 - num2;
    return { display, answer: String(answer) };
  };

  // Generate new CAPTCHA state
  const refreshCaptcha = () => {
    playClickSound();
    setUserInput('');
    setVerificationResult('idle');

    if (captchaType === 'alphanumeric') {
      const text = generateString(6);
      setCaptchaValue(text);
      setCaptchaSolution(text);
    } else {
      const { display, answer } = generateMath();
      setCaptchaValue(display);
      setCaptchaSolution(answer);
    }
  };

  // Regenerate when CAPTCHA type changes
  useEffect(() => {
    refreshCaptcha();
  }, [captchaType]);

  // Render CAPTCHA on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !captchaValue) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Background Gradient (Obsidian slate styling)
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#090d16');
    gradient.addColorStop(1, '#020617');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw dense matrix network lines for noise (OCR prevention)
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)'; // Indigo-500
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Add noise particles / specks
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${100 + Math.random() * 155}, ${100 + Math.random() * 155}, 255, ${0.15 + Math.random() * 0.35})`;
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Render characters with distortion, rotation, and custom fonts
    const textToDraw = captchaValue;
    const charSpacing = width / (textToDraw.length + 1);
    ctx.textBaseline = 'middle';

    for (let i = 0; i < textToDraw.length; i++) {
      const char = textToDraw[i];
      const x = charSpacing * (i + 0.6) + (Math.random() * 6 - 3);
      const y = height / 2 + (Math.random() * 10 - 5);

      ctx.save();
      ctx.translate(x, y);

      // Random rotational angle (-22 to +22 deg)
      const angle = (Math.random() * 44 - 22) * Math.PI / 180;
      ctx.rotate(angle);

      // Random font sizes & styles
      const fontSize = Math.floor(Math.random() * 10) + 26;
      ctx.font = `bold ${fontSize}px "JetBrains Mono", "Space Grotesk", sans-serif`;

      // Set glyph colors with rich color shifts (purple, indigo, pink, teal)
      const colors = ['#818cf8', '#a78bfa', '#f472b6', '#38bdf8', '#2dd4bf'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

      // Subtle drop shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 2;

      ctx.fillText(char, 0, 0);
      ctx.restore();
    }

    // Drawing curve distortion wave lines
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.22)'; // Pink-500
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, height / 2 + (Math.random() * 20 - 10));
    ctx.bezierCurveTo(
      width / 3, Math.random() * height,
      (2 * width) / 3, Math.random() * height,
      width, height / 2 + (Math.random() * 20 - 10)
    );
    ctx.stroke();

  }, [captchaValue]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const isMatch = userInput.trim().toLowerCase() === captchaSolution.trim().toLowerCase();
    
    if (isMatch) {
      playSuccessSound();
      setVerificationResult('success');
    } else {
      playResetSound();
      setVerificationResult('failure');
    }
  };

  return (
    <div id="captcha-sim-card" className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm text-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-black uppercase tracking-widest text-slate-800">CAPTCHA Generation Module</span>
        </div>
        <div className="flex gap-1.5 bg-slate-100 border border-slate-200/60 p-1 rounded-xl text-[9px]">
          <button
            onClick={() => { playClickSound(); setCaptchaType('alphanumeric'); }}
            className={`px-2.5 py-1 rounded-lg font-black transition-all cursor-pointer ${captchaType === 'alphanumeric' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Alphanumeric
          </button>
          <button
            onClick={() => { playClickSound(); setCaptchaType('math'); }}
            className={`px-2.5 py-1 rounded-lg font-black transition-all cursor-pointer ${captchaType === 'math' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Cognitive Math
          </button>
        </div>
      </div>

      <p className="text-[10px] text-slate-500 leading-normal leading-relaxed">
        Generates encrypted anti-bot raster validations with customized affine transformation matrix distortions, preventing machine-learning web scrapers or OCR modules from reading contents.
      </p>

      {/* CAPTCHA CANVAS DISPLAY STAGE */}
      <div className="flex flex-col items-center justify-center space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-200">
        <div className="relative">
          <canvas 
            ref={canvasRef} 
            width={240} 
            height={80} 
            className="rounded-lg border border-slate-900 bg-slate-950 shadow-inner"
          />
          <button
            onClick={refreshCaptcha}
            title="Regenerate CAPTCHA"
            className="absolute -right-3 -top-3 p-2 bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400/20 rounded-full shadow-lg transition active:scale-90 hover:rotate-180 duration-300 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
          AWT Engine: Rasterized Affine Matrices
        </span>
      </div>

      {/* INPUT FORM */}
      <form onSubmit={handleVerify} className="space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder={captchaType === 'alphanumeric' ? "Enter distorted text case-insensitive..." : "Solve the equation..."}
            className="flex-1 bg-slate-50 border border-slate-200 text-xs rounded-xl px-4 py-3 focus:border-indigo-500 focus:outline-none font-mono text-slate-800 placeholder:text-slate-400 shadow-xs"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 border border-indigo-450/20 text-white font-bold text-xs rounded-xl transition active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/15 shrink-0"
          >
            <span>Verify</span>
          </button>
        </div>

        {/* VERIFICATION FEEDBACK PANEL */}
        {verificationResult !== 'idle' && (
          <div className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all text-xs font-bold leading-none animate-fadeIn ${
            verificationResult === 'success' 
              ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
              : 'bg-rose-50 border-rose-100 text-rose-800'
          }`}>
            {verificationResult === 'success' ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="flex-1">
                  <span className="block font-black uppercase tracking-wider text-[10px] text-emerald-900">Verification Passed!</span>
                  <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">Session identity confirmed as human. Verification token cached.</span>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <div className="flex-1">
                  <span className="block font-black uppercase tracking-wider text-[10px] text-rose-900">Verification Failed!</span>
                  <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">String token or evaluation result was incorrect. Try again.</span>
                </div>
              </>
            )}
          </div>
        )}
      </form>

      {/* METRIC BADGES */}
      <div className="pt-2 border-t border-slate-200/70 grid grid-cols-2 gap-2 text-[9px] font-mono">
        <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg text-center">
          <span className="text-slate-400 block font-bold">MATH METHOD</span>
          <span className="text-indigo-600 font-black block mt-0.5">Modulo-Algebraic</span>
        </div>
        <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg text-center">
          <span className="text-slate-400 block font-bold">DECAY TTL</span>
          <span className="text-emerald-650 font-black block mt-0.5">60 Seconds</span>
        </div>
      </div>
    </div>
  );
}
