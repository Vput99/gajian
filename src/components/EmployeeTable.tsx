import React, { useState } from 'react';
import { Pegawai, UnitKerjaGroup } from '../types';
import { formatRupiah } from '../data/mockData';
import { Search, UserX, FileText, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';

interface EmployeeTableProps {
  unitKerjaList: UnitKerjaGroup[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectPegawai: (pegawai: Pegawai) => void;
  onToggleStatus: (pegawaiId: string) => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  unitKerjaList,
  searchQuery,
  onSearchChange,
  onSelectPegawai,
  onToggleStatus,
}) => {
  const [visibleUnitsCount, setVisibleUnitsCount] = useState<number>(2); // Start with 2 units as shown in screenshot

  // Filter employees within each unit by search query
  const filteredUnits = unitKerjaList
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

  const displayedUnits = filteredUnits.slice(0, visibleUnitsCount);
  const hasMoreUnits = visibleUnitsCount < filteredUnits.length;

  return (
    <section className="bg-white border border-[#c6c5d4] rounded-xl overflow-hidden flex flex-col shadow-xs">
      {/* Table Header with Title & Search */}
      <div className="p-4 border-b border-[#c6c5d4] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white">
        <div>
          <h3 className="text-xl font-semibold text-[#191c1d]">
            Daftar Pegawai per Unit Kerja
          </h3>
          <p className="text-xs text-[#454652] sm:hidden mt-0.5">
            Klik nama pegawai untuk melihat rincian & slip gaji
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-auto sm:min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#454652]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-9 pl-9 pr-3 border border-[#c6c5d4] rounded-full text-sm focus:outline-none focus:border-[#000666] focus:ring-2 focus:ring-[#000666]/10 transition-all placeholder:text-[#767683]"
            placeholder="Cari NIP / Nama..."
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#454652] hover:text-[#191c1d]"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Table for Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#f3f4f5] border-b border-[#c6c5d4] sticky top-0 z-10">
            <tr>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652]">
                Pegawai & Unit
              </th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-right">
                Gaji Bersih
              </th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-center">
                Status
              </th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#454652] text-center">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#c6c5d4]">
            {displayedUnits.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-[#454652] text-sm">
                  Tidak ada pegawai yang cocok dengan kata kunci "{searchQuery}"
                </td>
              </tr>
            ) : (
              displayedUnits.map((group) => (
                <React.Fragment key={group.namaUnit}>
                  {/* Unit Kerja Header Row */}
                  <tr className="bg-[#f3f4f5]">
                    <td
                      colSpan={4}
                      className="px-4 py-2.5 font-bold text-[#454652] text-xs uppercase tracking-wider"
                    >
                      {group.namaUnit} ({group.pegawai.length} Pegawai)
                    </td>
                  </tr>

                  {/* Employees in this unit */}
                  {group.pegawai.map((peg) => (
                    <tr
                      key={peg.id}
                      onClick={() => onSelectPegawai(peg)}
                      className="hover:bg-[#f8f9fa] transition-colors cursor-pointer group"
                    >
                      {/* Pegawai & Unit */}
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-[#191c1d] group-hover:text-[#000666] group-hover:underline">
                            {peg.nama}
                          </span>
                        </div>
                        <div className="text-xs text-[#454652]">
                          NIP: {peg.nip} | {peg.jabatan}
                        </div>
                      </td>

                      {/* Gaji Bersih */}
                      <td className="p-4 text-right font-mono text-sm font-bold text-[#000666]">
                        {formatRupiah(peg.gajiBersih)}
                      </td>

                      {/* Status */}
                      <td className="p-4 text-center">
                        {peg.status === 'AKTIF' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#1b6d24]/10 text-[#1b6d24] text-[11px] font-semibold">
                            AKTIF
                          </span>
                        ) : peg.status === 'PENSIUN' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#e7e8e9] text-[#454652] text-[11px] font-semibold">
                            PENSIUN
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#e0e0ff] text-[#000767] text-[11px] font-semibold">
                            {peg.status}
                          </span>
                        )}
                      </td>

                      {/* Aksi */}
                      <td
                        className="p-4 text-center"
                        onClick={(e) => e.stopPropagation()} // Prevent row click when pressing action buttons
                      >
                        <div className="flex items-center justify-center gap-2">
                          {peg.status === 'AKTIF' ? (
                            <button
                              onClick={() => onToggleStatus(peg.id)}
                              title="Nonaktifkan Pegawai"
                              className="text-[#ba1a1a] hover:bg-[#ffdad6] px-2 py-1 rounded text-xs transition-colors flex items-center gap-1 font-medium"
                            >
                              <UserX className="w-4 h-4" />
                              <span className="hidden xl:inline">Nonaktifkan</span>
                            </button>
                          ) : (
                            <button
                              disabled
                              title="Pegawai sudah berstatus nonaktif/pensiun"
                              className="opacity-50 cursor-not-allowed p-1 text-[#454652]"
                            >
                              <UserX className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => onSelectPegawai(peg)}
                            title="Lihat Slip Gaji"
                            className="text-[#000666] hover:bg-[#e0e0ff] p-1.5 rounded transition-colors"
                          >
                            <FileText className="w-4 h-4" />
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
      <div className="md:hidden flex flex-col divide-y divide-[#c6c5d4]">
        {displayedUnits.length === 0 ? (
          <div className="p-8 text-center text-[#454652] text-sm">
            Tidak ada pegawai yang cocok dengan kata kunci "{searchQuery}"
          </div>
        ) : (
          displayedUnits.map((group) => (
            <div key={group.namaUnit} className="flex flex-col">
              {/* Unit Kerja header for mobile */}
              <div className="p-2.5 bg-[#f3f4f5] font-bold text-xs text-[#454652] px-4 uppercase tracking-wider">
                {group.namaUnit} ({group.pegawai.length} Pegawai)
              </div>

              {/* Employee cards */}
              {group.pegawai.map((peg) => (
                <div
                  key={peg.id}
                  onClick={() => onSelectPegawai(peg)}
                  className="p-4 flex flex-col gap-2 hover:bg-[#f8f9fa] active:bg-[#f3f4f5] transition-colors cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-sm text-[#191c1d]">
                        {peg.nama}
                      </div>
                      <div className="text-xs text-[#454652] mt-0.5">
                        {peg.nip}
                      </div>
                      <div className="text-xs text-[#454652] mt-0.5 font-medium">
                        {peg.jabatan} — Gol. {peg.golongan}
                      </div>
                    </div>

                    <div
                      className="flex flex-col items-end gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {peg.status === 'AKTIF' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#1b6d24]/10 text-[#1b6d24] text-[10px] font-semibold">
                          AKTIF
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#e7e8e9] text-[#454652] text-[10px] font-semibold">
                          {peg.status}
                        </span>
                      )}

                      {peg.status === 'AKTIF' && (
                        <button
                          onClick={() => onToggleStatus(peg.id)}
                          className="text-[#ba1a1a] text-xs flex items-center gap-1 hover:underline font-medium"
                        >
                          <UserX className="w-3.5 h-3.5" /> Nonaktifkan
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-[#c6c5d4] border-dashed">
                    <span className="text-sm font-medium text-[#191c1d]">
                      Gaji Bersih
                    </span>
                    <span className="text-sm font-mono font-bold text-[#000666]">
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
      <div className="p-3 bg-white border-t border-[#c6c5d4] flex justify-center">
        {hasMoreUnits ? (
          <button
            onClick={() => setVisibleUnitsCount(unitKerjaList.length)}
            className="text-xs font-semibold text-[#000666] hover:bg-[#f3f4f5] px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
          >
            <span>Muat Lebih Banyak</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        ) : (
          <span className="text-xs text-[#454652] py-1 font-medium">
            Semua {filteredUnits.reduce((acc, g) => acc + g.pegawai.length, 0)} data pegawai ditampilkan
          </span>
        )}
      </div>
    </section>
  );
};
