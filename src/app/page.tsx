import Link from "next/dist/client/link";
import Image from "next/image";
const modules = [
  {
    name: 'PyChat',
    path: '/pychat',
    desc: 'Medical-specific text intelligence for prescriptions and queries.',
    icon: '💬',
    color: 'from-indigo-500 to-blue-600',
  },
  {
    name: 'PyAudioChat',
    path: '/pyaudiochat',
    desc: 'Voice-to-intelligence translation for patient consultations.',
    icon: '🎙️',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Nearest Care',
    path: '/nearest',
    desc: 'Locate the closest specialized clinics and pharmacies.',
    icon: '📍',
    color: 'from-rose-500 to-orange-600',
  },
  {
    name: 'Image Analysis',
    path: '/imageanalysis',
    desc: 'Vision AI for X-ray, MRI, and prescription decoding.',
    icon: '🔍',
    color: 'from-violet-500 to-purple-600',
  },
];
export default function Home() {
  return (
   <main className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-emerald-600/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            MedNeural <span className="text-indigo-500">AI</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            The next generation of clinical intelligence. Accessible, multimodal, and specialized.
          </p>
        </header>

        {/* Navigation Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module) => (
            <Link 
              key={module.name} 
              href={module.path}
              className="group relative p-8 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl transition-all duration-300 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center text-3xl shadow-lg`}>
                {module.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                {module.name}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {module.desc}
              </p>
              
              {/* Subtle Arrow Icon */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="arrow-right" />
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-24 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm tracking-widest uppercase">
          Neural-Link Protocol v2.6.1
        </footer>
      </div>
    </main>
  );
}
