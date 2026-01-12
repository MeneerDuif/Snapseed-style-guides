import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// --- Types ---
type Theme = 'newspaper' | 'amoled' | 'classic';

interface CurvePoint {
  x: number;
  y: number;
}

interface SnapseedSetting {
  tool: string;
  parameter: string;
  value: string;
  description: string;
  curvePoints?: CurvePoint[];
}

interface FilmRecipe {
  id: string;
  name: string;
  brand: 'kodak' | 'fuji' | 'ilford' | 'cine' | 'agfa' | 'lomo' | 'polaroid' | 'generic';
  reason: string;
  description: string;
  perceivedGear: string;
  recipe: SnapseedSetting[];
}

// --- Hardcoded Database of Recipes ---
const RECIPES: FilmRecipe[] = [
  {
    id: 'portra-400',
    name: 'Kodak Portra 400',
    brand: 'kodak',
    reason: 'Warm skin tones & pastel highlights. The gold standard for professional portraits.',
    description: 'A versatile, warm-leaning professional film stock with iconic color reproduction.',
    perceivedGear: 'Medium Format | 80mm f/2.8',
    recipe: [
      { tool: 'Tune Image', parameter: 'Brightness', value: '+15', description: 'Lift the exposure for an airy look.' },
      { tool: 'Tune Image', parameter: 'Ambiance', value: '+35', description: 'Recover shadows and soften highlights.' },
      { tool: 'Tune Image', parameter: 'Warmth', value: '+12', description: 'Add that characteristic Kodak gold.' },
      { tool: 'Curves', parameter: 'Tone Curve', value: 'S-Curve (Soft)', description: 'Gentle contrast roll-off.', curvePoints: [{x:0,y:0},{x:25,y:30},{x:50,y:50},{x:75,y:65},{x:100,y:95}] },
      { tool: 'Grainy Film', parameter: 'Grain Strength', value: '15 (Style L01)', description: 'Subtle professional grain.' }
    ]
  },
  {
    id: 'filmic-anamorphic',
    name: 'Filmic Anamorphic',
    brand: 'generic',
    reason: 'Cinematic wide-screen aesthetic. High dynamic range with horizontal lens characteristics.',
    description: 'Emulates the look of high-end anamorphic cinema lenses with blue streaks and soft blooms.',
    perceivedGear: 'Arri Alexa | Panavision Anamorphic',
    recipe: [
      { tool: 'Tune Image', parameter: 'Ambiance', value: '+40', description: 'Maximize the dynamic range for a digital cinema feel.' },
      { tool: 'Glamour Glow', parameter: 'Style 3', value: 'Glow: 25', description: 'Create a subtle bloom around light sources.' },
      { tool: 'Curves', parameter: 'Blue/Cyan Lift', value: 'Shadow Push', description: 'Add a cool horizontal streak bias to the shadows.', curvePoints: [{x:0,y:10},{x:50,y:50},{x:100,y:100}] },
      { tool: 'Vignette', parameter: 'Outer Brightness', value: '-35', description: 'Focus the viewer into the widescreen center.' }
    ]
  },
  {
    id: 'ultramax-400',
    name: 'Kodak Ultramax 400',
    brand: 'kodak',
    reason: 'Vibrant consumer colors. Great blues and yellows for travel and outdoor shots.',
    description: 'A popular high-speed color negative film known for its saturation and flexibility.',
    perceivedGear: '35mm SLR | 35mm f/2.8',
    recipe: [
      { tool: 'Tune Image', parameter: 'Saturation', value: '+22', description: 'Punch up the primary blues and yellows.' },
      { tool: 'Tune Image', parameter: 'Warmth', value: '+15', description: 'Kodak consumer-grade warmth.' },
      { tool: 'Grainy Film', parameter: 'Style L04', value: 'Grain: 45', description: 'A coarser, noticeable grain pattern.' },
      { tool: 'Curves', parameter: 'Consumer Punch', value: 'Contrast S', description: 'Classic 400-speed contrast.', curvePoints: [{x:0,y:0},{x:30,y:25},{x:70,y:75},{x:100,y:100}] }
    ]
  },
  {
    id: 'superia-400',
    name: 'Fujifilm Superia 400',
    brand: 'fuji',
    reason: 'The legendary "Fourth Color Layer" film. Incredible reds and punchy contrast.',
    description: 'A favorite everyday color negative film known for its versatility and vibrant palette.',
    perceivedGear: '35mm SLR | 50mm f/1.4',
    recipe: [
      { tool: 'Tune Image', parameter: 'Contrast', value: '+20', description: 'Capture the deep Fuji punch.' },
      { tool: 'Tune Image', parameter: 'Saturation', value: '+15', description: 'Vivid color reproduction.' },
      { tool: 'White Balance', parameter: 'Tint', value: '+10 (Green)', description: 'Classic Fuji green bias in mid-tones.' },
      { tool: 'Grainy Film', parameter: 'Style B03', value: 'Grain: 35', description: 'Balanced 400-speed grain texture.' }
    ]
  },
  {
    id: 'ektar-h35',
    name: 'Kodak Ektar H35',
    brand: 'kodak',
    reason: 'Lo-fi half-frame nostalgia. High grain and soft, dreamy vignetted edges.',
    description: 'Captures the essence of modern half-frame plastic-lens cameras.',
    perceivedGear: 'Ektar H35 Half Frame',
    recipe: [
      { tool: 'Details', parameter: 'Structure', value: '-20', description: 'Softens the image to mimic a plastic lens.' },
      { tool: 'Grainy Film', parameter: 'Style X03', value: 'Grain: 75', description: 'Heavy grain due to the small negative size.' },
      { tool: 'Vignette', parameter: 'Outer Brightness', value: '-60', description: 'Simulate significant light falloff from a simple lens.' },
      { tool: 'Tune Image', parameter: 'Warmth', value: '+18', description: 'Nostalgic color cast.' }
    ]
  },
  {
    id: 'fujicolor-200',
    name: 'Fujicolor 200',
    brand: 'fuji',
    reason: 'Natural greens and neutral skin. The everyday film for casual photography.',
    description: 'A neutral, balanced consumer film with pleasant greens and modest grain.',
    perceivedGear: '35mm SLR | 50mm f/1.8',
    recipe: [
      { tool: 'Tune Image', parameter: 'Saturation', value: '+12', description: 'Lightly boost the natural palette.' },
      { tool: 'White Balance', parameter: 'Tint', value: '+8 (Green)', description: 'Favor those classic Fujifilm green mid-tones.' },
      { tool: 'Grainy Film', parameter: 'Style B02', value: 'Grain: 20', description: 'Fine, consistent consumer grain.' },
      { tool: 'Details', parameter: 'Sharpening', value: '+15', description: 'Maintain a clean, modern negative look.' }
    ]
  },
  {
    id: 'vista-400',
    name: 'Agfa Vista 400',
    brand: 'agfa',
    reason: 'Known for its punchy reds and bright blues. Fun, saturated summer vibes.',
    description: 'A retired consumer favorite known for high contrast and vivid, happy colors.',
    perceivedGear: 'Agfa Optima | 40mm f/2.8',
    recipe: [
      { tool: 'Tune Image', parameter: 'Contrast', value: '+25', description: 'Sharp, punchy tonal range.' },
      { tool: 'Tune Image', parameter: 'Saturation', value: '+30', description: 'Vivid, iconic Agfa reds.' },
      { tool: 'Grainy Film', parameter: 'Style L02', value: 'Grain: 40', description: 'Authentic consumer color grain.' },
      { tool: 'Curves', parameter: 'Vibrant Highlights', value: 'S-Curve', description: 'Pushing the dynamic range.', curvePoints: [{x:0,y:0},{x:20,y:15},{x:80,y:90},{x:100,y:100}] }
    ]
  },
  {
    id: 'portra-800',
    name: 'Kodak Portra 800',
    brand: 'kodak',
    reason: 'High speed for low light. Rich, saturated colors and beautiful warm shadows.',
    description: 'The faster, grainier sibling of Portra 400 with enhanced saturation.',
    perceivedGear: '35mm SLR | 50mm f/1.2',
    recipe: [
      { tool: 'Tune Image', parameter: 'Warmth', value: '+22', description: 'Heavy golden-hour bias.' },
      { tool: 'Tune Image', parameter: 'Saturation', value: '+18', description: 'Richer color than 400 variant.' },
      { tool: 'Grainy Film', parameter: 'Style L05', value: 'Grain: 55', description: 'Noticeable high-speed grain.' },
      { tool: 'Curves', parameter: 'Warm Shadows', value: 'Lifted Red Channel', description: 'Warmth in the darks.', curvePoints: [{x:0,y:5},{x:50,y:50},{x:100,y:100}] }
    ]
  },
  {
    id: 'pan-f-50',
    name: 'Ilford Pan F Plus 50',
    brand: 'ilford',
    reason: 'Ultra fine grain. High contrast and incredible detail for architectural shots.',
    description: 'A slow-speed black and white film for maximum resolution and deep blacks.',
    perceivedGear: 'Leica M6 | 50mm Summicron',
    recipe: [
      { tool: 'Black & White', parameter: 'Preset: Contrast', value: 'Yellow Filter', description: 'Classic B&W separation.' },
      { tool: 'Details', parameter: 'Sharpening', value: '+35', description: 'Enhance the ultra-fine detail.' },
      { tool: 'Tune Image', parameter: 'Contrast', value: '+40', description: 'Inky, dramatic black points.' },
      { tool: 'Curves', parameter: 'Hard Linear', value: 'Steepened mid-tones', description: 'Punchy grays.', curvePoints: [{x:10,y:0},{x:50,y:50},{x:90,y:100}] }
    ]
  },
  {
    id: 'natura-1600',
    name: 'Fujifilm Natura 1600',
    brand: 'fuji',
    reason: 'Soft, pastel tones in high-speed film. Unique green/purple shadow shifts.',
    description: 'A rare high-speed film known for beautiful skin tones and low contrast.',
    perceivedGear: 'Fuji Natura Classica | 28mm f/1.9',
    recipe: [
      { tool: 'Tune Image', parameter: 'Brightness', value: '+10', description: 'Airy, low-light feel.' },
      { tool: 'Tune Image', parameter: 'Contrast', value: '-15', description: 'Softer tonal transitions.' },
      { tool: 'Grainy Film', parameter: 'Style B04', value: 'Grain: 70', description: 'Massive, soft high-speed grain.' },
      { tool: 'Curves', parameter: 'Shadow Tint', value: 'Lifted Green/Blue', description: 'Pastel shadow cast.', curvePoints: [{x:0,y:15},{x:50,y:50},{x:100,y:100}] }
    ]
  },
  {
    id: 'polaroid-600',
    name: 'Polaroid 600',
    brand: 'polaroid',
    reason: 'Instant nostalgia. High contrast, faded blacks, and dreamy softness.',
    description: 'The classic instant film look with characteristic color shifts and chemical effects.',
    perceivedGear: 'Polaroid Sun 660 AF',
    recipe: [
      { tool: 'Vintage', parameter: 'Style 2', value: 'Strength: 45', description: 'Base instant film color shift.' },
      { tool: 'Tune Image', parameter: 'Contrast', value: '+30', description: 'Steep instant film contrast.' },
      { tool: 'Vignette', parameter: 'Outer Brightness', value: '-40', description: 'Classic frame falloff.' },
      { tool: 'Curves', parameter: 'Faded Blacks', value: 'Raised Black Point', description: 'Chemical fade.', curvePoints: [{x:0,y:20},{x:30,y:35},{x:100,y:100}] }
    ]
  },
  {
    id: 'lomo-classic',
    name: 'Lomography Classic Color',
    brand: 'lomo',
    reason: 'High contrast, vignettes, and unexpected shifts. For the "toy camera" art look.',
    description: 'A punchy, experimental look defined by deep shadows and vivid cross-processed colors.',
    perceivedGear: 'Lomo LC-A+ | Minitar-1',
    recipe: [
      { tool: 'Vintage', parameter: 'Style 1', value: 'Strength: 55', description: 'Initial color shift and saturation base.' },
      { tool: 'Tune Image', parameter: 'Contrast', value: '+35', description: 'Crush the blacks for a heavy, moody feel.' },
      { tool: 'Curves', parameter: 'Cross-Process', value: 'M-Curve', description: 'Push greens in shadows and reds in highlights.', curvePoints: [{x:0,y:10},{x:30,y:20},{x:70,y:80},{x:100,y:90}] },
      { tool: 'Vignette', parameter: 'Outer Brightness', value: '-70', description: 'Tunnel-vision focus effect.' }
    ]
  },
  {
    id: 'delta-3200',
    name: 'Ilford Delta 3200',
    brand: 'ilford',
    reason: 'Atmospheric high-speed B&W. Massive grain and dramatic contrast for low light.',
    description: 'The fastest film available, perfect for gritty, moody indoor or night photography.',
    perceivedGear: '35mm SLR | 50mm f/1.2',
    recipe: [
      { tool: 'Black & White', parameter: 'Preset: Contrast', value: 'Orange Filter', description: 'Dramatic sky and skin tonal separation.' },
      { tool: 'Grainy Film', parameter: 'Style L05', value: 'Grain: 95', description: 'Extremely heavy, textural grain.' },
      { tool: 'Tune Image', parameter: 'Contrast', value: '+45', description: 'High-speed film has very little mid-tone detail.' },
      { tool: 'Curves', parameter: 'High Speed Fade', value: 'Lifted Shadows', description: 'Greyed blacks to show shadow noise.', curvePoints: [{x:0,y:12},{x:40,y:40},{x:100,y:100}] }
    ]
  }
];

