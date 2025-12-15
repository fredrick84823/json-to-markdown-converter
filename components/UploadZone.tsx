import React, { useRef, useState } from 'react';
import { UploadCloud, FileJson, AlertCircle } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
  errorMsg?: string;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, isLoading, errorMsg }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/json" || file.name.endsWith(".json")) {
        onFileSelect(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative group cursor-pointer 
          rounded-2xl border-2 border-dashed transition-all duration-300 ease-out
          flex flex-col items-center justify-center py-12 px-4
          ${isDragging 
            ? 'border-tech-400 bg-tech-500/10 scale-[1.01] shadow-[0_0_30px_rgba(56,189,248,0.2)]' 
            : 'border-slate-700 bg-slate-800/50 hover:border-tech-500/50 hover:bg-slate-800'
          }
        `}
      >
        <input
          type="file"
          accept=".json"
          ref={fileInputRef}
          onChange={handleChange}
          className="hidden"
          disabled={isLoading}
        />

        <div className={`
          p-5 rounded-full mb-4 transition-transform duration-300
          ${isDragging ? 'bg-tech-500/20 scale-110' : 'bg-slate-700/50 group-hover:scale-110'}
        `}>
          {isLoading ? (
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-tech-400" />
          ) : (
            <UploadCloud className={`w-10 h-10 ${isDragging ? 'text-tech-300' : 'text-slate-400 group-hover:text-tech-400'}`} />
          )}
        </div>

        <h3 className="text-lg font-semibold text-slate-200 mb-2">
          {isLoading ? 'Processing Data...' : 'Upload JSON File'}
        </h3>
        
        <p className="text-sm text-slate-400 max-w-sm text-center">
          Drag & drop your file here, or click to browse. 
          <br/>
          <span className="text-xs opacity-70">Supports .json files</span>
        </p>

        {/* Decoration */}
        <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
           <FileJson className="w-5 h-5 text-tech-500/40" />
        </div>
      </div>

      {errorMsg && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-200 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span className="text-sm">{errorMsg}</span>
        </div>
      )}
    </div>
  );
};