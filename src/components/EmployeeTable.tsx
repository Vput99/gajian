import React, { useState } from 'react';
import { Pegawai, UnitKerjaGroup } from '../types';
import { formatRupiah } from '../data/mockData';
import { Search, UserX, FileText, ChevronDown, Plus, Edit2, AlertCircle, Filter } from 'lucide-react';

interface EmployeeTableProps {
  unitKerjaList: UnitKerjaGroup[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectPegawai: (pegawai: Pegawai) => void;
  onToggleStatus: (pegawaiId: string) => void;
  onAddPegawai?: () => void;
  onEditPegawai?: (pegawai: Pegawai) => void;
  isLocked?: boolean;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  unitKerjaList,
  searchQuery,
  onSearchChange,
  onSelectPegawai,
  onToggleStatus,
  onAddPegawai,
  onEditPegawai,
  isLocked = false,
}) => {
  const [visibleUnitsCount, setVisibleUnitsCount] = useState<number>(2); // Start with 2 units as shown in screenshot
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<string>('ALL');

  // Extract all unique units from the provided list
  const allUnits = Array.from(new Set(unitKerjaList.map(group => group.namaUnit))).sort();

  // Filter groups first by selectedUnitFilter
  const filteredByUnit = selectedUnitFilter === 'ALL'
    ? unitKerjaList
    : unitKerjaList.filter(group => group.namaUnit === selectedUnitFilter);

  // Filter employees within each unit by search query
  const filteredUnits = filteredByUnit
    .map((group) => {
      const filteredPegawai = group.pegawai.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.nama.toLowerCase().includes(q) ||
          p.nip.toLowerCase().includes(q) ||
          p.jabatan.toLowerCase().includes(q)
        );
      });
      return {
        ...group,
        pegawai: filteredPegawai,
      };
    })
    .filter((group) => group.pegawai.length > 0);

  // If filtered by a specific unit, we display it completely without pagination constraints
  const finalVisibleUnits = selectedUnitFilter !== 'ALL'
    ? filteredUnits
    : filteredUnits.slice(0, visibleUnitsCount);

  const hasMoreUnits = selectedUnitFilter === 'ALL' && visibleUnitsCount < filteredUnits.length;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-sm">
      {/* Table Header with Title & Search & Add Button */}
      <div className="p-5 border-b border-slate-200/80 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Daftar Pegawai per Unit Kerja
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Klik nama pegawai untuk melihat rincian slip gaji, atau gunakan aksi pengeditan di bawah.
          </p>
        </div>

        {/* Action Controls, Unit Filter, Search Bar */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full xl:w-auto">
          {/* Unit Filter Dropdown */}
          <div className="relative flex-1 sm:w-56">
            <Filter className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={selectedUnitFilter}
              onChange={(e) => setSelectedUnitFilter(e.target.value)}
              className="w-full h-10 pl-9 pr-8 appearance-none border border-slate-200 rounded-full text-xs font-semibold bg-slate-50/50 hover:bg-slate-50 focus:outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition-colors"
            >
              <option value="ALL">Semua Instansi / Unit Kerja</option>
              {allUnits.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 sm:w-52">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-10 pl-9 pr-8 border border-slate-200 rounded-full text-xs bg-slate-50/50 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15 transition-all placeholder:text-slate-400"
              placeholder="Cari NIP / Nama..."
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            )}
          </div>

          {/* Add Employee Button (only if not locked) */}
          {onAddPegawai && (
            <button
              onClick={onAddPegawai}
              disabled={isLocked}
              className={`h-10 px-4 rounded-full text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                isLocked
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-98 shadow-indigo-600/10'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Pegawai</span>
            </button>
          )}
        </div>
      </div>

      {/* Lock Warning Banner if payroll locked */}
      {isLocked && (
        <div className="bg-amber-50 border-b border-amber-200/60 px-5 py-3 flex items-center gap-2 text-amber-800 text-xs font-medium">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          <span>Status dokumen Gaji bulan ini telah <strong>DISAHKAN</strong>. Mode pengeditan, penonaktifan, atau penambahan data terkunci sementara.</span>
        </div>
      )}

      {/* Table for Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
            <tr>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Pegawai & Jabatan
              </th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
                Gaji Bersih
              </th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">
                Status
              </th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">
                Aksi Bendahara
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {finalVisibleUnits.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-10 text-center text-slate-400 text-sm">
                  Tidak ada pegawai yang cocok dengan filter / pencarian "{searchQuery}"
                </td>
              </tr>
            ) : (
              finalVisibleUnits.map((group) => (
                <React.Fragment key={group.namaUnit}>
                  {/* Unit Kerja Header Row */}
                  <tr className="bg-slate-50/70 border-y border-slate-150">
                    <td
                      colSpan={4}
                      className="px-4 py-3 font-extrabold text-slate-600 text-xs uppercase tracking-wider"
                    >
                      {group.namaUnit} ({group.pegawai.length} Pegawai)
                    </td>
                  </tr>

                  {/* Employees in this unit */}
                  {group.pegawai.map((peg) => (
                    <tr
                      key={peg.id}
                      onClick={() => onSelectPegawai(peg)}
                      className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                    >
                      {/* Pegawai & Unit */}
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-800 group-hover:text-indigo-600 group-hover:underline">
                            {peg.nama}
                          </span>
                          <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold">
                            {peg.golongan}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 mt-1">
                          NIP: {peg.nip} | <span className="text-slate-500 font-semibold">{peg.jabatan}</span>
                        </div>
                      </td>

                      {/* Gaji Bersih */}
                      <td className="p-4 text-right font-mono text-sm font-bold text-indigo-600">
                        {formatRupiah(peg.gajiBersih)}
                      </td>

                      {/* Status */}
                      <td className="p-4 text-center">
                        {peg.status === 'AKTIF' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-100/70 text-emerald-700 text-[10px] font-extrabold">
                            AKTIF
                          </span>
                        ) : peg.status === 'PENSIUN' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-extrabold">
                            PENSIUN
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-extrabold">
                            {peg.status}
                          </span>
                        )}
                      </td>

                      {/* Aksi */}
                      <td
                        className="p-4 text-center"
                        onClick={(e) => e.stopPropagation()} // Prevent row click when pressing action buttons
                      >
                        <div className="flex items-center justify-center gap-1.5">
                          {/* Edit Button */}
                          {onEditPegawai && (
                            <button
                              onClick={() => onEditPegawai(peg)}
                              disabled={isLocked}
                              title="Edit Gaji & Data"
                              className={`p-1.5 rounded-lg transition-colors border cursor-pointer ${
                                isLocked
                                  ? 'opacity-35 cursor-not-allowed border-slate-200 text-slate-400'
                                  : 'border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                              }`}
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {peg.status === 'AKTIF' ? (
                            <button
                              onClick={() => !isLocked && onToggleStatus(peg.id)}
                              disabled={isLocked}
                              title="Nonaktifkan Pegawai"
                              className={`p-1.5 rounded-lg transition-colors border cursor-pointer ${
                                isLocked
                                  ? 'opacity-35 cursor-not-allowed border-slate-200 text-slate-400'
                                  : 'border-slate-200 hover:border-rose-300 text-rose-600 hover:text-rose-700 hover:bg-rose-50'
                              }`}
                            >
                              <UserX className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              disabled
                              title="Pegawai sudah nonaktif"
                              className="opacity-30 cursor-not-allowed p-1.5 text-slate-400 border border-slate-250 rounded-lg"
                            >
                              <UserX className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            onClick={() => onSelectPegawai(peg)}
                            title="Lihat Slip Gaji"
                            className="text-indigo-600 hover:bg-indigo-50 p-1.5 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* List Cards for Mobile */}
      <div className="md:hidden flex flex-col divide-y divide-slate-200">
        {finalVisibleUnits.length === 0 ? (
          <div className="p-10 text-center text-slate-400 text-sm">
            Tidak ada pegawai yang cocok dengan filter / pencarian "{searchQuery}"
          </div>
        ) : (
          finalVisibleUnits.map((group) => (
            <div key={group.namaUnit} className="flex flex-col">
              {/* Unit Kerja header for mobile */}
              <div className="p-3 bg-slate-100 font-extrabold text-xs text-slate-500 px-4 uppercase tracking-wider">
                {group.namaUnit} ({group.pegawai.length} Pegawai)
              </div>

              {/* Employee cards */}
              {group.pegawai.map((peg) => (
                <div
                  key={peg.id}
                  onClick={() => onSelectPegawai(peg)}
                  className="p-4 flex flex-col gap-2 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-sm text-slate-800">
                        {peg.nama}
                      </div>
                      <div className="text-xs text-slate-400 mt-1 font-mono">
                        {peg.nip}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 font-medium">
                        {peg.jabatan} — Gol. <span className="font-bold">{peg.golongan}</span>
                      </div>
                    </div>

                    <div
                      className="flex flex-col items-end gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {peg.status === 'AKTIF' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-extrabold">
                          AKTIF
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[9px] font-extrabold">
                          {peg.status}
                        </span>
                      )}

                      {!isLocked && (
                        <div className="flex items-center gap-2 mt-1">
                          {onEditPegawai && (
                            <button
                              onClick={() => onEditPegawai(peg)}
                              className="text-indigo-600 text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Edit2 className="w-3 h-3" /> Edit
                            </button>
                          )}
                          {peg.status === 'AKTIF' && (
                            <button
                              onClick={() => onToggleStatus(peg.id)}
                              className="text-rose-600 text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <UserX className="w-3 h-3" /> Tutup
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2.5 border-t border-slate-100 border-dashed">
                    <span className="text-xs font-semibold text-slate-500">
                      Gaji Bersih Diterima
                    </span>
                    <span className="text-sm font-mono font-extrabold text-indigo-600">
                      {formatRupiah(peg.gajiBersih)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Footer / Muat Lebih Banyak button matching screenshot */}
      <div className="p-4 bg-slate-50/50 border-t border-slate-200 flex justify-center">
        {hasMoreUnits ? (
          <button
            onClick={() => setVisibleUnitsCount(unitKerjaList.length)}
            className="text-xs font-bold text-indigo-600 hover:bg-slate-100 px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1 shadow-xs bg-white border border-slate-200 cursor-pointer"
          >
            <span>Muat Lebih Banyak Unit ({unitKerjaList.length - visibleUnitsCount})</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        ) : (
          <span className="text-xs text-slate-500 py-1 font-bold">
            Semua {filteredUnits.reduce((acc, g) => acc + g.pegawai.length, 0)} data pegawai dari {filteredUnits.length} unit telah ditampilkan
          </span>
        )}
      </div>
    </section>
  );
};
