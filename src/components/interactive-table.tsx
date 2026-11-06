"use client";

import React, { useState, useMemo } from "react";
import { Search, ArrowUpDown, LayoutGrid, Table as TableIcon } from "lucide-react";

export interface TableColumn {
  key: string;
  label: string;
  highlight?: boolean;
}

export interface TableRow {
  id: string | number;
  [key: string]: string | number | boolean | React.ReactNode | undefined;
}

interface InteractiveTableProps {
  columns: TableColumn[];
  rows: TableRow[];
  title?: string;
  defaultView?: "table" | "cards";
}

export function InteractiveTable({
  columns,
  rows,
  defaultView = "table",
}: InteractiveTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"table" | "cards">(defaultView);

  const filteredRows = useMemo(() => {
    let result = [...rows];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((row) =>
        Object.values(row).some((val) =>
          String(val).toLowerCase().includes(q)
        )
      );
    }

    if (sortKey) {
      result.sort((a, b) => {
        const valA = String(a[sortKey] || "");
        const valB = String(b[sortKey] || "");
        return sortOrder === "asc"
          ? valA.localeCompare(valB, "pt-BR")
          : valB.localeCompare(valA, "pt-BR");
      });
    }

    return result;
  }, [rows, searchTerm, sortKey, sortOrder]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  return (
    <div className="space-y-3 my-6">
      {/* Top Filter and View Switch Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Search Filter */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filtrar dados da tabela..."
            className="w-full h-9 pl-8 pr-3 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs font-mono text-zinc-200 placeholder:text-zinc-500 focus:border-[#a7f432] focus:ring-1 focus:ring-[#a7f432]/30 outline-none transition-all"
          />
        </div>

        {/* View Switcher: Table vs Cards (huge for small mobile screens) */}
        <div className="flex items-center gap-1 bg-[#0c0c0c] p-1 rounded-xl border border-[#1f1f1f] self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "table"
                ? "bg-[#141414] text-white border border-[#27272a]"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            title="Visualização em Tabela"
          >
            <TableIcon className="w-3 h-3" />
            <span className="hidden xs:inline">Tabela</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "cards"
                ? "bg-[#141414] text-[#a7f432] border border-[#27272a]"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            title="Visualização em Cards Móveis"
          >
            <LayoutGrid className="w-3 h-3" />
            <span className="hidden xs:inline">Cards</span>
          </button>
        </div>
      </div>

      {/* Render Table or Cards based on viewMode */}
      {viewMode === "table" ? (
        <div className="relative rounded-2xl border border-[#1f1f1f] overflow-x-auto bg-[#0c0c0c]">
          <table className="w-full text-left text-xs font-mono whitespace-nowrap sm:whitespace-normal">
            <thead className="bg-[#141414] text-white border-b border-[#1f1f1f]">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className={`p-3 font-semibold cursor-pointer select-none hover:text-[#a7f432] transition-colors ${
                      col.highlight ? "text-[#a7f432]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span>{col.label}</span>
                      <ArrowUpDown className="w-3 h-3 opacity-60" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f1f1f] text-zinc-300">
              {filteredRows.length > 0 ? (
                filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#141414]/50 transition-colors">
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`p-3 ${col.highlight ? "font-semibold text-[#a7f432]" : ""}`}
                      >
                        {row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="p-6 text-center text-zinc-500 font-mono">
                    Nenhum resultado encontrado para &quot;{searchTerm}&quot;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* Mobile Cards Layout: Perfect for small screens (iPhone SE, Galaxy A series, etc.) */
        <div className="grid grid-cols-1 gap-2.5">
          {filteredRows.length > 0 ? (
            filteredRows.map((row) => (
              <div
                key={row.id}
                className="p-3.5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2 text-xs font-mono"
              >
                {columns.map((col, idx) => (
                  <div
                    key={col.key}
                    className={`flex items-center justify-between py-1 ${
                      idx !== columns.length - 1 ? "border-b border-[#141414]" : ""
                    }`}
                  >
                    <span className="text-zinc-500">{col.label}</span>
                    <span
                      className={`text-right ${
                        col.highlight ? "font-bold text-[#a7f432]" : "text-zinc-200"
                      }`}
                    >
                      {row[col.key]}
                    </span>
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div className="p-6 text-center rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-zinc-500 font-mono text-xs">
              Nenhum resultado encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

