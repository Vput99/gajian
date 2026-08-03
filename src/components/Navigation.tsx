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
  UserCircle
} from 'lucide-react';

interface NavigationProps {
  activeNav: NavItem;
  onSelectNav: (nav: NavItem) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeNav, onSelectNav }) => {
  return (
    <>
      {/* Navigation Drawer (Desktop) */}
      <aside className="hidden md:flex flex-col h-full w-[260px] fixed left-0 top-0 bg-[#f8f9fa] border-r border-[#c6c5d4] py-6 z-40">
        {/* Drawer Header */}
        <div className="px-6 pb-6 mb-2 border-b border-[#c6c5d4] flex flex-col items-start">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#000666] text-[32px]">payments</span>
            <h1 className="text-2xl font-bold text-[#000666] tracking-tight">Gajian Bos</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#e7e8e9] border border-[#c6c5d4] flex-shrink-0 shadow-sm">
              <img 
                alt="ASN Profile Avatar" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" 
              />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#191c1d] leading-tight">Budi Setiawan</h2>
              <p className="text-xs text-[#454652] mt-0.5">NIP: 198503212010</p>
              <p className="text-xs text-[#454652]">Golongan IV/a</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col flex-1 px-2">
          <button
            onClick={() => onSelectNav('dashboard')}
            className={`flex items-center gap-4 px-4 py-2.5 mb-1 rounded-r-full transition-all duration-200 ease-in-out text-left ${
              activeNav === 'dashboard'
                ? 'bg-[#1a237e] text-[#8690ee] font-bold shadow-sm'
                : 'text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-sm">Dashboard Utama</span>
          </button>

          <button
            onClick={() => onSelectNav('riwayat')}
            className={`flex items-center gap-4 px-4 py-2.5 mb-1 rounded-r-full transition-all duration-200 ease-in-out text-left ${
              activeNav === 'riwayat'
                ? 'bg-[#1a237e] text-[#8690ee] font-bold shadow-sm'
                : 'text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d]'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-sm">Riwayat Gaji</span>
          </button>

          <button
            onClick={() => onSelectNav('tunjangan')}
            className={`flex items-center gap-4 px-4 py-2.5 mb-1 rounded-r-full transition-all duration-200 ease-in-out text-left ${
              activeNav === 'tunjangan'
                ? 'bg-[#1a237e] text-[#8690ee] font-bold shadow-sm'
                : 'text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d]'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm">Tunjangan</span>
          </button>

          <button
            onClick={() => onSelectNav('potongan')}
            className={`flex items-center gap-4 px-4 py-2.5 mb-1 rounded-r-full transition-all duration-200 ease-in-out text-left ${
              activeNav === 'potongan'
                ? 'bg-[#1a237e] text-[#8690ee] font-bold shadow-sm'
                : 'text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d]'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span className="text-sm">Potongan</span>
          </button>

          <button
            onClick={() => onSelectNav('laporan')}
            className={`flex items-center gap-4 px-4 py-2.5 mb-1 rounded-r-full transition-all duration-200 ease-in-out text-left ${
              activeNav === 'laporan'
                ? 'bg-[#1a237e] text-[#8690ee] font-bold shadow-sm'
                : 'text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d]'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-sm">Laporan</span>
          </button>
        </nav>

        <div className="px-2 mt-auto">
          <button
            onClick={() => alert('Pusat Bantuan Gajian Bos ASN aktif 24/7 di eks. 14045')}
            className="w-full flex items-center gap-4 px-4 py-2.5 text-[#454652] hover:bg-[#edeeef] hover:text-[#191c1d] rounded-r-full transition-all duration-200 ease-in-out text-left"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Pusat Bantuan</span>
          </button>
        </div>
      </aside>

      {/* Top App Bar (Mobile Only) */}
      <header className="md:hidden flex justify-between items-center px-4 h-16 w-full sticky top-0 bg-[#f8f9fa] border-b border-[#c6c5d4] z-40 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-[#e7e8e9] border border-[#c6c5d4]">
            <img 
              alt="user profile photo" 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" 
            />
          </div>
          <h1 className="text-xl font-bold text-[#000666]">Gajian Bos</h1>
        </div>
        <button 
          onClick={() => alert('Tidak ada notifikasi baru hari ini.')}
          className="text-[#454652] active:scale-95 duration-100 hover:bg-[#f3f4f5] rounded-full p-2 relative"
          aria-label="Notifikasi"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ba1a1a]"></span>
        </button>
      </header>

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2.5 pb-safe bg-white shadow-[0_-4px_12px_rgba(26,35,126,0.05)] rounded-t-xl border-t border-[#e1e3e4]">
        <button
          onClick={() => onSelectNav('dashboard')}
          className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${
            activeNav === 'dashboard' ? 'text-[#000666] font-bold' : 'text-[#454652]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-1" />
          <span className="text-xs">Beranda</span>
        </button>

        <button
          onClick={() => onSelectNav('riwayat')}
          className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${
            activeNav === 'riwayat' ? 'text-[#000666] font-bold' : 'text-[#454652]'
          }`}
        >
          <Wallet className="w-5 h-5 mb-1" />
          <span className="text-xs">Slip Gaji</span>
        </button>

        <button
          onClick={() => onSelectNav('laporan')}
          className={`flex flex-col items-center justify-center px-4 py-1 active:scale-90 transition-transform ${
            activeNav === 'laporan'
              ? 'bg-[#a0f399] text-[#217128] rounded-full px-5 py-1.5 font-semibold'
              : 'text-[#454652]'
          }`}
        >
          <FileText className="w-5 h-5 mb-0.5" />
          <span className="text-xs">Laporan</span>
        </button>

        <button
          onClick={() => alert('Info Akun: Budi Setiawan (NIP: 198503212010011002 - Gol. IV/a)')}
          className="flex flex-col items-center justify-center text-[#454652] px-4 py-1 transition-colors"
        >
          <UserCircle className="w-5 h-5 mb-1" />
          <span className="text-xs">Akun</span>
        </button>
      </nav>
    </>
  );
};
