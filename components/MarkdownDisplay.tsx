import React, { useState } from 'react';
import { FileText, Copy, Check, Download, Terminal } from 'lucide-react';

interface MarkdownDisplayProps {
  markdown: string;
  fileName: string;
}

export const MarkdownDisplay: React.FC<MarkdownDisplayProps> = ({ markdown, fileName }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleDownload = () => {
    if (!markdown) return;
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName || "data"}_converted.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
           <div className="p-1.5 bg-purple-500/10 rounded-lg">
             <FileText className="w-5 h-5 text-purple-400" />
           </div>
          <h2 className="font-semibold text-slate-200">Markdown Output</h2>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            disabled={!markdown}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white hover:border-slate-600 transition-all disabled:opacity-50"
          >
            {copyStatus === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-400" />
                <span className="text-green-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 group-hover:text-purple-400 transition-colors" />
                <span>Copy</span>
              </>
            )}
          </button>
          
          <button 
            onClick={handleDownload}
            disabled={!markdown}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-tech-600 text-white border border-transparent hover:bg-tech-500 hover:shadow-[0_0_10px_rgba(14,165,233,0.3)] transition-all disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Code Editor Area */}
      <div className="flex-1 bg-slate-950 p-4 overflow-auto relative group">
        {!markdown ? (
             <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2">
             <Terminal className="w-8 h-8 opacity-20" />
             <p className="font-mono text-sm">Waiting for input...</p>
         </div>
        ) : (
            <pre className="font-mono text-xs md:text-sm text-green-400/90 whitespace-pre leading-relaxed font-light">
            {markdown}
            </pre>
        )}
      </div>
    </div>
  );
};