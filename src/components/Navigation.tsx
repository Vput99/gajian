import React from 'react';
import { NavItem } from '../types';
import { 
  Home, 
  History, 
  ShieldCheck, 
  ShieldAlert, 
  FileText, 
  HelpCircle, 
  Bell,
  LayoutDashboard,
  Wallet,
  UserCircle,
  TrendingUp,
  Receipt,
  FileSpreadsheet
} from 'lucide-react';

interface NavigationProps {
  activeNav: NavItem;
  onSelectNav: (nav: NavItem) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeNav, onSelectNav }) => {
  return (
    <>
      {/* Navigation Drawer (Desktop) */}
      <aside className="hidden md:flex flex-col h-full w-[260px] fixed left-0 top-0 bg-slate-900 border-r border-slate-800 py-6 z-40 text-slate-300">
        {/* Drawer Header */}
        <div className="px-6 pb-6 mb-4 border-b border-slate-800 flex flex-col items-start">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/20">
              <Receipt className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight leading-none">Gajian Bos</h1>
              <span className="text-[10px] font-semibold text-indigo-400 tracking-wider uppercase">Enterprise Pay</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl w-full border border-slate-700/35">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-700 border border-slate-600 flex-shrink-0 shadow-sm">
              <img 
                alt="ASN Profile Avatar" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" 
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-white truncate">Budi Setiawan</h2>
              <p className="text-[11px] text-slate-400 truncate">Bendahara Pengurus Gaji</p>
              <span className="inline-block px-1.5 py-0.2 bg-indigo-500/10 text-indigo-400 text-[9px] font-bold rounded mt-0.5">
                Golongan IV/a
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col flex-1 px-3 space-y-1">
          <button
            onClick={() => onSelectNav('laporan')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left w-full cursor-pointer ${
              activeNav === 'laporan'
                ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15'
                : 'text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-sm">Dashboard Utama</span>
          </button>

          <button
            onClick={() => onSelectNav('rekap-instansi')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left w-full cursor-pointer ${
              activeNav === 'rekap-instansi'
                ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15'
                : 'text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
            <span className="text-sm">Rekap Instansi</span>
          </button>

          <button
            onClick={() => onSelectNav('riwayat')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left w-full cursor-pointer ${
              activeNav === 'riwayat'
                ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15'
                : 'text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-sm">Riwayat Gaji</span>
          </button>

          <button
            onClick={() => onSelectNav('tunjangan')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left w-full cursor-pointer ${
              activeNav === 'tunjangan'
                ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15'
                : 'text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm">Rincian Tunjangan</span>
          </button>

          <button
            onClick={() => onSelectNav('potongan')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-left w-full cursor-pointer ${
              activeNav === 'potongan'
                ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15'
                : 'text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span className="text-sm">Rincian Potongan</span>
          </button>
        </nav>

        {/* Navigation Footer */}
        <div className="px-3 mt-auto pt-4 border-t border-slate-800">
          <button
            onClick={() => alert('Pusat Bantuan Gajian Bos ASN aktif 24/7 di eks. 14045')}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-all duration-150 text-left cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Pusat Bantuan</span>
          </button>
        </div>
      </aside>

      {/* Top App Bar (Mobile Only) */}
      <header className="md:hidden flex justify-between items-center px-4 h-16 w-full sticky top-0 bg-slate-900 border-b border-slate-800 z-40 shadow-md text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-indigo-600 border border-indigo-500 flex items-center justify-center p-1.5">
            <Receipt className="w-full h-full text-white" />
          </div>
          <div>
            <h1 className="text-md font-bold tracking-tight">Gajian Bos</h1>
          </div>
        </div>
        <button 
          onClick={() => alert('Tidak ada notifikasi baru hari ini.')}
          className="text-slate-400 active:scale-95 duration-100 hover:bg-slate-800 rounded-full p-2 relative cursor-pointer"
          aria-label="Notifikasi"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
        </button>
      </header>

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2.5 pb-safe bg-slate-900 shadow-xl border-t border-slate-800 text-slate-400">
        <button
          onClick={() => onSelectNav('laporan')}
          className={`flex flex-col items-center justify-center px-3 py-1 transition-colors cursor-pointer ${
            activeNav === 'laporan' ? 'text-white font-bold' : 'text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-1" />
          <span className="text-[10px]">Laporan</span>
        </button>

        <button
          onClick={() => onSelectNav('rekap-instansi')}
          className={`flex flex-col items-center justify-center px-3 py-1 transition-colors cursor-pointer ${
            activeNav === 'rekap-instansi' ? 'text-white font-bold' : 'text-slate-400'
          }`}
        >
          <FileSpreadsheet className="w-5 h-5 mb-1" />
          <span className="text-[10px]">Rekap Instansi</span>
        </button>

        <button
          onClick={() => onSelectNav('riwayat')}
          className={`flex flex-col items-center justify-center px-3 py-1 transition-colors cursor-pointer ${
            activeNav === 'riwayat' ? 'text-white font-bold' : 'text-slate-400'
          }`}
        >
          <History className="w-5 h-5 mb-1" />
          <span className="text-[10px]">Riwayat</span>
        </button>

        <button
          onClick={() => onSelectNav('tunjangan')}
          className={`flex flex-col items-center justify-center px-3 py-1 transition-colors cursor-pointer ${
            activeNav === 'tunjangan' ? 'text-white font-bold' : 'text-slate-400'
          }`}
        >
          <ShieldCheck className="w-5 h-5 mb-1" />
          <span className="text-[10px]">Tunjangan</span>
        </button>

        <button
          onClick={() => onSelectNav('potongan')}
          className={`flex flex-col items-center justify-center px-3 py-1 transition-colors cursor-pointer ${
            activeNav === 'potongan' ? 'text-white font-bold' : 'text-slate-400'
          }`}
        >
          <ShieldAlert className="w-5 h-5 mb-1" />
          <span className="text-[10px]">Potongan</span>
        </button>
      </nav>
    </>
  );
};
