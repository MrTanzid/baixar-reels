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
  defaultView?: "auto" | "table" | "cards";
  lang?: "pt" | "en";
}

export function InteractiveTable({
  columns,
  rows,
  defaultView = "auto",
  lang = "pt",
}: InteractiveTableProps) {
  const isEn = lang === "en";
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"auto" | "table" | "cards">(defaultView);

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
          ? valA.localeCompare(valB, isEn ? "en-US" : "pt-BR")
          : valB.localeCompare(valA, isEn ? "en-US" : "pt-BR");
      });
    }

    return result;
  }, [rows, searchTerm, sortKey, sortOrder, isEn]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const showTable = viewMode === "table" || viewMode === "auto";
  const showCards = viewMode === "cards" || viewMode === "auto";

  const renderTable = (wrapperClass: string) => (
    <div className={`${wrapperClass} relative rounded-2xl border border-[#1f1f23] overflow-x-auto bg-[#0c0c0c]`}>
      <table className="w-full text-left text-xs font-mono whitespace-nowrap sm:whitespace-normal">
        <thead className="bg-[#141417] text-white border-b border-[#1f1f23]">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key)}
                className={`p-3 font-semibold cursor-pointer select-none hover:text-lime transition-colors ${
                  col.highlight ? "text-lime" : ""
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.label}</span>
                  <ArrowUpDown className="w-3 h-3 opacity-70" />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1f1f23] text-zinc-300">
          {filteredRows.length > 0 ? (
            filteredRows.map((row) => (
              <tr key={row.id} className="hover:bg-[#141417]/60 transition-colors">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`p-3 ${col.highlight ? "font-semibold text-lime" : ""}`}
                  >
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="p-6 text-center text-zinc-400 font-mono">
                {isEn
                  ? `No results found for "${searchTerm}".`
                  : `Nenhum resultado encontrado para "${searchTerm}".`}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderCards = (wrapperClass: string) => (
    <div className={`${wrapperClass} grid grid-cols-1 gap-2.5`}>
      {filteredRows.length > 0 ? (
        filteredRows.map((row) => (
          <div
            key={row.id}
            className="p-3.5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f23] space-y-2 text-xs font-mono"
          >
            {columns.map((col, idx) => (
              <div
                key={col.key}
                className={`flex items-start justify-between gap-3 py-1 ${
                  idx !== columns.length - 1 ? "border-b border-[#141417]" : ""
                }`}
              >
                <span className="text-zinc-400 shrink-0">{col.label}</span>
                <span
                  className={`text-right ${
                    col.highlight ? "font-bold text-lime" : "text-zinc-200"
                  }`}
                >
                  {row[col.key]}
                </span>
              </div>
            ))}
          </div>
        ))
      ) : (
        <div className="p-6 text-center rounded-2xl bg-[#0c0c0c] border border-[#1f1f23] text-zinc-400 font-mono text-xs">
          {isEn ? "No results found." : "Nenhum resultado encontrado."}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-3 my-6">
      {/* Top Filter and View Switch Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Search Filter */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isEn ? "Filter table data..." : "Filtrar dados da tabela..."}
            aria-label={isEn ? "Filter table data" : "Filtrar dados da tabela"}
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#0c0c0c] border border-[#1f1f23] text-xs font-mono text-zinc-200 placeholder:text-zinc-400 focus:border-lime outline-none transition-colors"
          />
        </div>

        {/* View Switcher: Table vs Cards */}
        <div className="flex items-center gap-1 bg-[#0c0c0c] p-1 rounded-xl border border-[#1f1f23] self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-[#141417] text-white border border-[#27272a]"
                : "text-zinc-400 hover:text-zinc-200 border border-transparent"
            }`}
            title={isEn ? "Table view" : "Visualização em Tabela"}
          >
            <TableIcon className="w-3.5 h-3.5" />
            <span>{isEn ? "Table" : "Tabela"}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === "cards"
                ? "bg-[#141417] text-lime border border-[#27272a]"
                : "text-zinc-400 hover:text-zinc-200 border border-transparent"
            }`}
            title={isEn ? "Card view" : "Visualização em Cards"}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Cards</span>
          </button>
        </div>
      </div>

      {/* Render Table on desktop & Cards on mobile in auto mode, or forced view */}
      {showTable &&
        renderTable(viewMode === "auto" ? "hidden sm:block" : "block")}
      {showCards &&
        renderCards(viewMode === "auto" ? "block sm:hidden" : "grid")}
    </div>
  );
}
