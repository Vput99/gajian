/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavItem, Pegawai, RekapBulanan } from './types';
import { REKAP_PERIODE, PERIODE_LIST } from './data/mockData';
import { Navigation } from './components/Navigation';
import { SummaryCards } from './components/SummaryCards';
import { EmployeeTable } from './components/EmployeeTable';
import { SlipGajiModal } from './components/SlipGajiModal';
import { ExportModal } from './components/ExportModal';
import { TunjanganView } from './components/TunjanganView';
import { PotonganView } from './components/PotonganView';
import { RiwayatView } from './components/RiwayatView';
import { ChevronDown, Download, Filter, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem>('laporan'); // Laporan / Rekap is default as per design
  const [selectedPeriode, setSelectedPeriode] = useState<string>('Oktober 2023');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [rekapData, setRekapData] = useState<Record<string, RekapBulanan>>(REKAP_PERIODE);

  // Modals state
  const [selectedPegawaiForSlip, setSelectedPegawaiForSlip] = useState<Pegawai | null>(null);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  const currentRekap: RekapBulanan = rekapData[selectedPeriode] || rekapData['Oktober 2023'];

  // Handler for toggle employee status
  const handleToggleStatus = (pegawaiId: string) => {
    setRekapData((prev) => {
      const updated = { ...prev };
      const current = updated[selectedPeriode];
      if (!current) return prev;

      const newUnitList = current.unitKerjaList.map((unit) => ({
        ...unit,
        pegawai: unit.pegawai.map((p) => {
          if (p.id === pegawaiId) {
            const nextStatus = p.status === 'AKTIF' ? 'PENSIUN' : 'AKTIF';
            return {
              ...p,
              status: nextStatus,
            };
          }
          return p;
        }),
      }));

      updated[selectedPeriode] = {
        ...current,
        unitKerjaList: newUnitList,
      };

      return updated;
    });
  };

  const handleSelectPeriodeFromRiwayat = (periode: string) => {
    setSelectedPeriode(periode);
    setActiveNav('laporan');
  };

  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] antialiased flex flex-col md:flex-row min-h-screen">
      {/* Navigation Drawer & Shell */}
      <Navigation activeNav={activeNav} onSelectNav={setActiveNav} />

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto md:ml-[260px] pb-24 md:pb-8 pt-4 md:pt-6 px-4 md:px-6 flex flex-col gap-6">
        {/* Top Header & Period Selector */}
        <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex md:hidden items-center px-2 py-0.5 rounded bg-[#e0e0ff] text-[#000666] text-xs font-semibold">
                Laporan
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#191c1d] tracking-tight">
                Rekap Gaji Bulanan
              </h2>
            </div>
            <p className="text-sm text-[#454652] mt-1">
              Ringkasan pembayaran gaji seluruh pegawai instansi.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Period selector dropdown matching screenshot */}
            <div className="relative flex-1 sm:w-48">
              <select
                value={selectedPeriode}
                onChange={(e) => setSelectedPeriode(e.target.value)}
                className="w-full h-11 appearance-none bg-white border border-[#c6c5d4] rounded-lg px-4 py-2 text-sm font-medium text-[#191c1d] focus:outline-none focus:border-[#000666] focus:ring-2 focus:ring-[#000666]/10 shadow-xs cursor-pointer"
              >
                {PERIODE_LIST.map((per) => (
                  <option key={per} value={per}>
                    {per}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#454652] pointer-events-none" />
            </div>

            {/* Ekspor PDF Button */}
            <button
              onClick={() => setShowExportModal(true)}
              className="h-11 px-5 bg-[#000666] text-white rounded-lg font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#1a237e] transition-colors flex-shrink-0 shadow-xs active:scale-98"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor PDF</span>
            </button>
          </div>
        </section>

        {/* View switching based on active navigation */}
        {activeNav === 'tunjangan' ? (
          <TunjanganView />
        ) : activeNav === 'potongan' ? (
          <PotonganView />
        ) : activeNav === 'riwayat' ? (
          <RiwayatView onSelectPeriode={handleSelectPeriodeFromRiwayat} />
        ) : (
          <>
            {/* Summary Cards (Bento grid matching screenshot) */}
            <SummaryCards
              rekap={currentRekap}
              onCardClick={(type) => {
                if (type === 'potongan') setActiveNav('potongan');
                if (type === 'bruto') setActiveNav('tunjangan');
              }}
            />

            {/* Detailed Data Table / List matching screenshot */}
            <EmployeeTable
              unitKerjaList={currentRekap.unitKerjaList}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectPegawai={(pegawai) => setSelectedPegawaiForSlip(pegawai)}
              onToggleStatus={handleToggleStatus}
            />
          </>
        )}
      </main>

      {/* Slip Gaji Modal */}
      {selectedPegawaiForSlip && (
        <SlipGajiModal
          pegawai={selectedPegawaiForSlip}
          periode={selectedPeriode}
          onClose={() => setSelectedPegawaiForSlip(null)}
        />
      )}

      {/* Export PDF Modal */}
      {showExportModal && (
        <ExportModal
          periode={selectedPeriode}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}

