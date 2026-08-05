/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavItem, Pegawai, RekapBulanan, UnitKerjaGroup } from './types';
import { REKAP_PERIODE, PERIODE_LIST, groupPegawaiByUnit } from './data/mockData';
import { Navigation } from './components/Navigation';
import { SummaryCards } from './components/SummaryCards';
import { EmployeeTable } from './components/EmployeeTable';
import { SlipGajiModal } from './components/SlipGajiModal';
import { ExportModal } from './components/ExportModal';
import { TunjanganView } from './components/TunjanganView';
import { PotonganView } from './components/PotonganView';
import { RiwayatView } from './components/RiwayatView';
import { ManageEmployeeModal } from './components/ManageEmployeeModal';
import { BankClearingSummary } from './components/BankClearingSummary';
import { RekapInstansi } from './components/RekapInstansi';
import { ImportExcelModal } from './components/ImportExcelModal';
import { ChevronDown, Download, Filter, HelpCircle, FileCheck, CheckCircle, ShieldAlert, Award, AlertCircle, FileSpreadsheet } from 'lucide-react';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem>('laporan'); // Laporan / Rekap is default as per design
  const [selectedPeriode, setSelectedPeriode] = useState<string>('Agustus 2026'); // Matches the updated mockData periods
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Data State with LocalStorage persistence
  const [rekapData, setRekapData] = useState<Record<string, RekapBulanan>>(() => {
    try {
      const saved = localStorage.getItem('pppk_payroll_rekap_data');
      return saved ? JSON.parse(saved) : REKAP_PERIODE;
    } catch {
      return REKAP_PERIODE;
    }
  });

  // Verification & Approval State with LocalStorage persistence
  const [lockedPeriods, setLockedPeriods] = useState<Record<string, { status: 'DRAFT' | 'VERIFIED' | 'APPROVED'; spmNumber?: string }>>(() => {
    const defaultLocked = {
      'Agustus 2026': { status: 'DRAFT' as const },
      'Juli 2026': { status: 'APPROVED' as const, spmNumber: 'SPM/2026/VII/0912-B' },
      'Juni 2026': { status: 'APPROVED' as const, spmNumber: 'SPM/2026/VI/0432-A' },
    };
    try {
      const saved = localStorage.getItem('pppk_payroll_locked_periods');
      return saved ? JSON.parse(saved) : defaultLocked;
    } catch {
      return defaultLocked;
    }
  });

  // Save to LocalStorage whenever state changes
  React.useEffect(() => {
    try {
      localStorage.setItem('pppk_payroll_rekap_data', JSON.stringify(rekapData));
    } catch (e) {
      console.error('Failed to save rekapData to localStorage:', e);
    }
  }, [rekapData]);

  React.useEffect(() => {
    try {
      localStorage.setItem('pppk_payroll_locked_periods', JSON.stringify(lockedPeriods));
    } catch (e) {
      console.error('Failed to save lockedPeriods to localStorage:', e);
    }
  }, [lockedPeriods]);

  // Modals state
  const [selectedPegawaiForSlip, setSelectedPegawaiForSlip] = useState<Pegawai | null>(null);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [showManageModal, setShowManageModal] = useState<boolean>(false);
  const [editingPegawai, setEditingPegawai] = useState<Pegawai | null>(null);

  const currentRekap: RekapBulanan = rekapData[selectedPeriode] || rekapData['Agustus 2026'];
  const currentLockInfo = lockedPeriods[selectedPeriode] || { status: 'DRAFT' as const };
  const isLocked = currentLockInfo.status === 'APPROVED';

  // Get flat list of all employees in current rekap
  const allPegawaiFlat: Pegawai[] = currentRekap.unitKerjaList.reduce((acc: Pegawai[], group) => {
    return [...acc, ...group.pegawai];
  }, []);

  // Unique list of units for dropdown selection
  const unitOptions = Array.from(new Set(allPegawaiFlat.map(p => p.unitKerja)));

  // Handler for toggle employee status
  const handleToggleStatus = (pegawaiId: string) => {
    if (isLocked) return;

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

      // Recompute aggregates
      const updatedPegawaiList: Pegawai[] = newUnitList.reduce((acc: Pegawai[], u) => [...acc, ...u.pegawai], []);
      const totalGajiBruto = updatedPegawaiList.reduce((acc, curr) => acc + curr.gajiBruto, 0);
      const totalPotongan = updatedPegawaiList.reduce((acc, curr) => acc + curr.potonganTotal, 0);
      const totalGajiBersih = updatedPegawaiList.reduce((acc, curr) => acc + curr.gajiBersih, 0);
      const jumlahPegawaiDitransfer = updatedPegawaiList.filter(p => p.status === 'AKTIF').length;

      updated[selectedPeriode] = {
        ...current,
        totalGajiBruto,
        totalPotongan,
        totalGajiBersih,
        jumlahPegawaiDitransfer,
        unitKerjaList: groupPegawaiByUnit(updatedPegawaiList),
      };

      return updated;
    });
  };

  const handleSelectPeriodeFromRiwayat = (periode: string) => {
    setSelectedPeriode(periode);
    setActiveNav('laporan');
  };

  // Add/Edit Employee Save Handler
  const handleSaveEmployee = (updatedPegawai: Pegawai) => {
    if (isLocked) return;

    setRekapData((prev) => {
      const updated = { ...prev };
      const current = updated[selectedPeriode];
      if (!current) return prev;

      // Flatten list of existing employees
      const flatList: Pegawai[] = current.unitKerjaList.reduce((acc: Pegawai[], u) => [...acc, ...u.pegawai], []);

      const index = flatList.findIndex(p => p.id === updatedPegawai.id);
      let newFlatList = [...flatList];
      if (index > -1) {
        newFlatList[index] = updatedPegawai;
      } else {
        newFlatList.push(updatedPegawai);
      }

      // Recompute aggregates
      const totalGajiBruto = newFlatList.reduce((acc, curr) => acc + curr.gajiBruto, 0);
      const totalPotongan = newFlatList.reduce((acc, curr) => acc + curr.potonganTotal, 0);
      const totalGajiBersih = newFlatList.reduce((acc, curr) => acc + curr.gajiBersih, 0);
      const jumlahPegawaiDitransfer = newFlatList.filter(p => p.status === 'AKTIF').length;

      updated[selectedPeriode] = {
        ...current,
        totalGajiBruto,
        totalPotongan,
        totalGajiBersih,
        jumlahPegawaiDitransfer,
        unitKerjaList: groupPegawaiByUnit(newFlatList),
      };

      return updated;
    });

    setShowManageModal(false);
    setEditingPegawai(null);
  };

  // Excel / CSV Importer Handler
  const handleImportData = (importedPegawai: Pegawai[], overwrite: boolean) => {
    if (isLocked) return;

    setRekapData((prev) => {
      const updated = { ...prev };
      const current = updated[selectedPeriode];
      if (!current) return prev;

      // Get current employees in the period or empty out if Overwriting
      const existingPegawaiList: Pegawai[] = overwrite
        ? []
        : current.unitKerjaList.reduce((acc: Pegawai[], u) => [...acc, ...u.pegawai], []);

      // Avoid duplication of NIP if merge
      const newFlatList = [...existingPegawaiList];
      importedPegawai.forEach((imported) => {
        const dupeIndex = newFlatList.findIndex(p => p.nip === imported.nip);
        if (dupeIndex > -1) {
          // Replace matching NIP
          newFlatList[dupeIndex] = imported;
        } else {
          newFlatList.push(imported);
        }
      });

      // Recompute aggregates
      const totalGajiBruto = newFlatList.reduce((acc, curr) => acc + curr.gajiBruto, 0);
      const totalPotongan = newFlatList.reduce((acc, curr) => acc + curr.potonganTotal, 0);
      const totalGajiBersih = newFlatList.reduce((acc, curr) => acc + curr.gajiBersih, 0);
      const jumlahPegawaiDitransfer = newFlatList.filter(p => p.status === 'AKTIF').length;

      updated[selectedPeriode] = {
        ...current,
        totalGajiBruto,
        totalPotongan,
        totalGajiBersih,
        jumlahPegawaiDitransfer,
        unitKerjaList: groupPegawaiByUnit(newFlatList),
      };

      return updated;
    });

    setShowImportModal(false);
  };

  // Approve / lock payroll period
  const handleApprovePayroll = () => {
    const confirmApprove = window.confirm(
      `Apakah Anda yakin ingin MENYETUJUI & MENGESAHKAN dokumen gaji untuk Periode ${selectedPeriode}?\n\nTindakan ini akan mengunci seluruh rincian gaji, menghasilkan Nomor SPM resmi, dan melarang modifikasi data lebih lanjut.`
    );
    if (!confirmApprove) return;

    const romanMonth = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const currentMonth = new Date().getMonth();
    const spmNum = `SPM/2026/${romanMonth[currentMonth]}/${Math.floor(1000 + Math.random() * 9000)}-B`;

    setLockedPeriods(prev => ({
      ...prev,
      [selectedPeriode]: {
        status: 'APPROVED',
        spmNumber: spmNum
      }
    }));
  };

  const handleVerifyPayroll = () => {
    setLockedPeriods(prev => ({
      ...prev,
      [selectedPeriode]: {
        ...prev[selectedPeriode],
        status: 'VERIFIED'
      }
    }));
  };

  const handleResetPayrollStatus = () => {
    const confirmReset = window.confirm(`Buka kembali kunci dokumen gaji ${selectedPeriode} ke status DRAFT?`);
    if (!confirmReset) return;

    setLockedPeriods(prev => ({
      ...prev,
      [selectedPeriode]: {
        status: 'DRAFT'
      }
    }));
  };

  // Toggle Lock/Unlock from within the RekapInstansi view directly
  const handleToggleLockInstansi = () => {
    if (isLocked) {
      handleResetPayrollStatus();
    } else {
      handleVerifyPayroll();
    }
  };

  return (
    <div className="bg-[#f3f4f6] text-slate-800 antialiased flex flex-col md:flex-row min-h-screen pb-16 md:pb-0">
      {/* Navigation Drawer & Shell */}
      <Navigation activeNav={activeNav} onSelectNav={setActiveNav} />

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto md:ml-[260px] pb-24 md:pb-8 pt-4 md:pt-6 px-4 md:px-6 flex flex-col gap-6">

        {/* Top Header & Period Selector */}
        <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                Sistem Bendahara Gaji
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Rekap Gaji Bulanan
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Otorisasi payroll, verifikasi anggaran belanja pegawai, and kelola rincian slip transfer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Period selector dropdown matching screenshot */}
            <div className="relative flex-1 sm:w-48">
              <select
                value={selectedPeriode}
                onChange={(e) => setSelectedPeriode(e.target.value)}
                className="w-full h-11 appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 pr-10 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white shadow-xs cursor-pointer transition-colors"
              >
                {PERIODE_LIST.map((per) => (
                  <option key={per} value={per}>
                    {per}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>

            {/* Reset Data Button to clear LocalStorage persistence */}
            <button
              onClick={() => {
                const confirmReset = window.confirm(
                  "Apakah Anda yakin ingin MERESET data ke pengaturan awal? Semua perubahan, penambahan, dan impor data baru akan dihapus permanen."
                );
                if (confirmReset) {
                  localStorage.removeItem('pppk_payroll_rekap_data');
                  localStorage.removeItem('pppk_payroll_locked_periods');
                  window.location.reload();
                }
              }}
              className="h-11 px-4 border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              title="Reset Data ke Default"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Reset</span>
            </button>

            {/* Impor Gaji (Excel/CSV) Button */}
            <button
              onClick={() => {
                if (isLocked) {
                  alert('Tidak dapat mengimpor data karena status bulan ini sudah disahkan.');
                } else {
                  setShowImportModal(true);
                }
              }}
              className={`h-11 px-5 border rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isLocked
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-indigo-600'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Impor Excel</span>
            </button>

            {/* Ekspor PDF Button */}
            <button
              onClick={() => setShowExportModal(true)}
              className="h-11 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/10 active:scale-98 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor PDF / CSV</span>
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
        ) : activeNav === 'rekap-instansi' ? (
          <RekapInstansi
            pegawaiList={allPegawaiFlat}
            isLocked={isLocked}
            onToggleLock={handleToggleLockInstansi}
            onApprove={handleApprovePayroll}
            isApproved={currentLockInfo.status === 'APPROVED'}
          />
        ) : (
          <>
            {/* ALUR VERIFIKASI & PENGESAHAN DOKUMEN GAJI BANNER */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-600"></div>
              <div className="flex items-start gap-3.5 pl-2">
                <div className={`p-2.5 rounded-xl ${
                  currentLockInfo.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600' :
                  currentLockInfo.status === 'VERIFIED' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Alur Pengesahan Dokumen Gaji</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide uppercase border ${
                      currentLockInfo.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      currentLockInfo.status === 'VERIFIED' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {currentLockInfo.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {currentLockInfo.status === 'APPROVED'
                      ? `Disetujui dengan No. SPM resmi: ${currentLockInfo.spmNumber}. Semua nominal pembayaran terkunci.`
                      : currentLockInfo.status === 'VERIFIED'
                      ? 'Telah diverifikasi oleh Bendahara Madya. Silakan klik Sahkan untuk mengunci.'
                      : 'Berstatus Draft. Anda bebas mengedit, menghapus, atau menambah rincian pembayaran pegawai.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full md:w-auto self-stretch md:self-auto justify-end">
                {currentLockInfo.status === 'DRAFT' && (
                  <button
                    onClick={handleVerifyPayroll}
                    className="px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Tandai Terverifikasi
                  </button>
                )}

                {currentLockInfo.status !== 'APPROVED' ? (
                  <button
                    onClick={handleApprovePayroll}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/10 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Sahkan Gaji</span>
                  </button>
                ) : (
                  <button
                    onClick={handleResetPayrollStatus}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Buka Kunci Dokumen
                  </button>
                )}
              </div>
            </section>

            {/* Summary Cards (Bento grid matching screenshot) */}
            <SummaryCards
              rekap={currentRekap}
              onCardClick={(type) => {
                if (type === 'potongan') setActiveNav('potongan');
                if (type === 'bruto') setActiveNav('tunjangan');
              }}
            />

            {/* Rekap Kliring Bank & Likuiditas Transfer */}
            <BankClearingSummary pegawaiList={allPegawaiFlat} />

            {/* Detailed Data Table / List matching screenshot */}
            <EmployeeTable
              unitKerjaList={currentRekap.unitKerjaList}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectPegawai={(pegawai) => setSelectedPegawaiForSlip(pegawai)}
              onToggleStatus={handleToggleStatus}
              onAddPegawai={() => {
                setEditingPegawai(null);
                setShowManageModal(true);
              }}
              onEditPegawai={(pegawai) => {
                setEditingPegawai(pegawai);
                setShowManageModal(true);
              }}
              isLocked={isLocked}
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

      {/* Import Excel Modal */}
      {showImportModal && (
        <ImportExcelModal
          onClose={() => setShowImportModal(false)}
          onImport={handleImportData}
        />
      )}

      {/* Manage Employee Modal (Add / Edit) */}
      {showManageModal && (
        <ManageEmployeeModal
          pegawai={editingPegawai}
          unitOptions={unitOptions}
          onClose={() => {
            setShowManageModal(false);
            setEditingPegawai(null);
          }}
          onSave={handleSaveEmployee}
        />
      )}
    </div>
  );
}
