import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Admin from "./components/Admin";
import Kiosk from "./components/Kiosk";
import { MonitorPlay, Settings2, Sparkles } from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-100 select-none">
      <div className="max-w-3xl w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white overflow-hidden mb-8">
        <div className="bg-slate-900 p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500 rounded-full blur-[120px] opacity-20 -translate-y-1/2"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800/80 rounded-full border border-slate-700/50 text-slate-300 text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Régie Connectée PRO
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">Centralisez votre affichage</h1>
            <p className="text-slate-400 text-lg max-w-lg mx-auto leading-relaxed">
              Sélectionnez l'interface souhaitée pour cet appareil. Gérez vos campagnes ou diffusez-les.
            </p>
          </div>
        </div>
        
        <div className="p-8 md:p-12 grid md:grid-cols-2 gap-8 relative">
          <Link 
            to="/admin" 
            className="flex flex-col p-8 bg-white hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-100 rounded-3xl transition-all duration-300 group shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(99,102,241,0.1)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <Settings2 size={32} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Espace Régie</h2>
              <p className="text-slate-500 leading-relaxed flex-1">
                Gérez la playlist, importez des médias et planifiez vos diffusions sur mesure.
              </p>
              <div className="mt-8 flex items-center text-indigo-600 font-semibold text-sm">
                Ouvrir la régie <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>

          <Link 
            to="/kiosk" 
            className="flex flex-col p-8 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-3xl transition-all duration-300 group shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 bg-slate-800 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner border border-slate-700">
                <MonitorPlay size={32} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Mode Écran</h2>
              <p className="text-slate-400 leading-relaxed flex-1">
                Lancez l'affichage dynamique plein écran avec transitions fluides sur cet appareil.
              </p>
              <div className="mt-8 flex items-center text-white font-semibold text-sm">
                Lancer la diffusion <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <footer className="text-slate-400 text-sm font-medium tracking-wide">
        Créée par <span className="text-slate-600 font-bold">TAYLORIS GROUP</span>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/kiosk" element={<Kiosk />} />
      </Routes>
    </Router>
  );
}
