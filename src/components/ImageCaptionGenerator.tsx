import React, { useState } from 'react';
import { playClickSound, playSuccessSound } from '../utils/audio';
import { Camera, Image as ImageIcon, Eye, Play, Sparkles, Sliders } from 'lucide-react';

interface MockImage {
  id: string;
  url: string;
  title: string;
  caption: string;
  tags: string[];
  bleuScore: number;
  attentionBoxes: { word: string; x: number; y: number; w: number; h: number; label: string }[];
}

const MOCK_IMAGES: MockImage[] = [
  {
    id: 'img-1',
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    title: 'Developer Workspace',
    caption: 'A professional workspace showing a hot mug of coffee next to a laptop displaying code, arranged on a rustic wooden desk with warm focused ambient lighting.',
    tags: ['Laptop', 'Coffee Mug', 'Source Code', 'Workspace', 'Wooden Desk'],
    bleuScore: 0.724,
    attentionBoxes: [
      { word: 'laptop', x: 20, y: 15, w: 60, h: 60, label: 'ResNet50: Laptop (97%)' },
      { word: 'coffee', x: 70, y: 50, w: 22, h: 35, label: 'ResNet50: Coffee Mug (92%)' },
      { word: 'desk', x: 5, y: 40, w: 90, h: 55, label: 'ResNet50: Wooden Surface (85%)' }
    ]
  },
  {
    id: 'img-2',
    url: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    title: 'Clean Server Rack',
    caption: 'A server farm interior detailing stacked cloud server units with illuminated blinking network ethernet ports and tidy cooling blue neon server wires.',
    tags: ['Server Rack', 'Blinking LED', 'Network Wires', 'Datacenter', 'Cloud Stack'],
    bleuScore: 0.691,
    attentionBoxes: [
      { word: 'server', x: 10, y: 10, w: 80, h: 75, label: 'ResNet50: Cloud Stack (99%)' },
      { word: 'wires', x: 35, y: 20, w: 30, h: 60, label: 'ResNet50: Network Patch Cables (94%)' },
      { word: 'led', x: 15, y: 35, w: 12, h: 12, label: 'ResNet50: Blinking LED Indicator (89%)' }
    ]
  },
  {
    id: 'img-3',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    title: 'Data Analytics Screen',
    caption: 'An office worker analyzing a large wall display showing detailed financial statistics charts, trendline curves, and database telemetry dashboards.',
    tags: ['Statistics Chart', 'Bento Display', 'Trendline', 'Telemetry', 'Database Ledger'],
    bleuScore: 0.748,
    attentionBoxes: [
      { word: 'chart', x: 15, y: 10, w: 70, h: 50, label: 'ResNet50: Line Graph (96%)' },
      { word: 'worker', x: 40, y: 35, w: 45, h: 60, label: 'ResNet50: Person Analyzer (90%)' },
      { word: 'display', x: 5, y: 5, w: 90, h: 80, label: 'ResNet50: Multi-metric Wall (88%)' }
    ]
  }
];

