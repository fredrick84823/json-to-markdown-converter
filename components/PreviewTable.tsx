import React from 'react';
import { Table, LayoutGrid } from 'lucide-react';
import { FlatRow } from '../types';

interface PreviewTableProps {
  data: FlatRow[];
  headers: string[];
}

export const PreviewTable: React.FC<PreviewTableProps> = ({ data, headers }) => {
  return (
    <div className="flex flex-col h-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-700 bg-slate-900/50 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-blue-500/10 rounded-lg">
             <Table className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="font-semibold text-slate-200">Data Preview</h2>
        </div>
        <div className="flex gap-2">
           <span className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
            {data.length} rows
          </span>
          <span className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
            {headers.length} cols
          </span>
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-auto relative scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
        {data.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2">
                <LayoutGrid className="w-8 h-8 opacity-20" />
                <p>No data to display</p>
            </div>
        ) : (
            <table className="w-full text-sm text-left border-collapse">
            <thead className="text-xs uppercase bg-slate-900/90 text-slate-400 sticky top-0 z-10 shadow-lg backdrop-blur-sm">
                <tr>
                {headers.map(header => (
                    <th 
                    key={header} 
                    className="px-4 py-3 whitespace-nowrap border-b border-r border-slate-700 last:border-r-0 min-w-[150px] font-mono tracking-wider"
                    >
                    {header}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
                {data.map((row, index) => (
                <tr 
                    key={index} 
                    className="bg-transparent hover:bg-slate-700/30 transition-colors"
                >
                    {headers.map(header => (
                    <td 
                        key={`${index}-${header}`} 
                        className="px-4 py-2 border-r border-slate-700/50 last:border-r-0 max-w-[250px] truncate text-slate-300 font-light" 
                        title={String(row[header] || '')}
                    >
                        {String(row[header] !== undefined && row[header] !== null ? row[header] : '')}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
            </table>
        )}
      </div>
    </div>
  );
};