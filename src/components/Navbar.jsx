import { Home, Sparkles } from 'lucide-react';

export default function Navbar({ onReset }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-gray-100/50">
      <nav className="container-app flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={onReset}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-md shadow-emerald-200 group-hover:shadow-lg transition-shadow">
            <Home size={18} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-gray-900 tracking-tight">
              360
            </span>
            <span className="text-lg font-bold text-emerald-600 tracking-tight">
              {' '}Ghar
            </span>
          </div>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
            <Sparkles size={12} className="text-emerald-600" />
            <span className="text-xs font-medium text-emerald-700">AI Property Advisor</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            P
          </div>
        </div>
      </nav>
    </header>
  );
}