export function ImageCaptionGenerator() {
  const [selectedImg, setSelectedImg] = useState<MockImage>(MOCK_IMAGES[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [showCaption, setShowCaption] = useState(true);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const steps = [
    'Parsing image pixels to tensor (shape: [3, 224, 224])...',
    'Extracting ResNet50 convolutional feature maps (vector dim: [2048])...',
    'Mapping spatial coordinates via linear attention projection...',
    'Feeding vector sequence to LSTM cell for token prediction...',
    'Refining BLEU-4 scoring via Beam Search (K=5)...'
  ];

  const handleStartAnalysis = () => {
    playClickSound();
    setIsAnalyzing(true);
    setAnalysisStep(0);
    setShowCaption(false);

    let stepCounter = 0;
    const interval = setInterval(() => {
      stepCounter++;
      if (stepCounter < steps.length) {
        setAnalysisStep(stepCounter);
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
        setShowCaption(true);
        playSuccessSound();
      }
    }, 900);
  };

  const handleImageSelect = (img: MockImage) => {
    playClickSound();
    setSelectedImg(img);
    setUploadedImage(null);
    setShowCaption(true);
    setHoveredWord(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      playClickSound();
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setUploadedImage(uploadEvent.target.result as string);
          // Create temporary custom image object
          setSelectedImg({
            id: 'custom',
            url: uploadEvent.target.result as string,
            title: 'Uploaded Image',
            caption: 'A custom user-provided image being parsed with generic computer vision classification tags and descriptive sentences.',
            tags: ['User Object', 'Visual Artifact', 'Custom Stream'],
            bleuScore: 0.612,
            attentionBoxes: [
              { word: 'user', x: 20, y: 20, w: 60, h: 60, label: 'ResNet50: Central Subject (80%)' }
            ]
          });
          setShowCaption(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div id="image-caption-card" className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm text-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-black uppercase tracking-widest text-slate-800">Image Caption Generator</span>
        </div>
        <span className="px-2 py-0.5 text-[8.5px] font-mono font-black bg-indigo-50 text-indigo-600 border border-indigo-100 rounded">
          CNN + LSTM Attention
        </span>
      </div>

      <p className="text-[10px] text-slate-500 leading-normal leading-relaxed">
        Integrates a Deep Learning pipeline. Extracts key visual feature vectors from image zones via ResNet50, then feeds them into an LSTM networks sequence modeling layer to yield coherent, detailed captions.
      </p>

      {/* GALLERY SELECTION TABS */}
      <div className="grid grid-cols-4 gap-2">
        {MOCK_IMAGES.map((img) => (
          <button
            key={img.id}
            onClick={() => handleImageSelect(img)}
            className={`relative aspect-video rounded-lg overflow-hidden border transition active:scale-95 cursor-pointer group ${
              selectedImg.id === img.id && !uploadedImage ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500' : 'border-slate-200 hover:border-slate-350'
            }`}
          >
            <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/45 flex items-end p-1">
              <span className="text-[8px] font-bold text-white truncate block w-full">{img.title}</span>
            </div>
          </button>
        ))}

        {/* FILE UPLOAD BUTTON */}
        <label className="aspect-video rounded-lg border border-dashed border-slate-200 hover:border-slate-400 bg-slate-50 flex flex-col items-center justify-center cursor-pointer group active:scale-95 transition-all">
          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          <Sparkles className="w-4 h-4 text-slate-450 group-hover:text-indigo-600 transition" />
          <span className="text-[8px] font-extrabold uppercase tracking-wide text-slate-450 group-hover:text-slate-700 mt-1">Upload</span>
        </label>
      </div>

      {/* CORE CANVAS STAGE & ATTENTION BOUNDS */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-950 flex items-center justify-center">
        <img 
          src={selectedImg.url} 
          alt="Analysis Stage" 
          className="w-full h-full object-cover opacity-85" 
          referrerPolicy="no-referrer"
        />

        {/* Dynamic Attention Rectangles based on hovered word */}
        {showCaption && selectedImg.attentionBoxes.map((box) => {
          const isCurrent = hoveredWord === box.word;
          return (
            <div
              key={box.word}
              style={{
                left: `${box.x}%`,
                top: `${box.y}%`,
                width: `${box.w}%`,
                height: `${box.h}%`,
              }}
              className={`absolute border-2 transition-all duration-300 rounded-lg ${
                isCurrent 
                  ? 'border-indigo-400 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-20' 
                  : 'border-transparent bg-transparent pointer-events-none'
              }`}
            >
              {isCurrent && (
                <span className="absolute -top-6 left-0 bg-indigo-600 text-white font-mono text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap uppercase tracking-wider">
                  {box.label}
                </span>
              )}
            </div>
          );
        })}

        {/* Analyzing Overlay Loading State */}
        {isAnalyzing && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 space-y-4 animate-fadeIn">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-20"></span>
              <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"></div>
            </div>
            
            <div className="text-center space-y-1.5 max-w-xs">
              <span className="text-[9px] font-mono font-extrabold text-indigo-400 uppercase tracking-widest block">
                LSTM Attention Decoder Core
              </span>
              <p className="text-[10px] font-mono text-slate-300 leading-normal">
                {steps[analysisStep]}
              </p>
            </div>
            
            <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-950">
              <div 
                className="bg-indigo-500 h-full transition-all duration-500"
                style={{ width: `${((analysisStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Idle Start Prompt */}
        {!isAnalyzing && !showCaption && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-4">
            <button
              onClick={handleStartAnalysis}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 border border-indigo-450/20 text-white font-black text-xs uppercase tracking-widest rounded-xl transition active:scale-95 flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/20"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Inference Caption Core</span>
            </button>
          </div>
        )}
      </div>

      {/* THE GENERATED CAPTION NARRATIVE */}
      {showCaption && (
        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-3.5 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-slate-450 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-indigo-550" /> Model Caption Inference
            </span>
            <div className="flex items-center gap-2 text-[9px] font-mono font-semibold">
              <span className="text-slate-400">BLEU-4 Score:</span>
              <span className="text-emerald-600 font-bold">{selectedImg.bleuScore}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-800 leading-relaxed leading-normal bg-white p-2.5 rounded-lg border border-slate-200/60 font-semibold">
            "{selectedImg.caption}"
          </p>

          {/* Interactive Words Map Hover tips */}
          {selectedImg.attentionBoxes.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-450 block">
                Visual Attention Word Mapping (Hover to inspect attention map):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedImg.attentionBoxes.map((box) => (
                  <button
                    key={box.word}
                    onMouseEnter={() => setHoveredWord(box.word)}
                    onMouseLeave={() => setHoveredWord(null)}
                    className={`px-2 py-1 rounded-md text-[9px] font-mono font-extrabold border transition-all cursor-pointer
                      ${hoveredWord === box.word 
                        ? 'bg-indigo-50 border-indigo-400 text-indigo-700' 
                        : 'bg-white border-slate-200 text-slate-500 hover:text-slate-850 hover:border-slate-350'}`}
                  >
                    🔍 {box.word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BOTTOM FEATURE LIST */}
      <div className="grid grid-cols-3 gap-2 text-[9px] font-mono text-slate-400 pt-2 border-t border-slate-200/55">
        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
          <span className="text-slate-400 block uppercase font-bold text-[8px]">Vision Enc</span>
          <span className="text-slate-700 mt-0.5 block truncate font-bold">ResNet50 CNN</span>
        </div>
        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
          <span className="text-slate-400 block uppercase font-bold text-[8px]">NLP Dec</span>
          <span className="text-slate-700 mt-0.5 block truncate font-bold">LSTM Attention</span>
        </div>
        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
          <span className="text-slate-400 block uppercase font-bold text-[8px]">Search depth</span>
          <span className="text-slate-700 mt-0.5 block truncate font-bold">Beam K=5</span>
        </div>
      </div>
    </div>
  );
}