// --- Theme Styles Mapping ---
const themeStyles = {
  newspaper: {
    wrapper: 'bg-[#f4f1ea] text-[#1a1a1a] font-serif',
    card: 'border-2 border-[#1a1a1a] bg-transparent shadow-[4px_4px_0px_#1a1a1a]',
    accent: 'text-[#8b0000]', // Dark red news accent
    btn: 'bg-[#1a1a1a] text-white font-bold px-4 py-2 hover:bg-[#333]',
    title: 'font-serif font-black uppercase tracking-tighter italic border-b-4 border-black',
    tag: 'border border-black px-2 py-0.5 text-[10px] uppercase font-bold',
    sidebar: 'border-l-2 border-[#1a1a1a] bg-[#ebe7df]'
  },
  amoled: {
    wrapper: 'bg-[#000000] text-[#ffffff] font-sans',
    card: 'border border-[#ffffff] bg-black shadow-none',
    accent: 'text-[#ffffff]',
    btn: 'bg-[#ffffff] text-black font-black px-4 py-2 hover:bg-neutral-200',
    title: 'font-sans font-black uppercase tracking-widest',
    tag: 'border border-white/40 px-2 py-0.5 text-[10px] uppercase font-mono',
    sidebar: 'border-l border-white/20 bg-black'
  },
  classic: {
    wrapper: 'bg-[#0a0a0a] text-[#f5f5f5] font-sans',
    card: 'border border-white/10 bg-white/[0.02] shadow-2xl backdrop-blur-sm',
    accent: 'text-amber-500',
    btn: 'bg-amber-500 text-black font-bold px-4 py-2 hover:bg-amber-400',
    title: 'font-sans font-black uppercase tracking-tight',
    tag: 'bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 text-[10px] uppercase font-black',
    sidebar: 'border-l border-white/5 bg-neutral-900/50'
  }
};

