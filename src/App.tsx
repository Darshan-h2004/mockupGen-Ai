import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Image as ImageIcon, 
  Coffee, 
  Monitor, 
  Shirt, 
  Loader2, 
  Download, 
  RefreshCw,
  ChevronRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateMockup } from './services/geminiService';

const MEDIUMS = [
  { id: 'coffee mug', label: 'Coffee Mug', icon: Coffee, description: 'A ceramic mug on a clean desk' },
  { id: 'billboard', label: 'Billboard', icon: Monitor, description: 'A large city billboard at night' },
  { id: 't-shirt', label: 'T-Shirt', icon: Shirt, description: 'A premium cotton tee on a model' },
  { id: 'smartphone screen', label: 'Smartphone', icon: Monitor, description: 'A modern phone held in hand' },
  { id: 'bus stop poster', label: 'Bus Stop', icon: ImageIcon, description: 'A backlit poster at a bus shelter' },
  { id: 'tote bag', label: 'Tote Bag', icon: ImageIcon, description: 'An eco-friendly canvas bag' },
];

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [selectedMedium, setSelectedMedium] = useState<string>(MEDIUMS[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setMimeType(file.type);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateMockup(selectedImage, mimeType, selectedMedium);
      setResultImage(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate mockup. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `mockup-${selectedMedium.replace(' ', '-')}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight text-slate-900">MockupGen AI</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Product Consistency</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Nano Banana Powered</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Controls */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="bg-slate-100 w-7 h-7 rounded-full flex items-center justify-center text-sm">1</span>
              Upload Product
            </h2>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative aspect-square rounded-xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-4 text-center
                ${selectedImage ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50'}`}
            >
              {selectedImage ? (
                <div className="relative w-full h-full">
                  <img 
                    src={selectedImage} 
                    alt="Selected product" 
                    className="w-full h-full object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                    <p className="text-white text-sm font-medium">Change Image</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-slate-100 p-4 rounded-full mb-3">
                    <Upload className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">Click to upload product image</p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG or WebP</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*"
              />
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="bg-slate-100 w-7 h-7 rounded-full flex items-center justify-center text-sm">2</span>
              Select Medium
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              {MEDIUMS.map((medium) => (
                <button
                  key={medium.id}
                  onClick={() => setSelectedMedium(medium.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-2
                    ${selectedMedium === medium.id 
                      ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' 
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
                >
                  <medium.icon className={`w-5 h-5 ${selectedMedium === medium.id ? 'text-brand-600' : 'text-slate-500'}`} />
                  <div>
                    <p className={`text-xs font-bold ${selectedMedium === medium.id ? 'text-brand-900' : 'text-slate-700'}`}>
                      {medium.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <button
            onClick={handleGenerate}
            disabled={!selectedImage || isGenerating}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg
              ${!selectedImage || isGenerating 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-brand-600 text-white hover:bg-brand-700 active:scale-[0.98]'}`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Mockup...
              </>
            ) : (
              <>
                <RefreshCw className="w-5 h-5" />
                Generate Visualization
              </>
            )}
          </button>
          
          {error && (
            <p className="text-red-500 text-sm text-center font-medium">{error}</p>
          )}
        </div>

        {/* Right Column: Result */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full min-h-[500px]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Preview
              </h3>
              {resultImage && (
                <button 
                  onClick={downloadImage}
                  className="text-brand-600 hover:text-brand-700 text-sm font-bold flex items-center gap-1 px-3 py-1 rounded-lg hover:bg-brand-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              )}
            </div>
            
            <div className="flex-1 relative flex items-center justify-center bg-slate-100 p-4 md:p-8">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-4 text-center max-w-xs"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
                      <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-600 w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Applying AI Magic</p>
                      <p className="text-sm text-slate-500 mt-1">Gemini is placing your product onto the {selectedMedium}...</p>
                    </div>
                  </motion.div>
                ) : resultImage ? (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img 
                      src={resultImage} 
                      alt="Mockup result" 
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-slate-400 space-y-4"
                  >
                    <div className="bg-white w-20 h-20 rounded-3xl shadow-sm flex items-center justify-center mx-auto">
                      <ImageIcon className="w-10 h-10 text-slate-200" />
                    </div>
                    <div>
                      <p className="font-medium">No visualization yet</p>
                      <p className="text-sm">Upload a product and click generate to see the magic</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Steps Guide */}
            <div className="p-6 bg-white border-t border-slate-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex gap-3">
                  <div className="bg-brand-100 text-brand-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Upload</p>
                    <p className="text-xs text-slate-500">Provide a clear image of your product or logo.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-brand-100 text-brand-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Context</p>
                    <p className="text-xs text-slate-500">Choose where you want to see your product.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-brand-100 text-brand-700 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Visualize</p>
                    <p className="text-xs text-slate-500">AI generates a realistic marketing mockup.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-6 text-center text-slate-400 text-xs border-t border-slate-200 bg-white">
        <p>© 2026 MockupGen AI • Powered by Google Gemini Nano Banana</p>
      </footer>
    </div>
  );
}
