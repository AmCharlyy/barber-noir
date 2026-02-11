import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Button } from './components/Button';
import { Tab } from './types';
import { 
  Scissors, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Star,
  CheckCircle2,
  Instagram,
  Quote
} from 'lucide-react';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.HOME);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case Tab.HOME:
        return <HomeView onBook={() => setCurrentTab(Tab.BOOKING)} />;
      case Tab.SERVICES:
        return <ServicesView onBook={() => setCurrentTab(Tab.BOOKING)} />;
      case Tab.GALLERY:
        return <GalleryView />;
      case Tab.BOOKING:
        return <BookingView />;
      default:
        return <HomeView onBook={() => setCurrentTab(Tab.BOOKING)} />;
    }
  };

  return (
    <div className={`min-h-screen pb-32 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Background Gradient */}
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-800/20 via-background to-background"></div>
      
      {/* Header Logo */}
      <div className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <h1 className="text-xl font-bold tracking-tighter pointer-events-auto backdrop-blur-sm px-3 py-1 rounded-full border border-white/5 bg-black/30">
          NOIR.
        </h1>
        <a 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noreferrer"
          className="pointer-events-auto bg-[#25D366] text-black p-2 rounded-full hover:scale-105 transition-transform"
        >
          <MessageCircle size={20} fill="black" className="text-black" />
        </a>
      </div>

      <main className="max-w-md mx-auto pt-20 px-5">
        {renderContent()}
      </main>

      <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
};

// --- SUB-VIEWS ---

const HomeView: React.FC<{ onBook: () => void }> = ({ onBook }) => (
  <div className="space-y-8 fade-in">
    {/* Hero */}
    <div className="relative h-[450px] w-full rounded-[40px] overflow-hidden shadow-2xl shadow-black/50 group">
      <img 
        src="https://picsum.photos/id/99/800/1200" 
        alt="Barber working" 
        className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8">
        <span className="text-zinc-400 uppercase text-xs tracking-[0.2em] mb-2 font-medium">Estilo & Precisión</span>
        <h2 className="text-4xl font-bold leading-tight mb-6 tracking-tight">
          Redefine tu <br/> <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Imagen</span>
        </h2>
        <Button onClick={onBook} fullWidth>
          Agendar Cita
        </Button>
      </div>
    </div>

    {/* Info Cards */}
    <div className="grid grid-cols-2 gap-4">
      <div className="glass-light p-5 rounded-3xl flex flex-col justify-between h-32">
        <MapPin className="text-white opacity-80" />
        <div>
          <p className="text-xs text-zinc-400 uppercase tracking-wider">Ubicación</p>
          <p className="font-medium text-sm mt-1">Av. Reforma 222, CDMX</p>
        </div>
      </div>
      <div className="glass-light p-5 rounded-3xl flex flex-col justify-between h-32">
        <Clock className="text-white opacity-80" />
        <div>
          <p className="text-xs text-zinc-400 uppercase tracking-wider">Horario</p>
          <p className="font-medium text-sm mt-1">Lun - Sab: 10am - 8pm</p>
        </div>
      </div>
    </div>

    {/* Barber Profile (Single) */}
    <div className="glass p-1 rounded-[32px] overflow-hidden">
      <div className="relative h-64 w-full">
         <img src="https://picsum.photos/id/338/600/600" className="w-full h-full object-cover grayscale" alt="Master Barber" />
         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
            <h3 className="text-2xl font-bold">Alex Noir</h3>
            <p className="text-zinc-300 text-sm">Master Barber & Fundador</p>
         </div>
      </div>
      <div className="p-6 pt-2 space-y-4">
        <div className="flex gap-2 mb-2">
            <span className="bg-white/10 text-white text-xs px-2 py-1 rounded-md">10+ Años Exp</span>
            <span className="bg-white/10 text-white text-xs px-2 py-1 rounded-md">Visagismo</span>
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed">
          "Mi objetivo no es solo cortar cabello, sino esculpir una imagen que proyecte la mejor versión de ti mismo. Cada detalle cuenta."
        </p>
        <div className="flex items-center justify-between border-t border-white/5 pt-4">
           <div className="flex items-center gap-1">
              <Star size={14} className="fill-white text-white" />
              <Star size={14} className="fill-white text-white" />
              <Star size={14} className="fill-white text-white" />
              <Star size={14} className="fill-white text-white" />
              <Star size={14} className="fill-white text-white" />
              <span className="text-xs ml-2 text-zinc-500">(500+ reseñas)</span>
           </div>
           <a href="#" className="text-white hover:text-zinc-300 transition-colors">
             <Instagram size={20} />
           </a>
        </div>
      </div>
    </div>
  </div>
);

const ServicesView: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  const services = [
    { title: "Corte Clásico", price: "$350", time: "45 min", desc: "Tijera y máquina, lavado incluido." },
    { title: "Barba & Toalla", price: "$250", time: "30 min", desc: "Perfilado, toalla caliente y aceites." },
    { title: "Servicio Completo", price: "$550", time: "75 min", desc: "Corte premium, barba y facial express." },
    { title: "Rapado & Diseño", price: "$300", time: "40 min", desc: "Degradado perfecto con navaja." },
  ];

  return (
    <div className="fade-in space-y-6">
      <h2 className="text-3xl font-bold px-2">Servicios</h2>
      <div className="space-y-4">
        {services.map((s, idx) => (
          <div key={idx} className="glass p-5 rounded-3xl flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex-1">
              <div className="flex items-baseline gap-3 mb-1">
                <h3 className="font-semibold text-lg">{s.title}</h3>
                <span className="text-xs font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded">{s.time}</span>
              </div>
              <p className="text-sm text-zinc-400">{s.desc}</p>
            </div>
            <div className="flex flex-col items-end gap-2 ml-4">
              <span className="font-bold text-xl">{s.price}</span>
              <button onClick={onBook} className="bg-white text-black p-2 rounded-full hover:bg-zinc-200">
                <Scissors size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const GalleryView: React.FC = () => {
  const images = [
    { id: 1012, title: "Fade Moderno" },
    { id: 1025, title: "Estilo Clásico" },
    { id: 1005, title: "Texturizado" },
    { id: 1011, title: "Barba Esculpida" },
    { id: 1027, title: "Pompadour" },
    { id: 338, title: "Diseño Urbano" },
  ];

  return (
    <div className="fade-in space-y-6 pb-10">
      <div className="px-2 space-y-1">
        <h2 className="text-3xl font-bold">Referencias</h2>
        <p className="text-zinc-400 text-sm">Explora nuestra colección de estilos.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {images.map((img, idx) => (
          <div 
            key={idx} 
            className={`relative group rounded-2xl overflow-hidden ${idx % 3 === 0 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`}
          >
            <img 
              src={`https://picsum.photos/id/${img.id}/800/800`} 
              alt={img.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="font-medium text-white text-sm">{img.title}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="glass-light p-6 rounded-[32px] mt-8 text-center space-y-4">
        <Quote className="mx-auto text-zinc-500 mb-2" size={24} />
        <p className="text-lg font-medium italic text-zinc-300">"El estilo es una forma de decir quién eres sin tener que hablar."</p>
      </div>
    </div>
  );
};

const BookingView: React.FC = () => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleWhatsappRedirect = () => {
    if(!name || !date || !time) return alert("Por favor completa todos los campos.");
    const message = `Hola Barbería Noir, soy ${name}. Me gustaría agendar una cita para el ${date} a las ${time}.`;
    const url = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fade-in space-y-6">
      <h2 className="text-3xl font-bold px-2">Reservar</h2>
      
      <div className="glass p-1 rounded-[32px]">
        <img src="https://picsum.photos/id/400/800/400" className="w-full h-40 object-cover rounded-[28px] grayscale mb-4 opacity-80" alt="Shop interior" />
        
        <div className="px-5 pb-6 space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium ml-2">Tu Nombre</label>
            <input 
              type="text" 
              placeholder="Ej. Juan Pérez" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:bg-zinc-800 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium ml-2">Fecha</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:bg-zinc-800 transition-colors"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium ml-2">Hora</label>
              <input 
                type="time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:bg-zinc-800 transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button fullWidth onClick={handleWhatsappRedirect} className="bg-[#25D366] hover:bg-[#20bd5a] text-black !shadow-[0_0_20px_rgba(37,211,102,0.2)]">
              <MessageCircle size={20} className="mr-2" fill="black" />
              Confirmar por WhatsApp
            </Button>
            <p className="text-center text-xs text-zinc-500 mt-4">
              Te responderemos inmediatamente para confirmar disponibilidad.
            </p>
          </div>
        </div>
      </div>

      <div className="glass-light rounded-3xl p-6 flex items-center justify-between">
         <div>
           <p className="font-semibold">¿Dudas?</p>
           <p className="text-sm text-zinc-400">Llámanos directamente</p>
         </div>
         <a href="tel:+1234567890" className="bg-white text-black p-3 rounded-full">
            <Phone size={20} />
         </a>
      </div>
    </div>
  );
};

export default App;