// --- Sub-components ---
const CurveVisualizer: React.FC<{ points: CurvePoint[]; theme: Theme }> = ({ points, theme }) => {
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const color = theme === 'newspaper' ? '#1a1a1a' : theme === 'amoled' ? '#ffffff' : '#f59e0b';
  return (
    <div className={`mt-3 relative w-full aspect-square rounded-lg overflow-hidden border ${theme === 'newspaper' ? 'border-black/20' : 'border-white/10'}`}>
      <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-10">
        {[...Array(3)].map((_, i) => (
          <React.Fragment key={i}>
            <div className="border-r border-current h-full" style={{ left: `${(i+1)*25}%`, position: 'absolute' }} />
            <div className="border-b border-current w-full" style={{ top: `${(i+1)*25}%`, position: 'absolute' }} />
          </React.Fragment>
        ))}
      </div>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d={`M ${sorted[0]?.x ?? 0} ${100 - (sorted[0]?.y ?? 0)} ${sorted.slice(1).map(p => `L ${p.x} ${100 - p.y}`).join(' ')}`}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {sorted.map((p, i) => (
          <circle key={i} cx={p.x} cy={100 - p.y} r="3" fill={color} />
        ))}
      </svg>
    </div>
  );
};

const RecipeCard: React.FC<{ setting: SnapseedSetting; theme: Theme }> = ({ setting, theme }) => {
  const isCurves = setting.tool.toLowerCase().includes('curves');
  const styles = themeStyles[theme];
  return (
    <div className={`flex flex-col p-4 rounded-xl transition-all ${styles.card}`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-[9px] font-black uppercase tracking-wider ${styles.accent}`}>{setting.tool}</span>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${theme === 'newspaper' ? 'border-black text-black' : 'border-white/20 text-white'}`}>
          {setting.value}
        </span>
      </div>
      <h4 className="text-xs font-bold mb-1 uppercase tracking-tight">{setting.parameter}</h4>
      <p className="text-[10px] opacity-60 leading-tight italic">{setting.description}</p>
      {isCurves && setting.curvePoints && <CurveVisualizer points={setting.curvePoints} theme={theme} />}
    </div>
  );
};

