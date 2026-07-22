import React, { useState, useEffect, useRef } from 'react';
import { playClickSound, playResetSound } from '../utils/audio';
import { LineChart, BarChart3, Sliders, RefreshCw, Trash2, ShieldAlert } from 'lucide-react';

interface Point {
  x: number; // 0 to 100 representing percentage on canvas
  y: number; // 0 to 100 representing percentage on canvas
}

export function LineSegmentRegressor() {
  const [points, setPoints] = useState<Point[]>([
    { x: 15, y: 80 },
    { x: 30, y: 65 },
    { x: 45, y: 55 },
    { x: 60, y: 35 },
    { x: 75, y: 25 },
    { x: 85, y: 15 }
  ]);
  const [biasCorrection, setBiasCorrection] = useState<number>(0); // -40 to 40 offset
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Stats computed from points + correction
  const [stats, setStats] = useState({
    slope: 0,
    intercept: 0,
    mse: 0,
    r2: 0,
    correlation: 0
  });

  const clearPoints = () => {
    playResetSound();
    setPoints([]);
    setBiasCorrection(0);
  };

  const seedLinearData = () => {
    playClickSound();
    setBiasCorrection(0);
    const newPoints: Point[] = [];
    const baseSlope = -0.7; // downwards because canvas Y=0 is top
    const baseIntercept = 85;
    for (let i = 1; i <= 6; i++) {
      const x = 10 + i * 12;
      const noise = (Math.random() * 12 - 6);
      const y = Math.max(10, Math.min(90, baseSlope * x + baseIntercept + noise));
      newPoints.push({ x, y });
    }
    setPoints(newPoints);
  };

  const seedCurvedData = () => {
    playClickSound();
    setBiasCorrection(0);
    const newPoints: Point[] = [];
    for (let i = 1; i <= 7; i++) {
      const x = 10 + i * 11;
      // Quadratic curve: (x-50)^2 / 35 + 20
      const y = Math.max(10, Math.min(90, Math.pow(x - 50, 2) / 35 + 20 + (Math.random() * 10 - 5)));
      newPoints.push({ x, y });
    }
    setPoints(newPoints);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    playClickSound();
    setPoints(prev => [...prev, { x, y }]);
  };

  // Math Calculations for Least Squares Regression + Bias Correction
  useEffect(() => {
    if (points.length < 2) {
      setStats({ slope: 0, intercept: 0, mse: 0, r2: 0, correlation: 0 });
      return;
    }

    let sumX = 0;
    let sumY = 0;
    let sumXX = 0;
    let sumYY = 0;
    let sumXY = 0;
    const n = points.length;

    points.forEach(p => {
      sumX += p.x;
      sumY += p.y;
      sumXX += p.x * p.x;
      sumYY += p.y * p.y;
      sumXY += p.x * p.y;
    });

    const meanX = sumX / n;
    const meanY = sumY / n;

    // Standard linear formulas
    const num = sumXY - (sumX * sumY) / n;
    const den = sumXX - (sumX * sumX) / n;

    const slope = den === 0 ? 0 : num / den;
    // Base intercept + manual predictive user-correction bias shift
    const baseIntercept = meanY - slope * meanX;
    const intercept = baseIntercept + biasCorrection;

    // Compute residual error (MSE) and Coefficient of determination (R2)
    let totalSqError = 0;
    let totalVarY = 0;

    points.forEach(p => {
      const predictedY = slope * p.x + intercept;
      const residual = p.y - predictedY;
      totalSqError += residual * residual;

      const deviationY = p.y - meanY;
      totalVarY += deviationY * deviationY;
    });

    const mse = totalSqError / n;
    const r2 = totalVarY === 0 ? 0 : Math.max(0, 1 - (totalSqError / totalVarY));

    // Simple correlation R
    const rNum = n * sumXY - sumX * sumY;
    const rDen = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
    const correlation = rDen === 0 ? 0 : rNum / rDen;

    setStats({
      slope,
      intercept,
      mse,
      r2,
      correlation
    });

  }, [points, biasCorrection]);

  // Render canvas elements
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clean canvas with deep grid background
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0, 0, width, height);

    // Draw coordinate grids
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    const gridSize = 30;
    for (let x = gridSize; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = gridSize; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(0, width);
      ctx.stroke();
    }

    // Draw main axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(35, 0); ctx.lineTo(35, height); // Y Axis
    ctx.moveTo(0, height - 35); ctx.lineTo(width, height - 35); // X Axis
    ctx.stroke();

    // Render points
    points.forEach((p, idx) => {
      const cx = (p.x / 100) * width;
      const cy = (p.y / 100) * height;

      // Draw point dot
      ctx.fillStyle = '#818cf8'; // indigo-400
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();

      // Ripple halo around points
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Render prediction trendline segment & error projections (residuals)
    if (points.length >= 2) {
      const getRealCoords = (pX: number) => {
        const pY = stats.slope * pX + stats.intercept;
        return {
          rx: (pX / 100) * width,
          ry: (pY / 100) * height
        };
      };

      // Draw dashed residual lines (errors) first in crimson red
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.55)'; // red-500
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1.2;

      points.forEach(p => {
        const cx = (p.x / 100) * width;
        const cy = (p.y / 100) * height;
        const predY = stats.slope * p.x + stats.intercept;
        const py = (predY / 100) * height;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, py);
        ctx.stroke();
      });

      // Draw prediction trendline segment (solid Indigo or emerald if correction is zero)
      ctx.setLineDash([]); // clear dash
      ctx.lineWidth = 3;
      
      // Determine trendline color based on correction status
      ctx.strokeStyle = biasCorrection === 0 ? '#34d399' : '#a78bfa'; // Emerald-400 (base model) or Violet-400 (calibrated)

      const start = getRealCoords(0);
      const end = getRealCoords(100);

      ctx.beginPath();
      ctx.moveTo(start.rx, start.ry);
      ctx.lineTo(end.rx, end.ry);
      ctx.stroke();
    }

  }, [points, stats, biasCorrection]);

  return (
    <div id="regression-card" className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm text-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LineChart className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-black uppercase tracking-widest text-slate-800">Prediction Correction Segment Board</span>
        </div>
        <span className="px-2 py-0.5 text-[8.5px] font-mono font-black bg-emerald-50 text-emerald-600 border border-emerald-100 rounded">
          Linear Least Squares
        </span>
      </div>

      <p className="text-[10px] text-slate-500 leading-normal leading-relaxed">
        Plot dynamic data coordinates to compute standard regression segments in real-time. Use the **Bias Correction handle** to slide, shift, and adjust offsets, watching error residuals (red lines) adjust dynamically.
      </p>

      {/* SEED CONTROLLERS & DATA ACTIONS */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={seedLinearData}
          className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg text-[9px] font-bold uppercase transition flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3 text-indigo-600 animate-spin-slow" />
          <span>Seed Linear Points</span>
        </button>
        <button
          onClick={seedCurvedData}
          className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg text-[9px] font-bold uppercase transition flex items-center gap-1 cursor-pointer"
        >
          <BarChart3 className="w-3 h-3 text-emerald-600" />
          <span>Seed Curved Points</span>
        </button>
        <button
          onClick={clearPoints}
          disabled={points.length === 0}
          className="px-2.5 py-1.5 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-400 hover:text-rose-600 rounded-lg text-[9px] font-bold uppercase transition flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear Canvas</span>
        </button>
      </div>

      {/* DRAWING WORKSPACE CANVAS */}
      <div className="flex flex-col items-center justify-center space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-200">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={340}
            height={180}
            onClick={handleCanvasClick}
            className="rounded-lg border border-slate-900 cursor-crosshair bg-slate-950 shadow-inner"
          />
          {points.length < 2 && (
            <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center text-center p-4 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-indigo-500 mb-1.5 animate-bounce" />
              <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest block">Plot At Least 2 Coordinates</span>
              <p className="text-[9px] text-slate-500 max-w-[200px] mt-0.5">Click directly inside the grid above to drop data points or click a Seed button.</p>
            </div>
          )}
        </div>
        <span className="text-[9.5px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
          Interactive Canvas: Click to Plot Coordinates
        </span>
      </div>

      {/* PREDICTIVE BIAS CORRECTION SLIDER */}
      <div className="bg-slate-50 border border-slate-200/60 p-3.5 rounded-xl space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[9px] font-extrabold uppercase tracking-widest text-slate-450 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-650" /> Manual Bias Correction Offset
          </label>
          <span className={`px-1.5 py-0.5 font-mono text-[9px] font-black rounded ${biasCorrection === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}>
            Offset: {biasCorrection > 0 ? `+${biasCorrection}` : biasCorrection}
          </span>
        </div>

        <input
          type="range"
          min={-35}
          max={35}
          step={1}
          value={biasCorrection}
          onChange={(e) => setBiasCorrection(Number(e.target.value))}
          disabled={points.length < 2}
          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed"
        />

        <p className="text-[8.5px] text-slate-400 font-semibold">
          *Systematic corrections calibrate predictions against known environment skew without altering base model coefficients.
        </p>
      </div>

      {/* METRICS RESULTS FEEDBACK */}
      {points.length >= 2 && (
        <div className="grid grid-cols-2 gap-2 text-[9px] font-mono animate-fadeIn">
          <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg">
            <span className="text-slate-400 block font-bold">MEAN SQUARED ERROR (MSE)</span>
            <span className={`font-black block mt-0.5 text-xs ${stats.mse < 80 ? 'text-emerald-600' : stats.mse < 300 ? 'text-amber-600' : 'text-rose-600'}`}>
              {stats.mse.toFixed(1)}
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg">
            <span className="text-slate-400 block font-bold">DETERMINATION (R²)</span>
            <span className="text-indigo-650 font-black block mt-0.5 text-xs">
              {(stats.r2 * 100).toFixed(1)}%
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg">
            <span className="text-slate-400 block font-bold">MODEL SLOPE (M)</span>
            <span className="text-slate-700 font-black block mt-0.5 text-[10px]">
              {stats.slope.toFixed(3)}
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg">
            <span className="text-slate-400 block font-bold">CORRELATION FACTOR (R)</span>
            <span className="text-slate-700 font-black block mt-0.5 text-[10px]">
              {stats.correlation.toFixed(3)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