// --- Main App ---
const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('newspaper');
  const [selectedId, setSelectedId] = useState<string>(RECIPES[0].id);

  const currentRecipe = RECIPES.find(r => r.id === selectedId) || RECIPES[0];
  const styles = themeStyles[theme];

  const cycleTheme = () => {
    const themes: Theme[] = ['newspaper', 'amoled', 'classic'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${styles.wrapper}`}>
      
      {/* Header */}
      <nav className={`border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md ${theme === 'newspaper' ? 'border-black bg-[#f4f1ea]' : theme === 'amoled' ? 'border-white/20 bg-black' : 'border-white/10 bg-neutral-950/80'}`}>
        <div className="flex items-center gap-3">
          {theme === 'newspaper' ? (
            <div className="text-3xl font-black italic tracking-tighter border-b-4 border-black">The Snapseed Gazette</div>
          ) : (
            <div className="flex items-center gap-2">
               <div className={`w-8 h-8 rounded flex items-center justify-center ${theme === 'amoled' ? 'bg-white text-black' : 'bg-amber-500 text-black'}`}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h3l2-2h6l2 2h3a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2m8 3a5 5 0 00-5 5 5 5 0 005 5 5 5 0 005-5 5 5 0 00-5-5m0 2a3 3 0 013 3 3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 013-3z"/></svg>
               </div>
               <h1 className={styles.title}>SnapStyle <span className={styles.accent}>Manual</span></h1>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 no-print">
          <button onClick={cycleTheme} className={styles.btn}>
            Switch Theme: {theme.toUpperCase()}
          </button>
          <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 hidden sm:block">Edition 2025-C</div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] items-start">
        
        {/* Left Section: Catalog */}
        <section className="p-8 space-y-12">
          <header className="space-y-4">
            <h2 className={`text-6xl font-black tracking-tighter ${theme === 'newspaper' ? 'italic' : ''}`}>
              Archived <br/> <span className={styles.accent}>Emulsions.</span>
            </h2>
            <p className="text-lg opacity-60 max-w-lg leading-snug">
              A comprehensive technical guide to replicating light chemistry via mobile post-processing.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RECIPES.map(recipe => (
              <button
                key={recipe.id}
                onClick={() => setSelectedId(recipe.id)}
                className={`p-6 text-left transition-all relative overflow-hidden flex flex-col justify-between ${styles.card} ${selectedId === recipe.id ? 'ring-2 ring-current ring-offset-2 ring-offset-transparent' : 'opacity-80 hover:opacity-100'}`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={styles.tag}>{recipe.brand}</span>
                    <svg className={`w-4 h-4 transition-transform ${selectedId === recipe.id ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">{recipe.name}</h3>
                  <p className="text-xs opacity-60 leading-tight">{recipe.reason}</p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 opacity-[0.03] pointer-events-none -rotate-12 translate-x-4 translate-y-4">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Right Section: Details Sidebar */}
        <section className={`lg:sticky lg:top-24 lg:h-[calc(100vh-80px)] overflow-y-auto p-8 border-l transition-all custom-scrollbar ${styles.sidebar}`}>
          <div className="space-y-10 pb-16">
            <header className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={styles.tag}>Workflow Analysis</span>
              </div>
              <h2 className={`text-4xl font-black tracking-tight ${theme === 'newspaper' ? 'italic' : ''}`}>{currentRecipe.name}</h2>
              <p className="text-sm opacity-60 italic leading-relaxed">{currentRecipe.description}</p>
            </header>

            <div className={`p-4 grid grid-cols-3 gap-2 border-y ${theme === 'newspaper' ? 'border-black' : 'border-white/10'}`}>
              <div className="text-center">
                 <div className="text-[8px] uppercase font-black opacity-40">Format</div>
                 <div className="text-[10px] font-bold truncate">{currentRecipe.perceivedGear.split('|')[0] || 'N/A'}</div>
              </div>
              <div className="text-center border-x border-current/10">
                 <div className="text-[8px] uppercase font-black opacity-40">Glass</div>
                 <div className="text-[10px] font-bold truncate">{currentRecipe.perceivedGear.split('|')[1] || 'N/A'}</div>
              </div>
              <div className="text-center">
                 <div className="text-[8px] uppercase font-black opacity-40">Recipe</div>
                 <div className="text-[10px] font-bold">Manual</div>
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] opacity-40 flex items-center gap-2">
                 <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                 Step-by-Step Sequence
               </h3>
               <div className="space-y-4">
                 {currentRecipe.recipe.map((step, idx) => (
                   <RecipeCard key={idx} setting={step} theme={theme} />
                 ))}
               </div>
            </div>

            <div className="pt-8 no-print">
               <button 
                 onClick={() => window.print()} 
                 className={`w-full py-4 text-xs font-black uppercase tracking-[0.3em] transition-all hover:scale-[1.02] active:scale-[0.98] ${styles.btn}`}
               >
                 Archive as Document (PDF)
               </button>
            </div>
          </div>
        </section>
      </main>

      <footer className={`p-8 border-t text-center text-[9px] font-black uppercase tracking-[0.4em] opacity-40 ${theme === 'newspaper' ? 'border-black' : 'border-white/10'}`}>
        SnapStyle Digital Manual &copy; 2025 • Technical Guide for Film Lovers
      </footer>
    </div>
  );
};

// Removed non-null assertion (!) for browser-native script compatibility
const container = document.getElementById('root');
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(<App />);
}