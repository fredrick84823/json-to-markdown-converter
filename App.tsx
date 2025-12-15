import React, { useState } from 'react';
import { UploadZone } from './components/UploadZone';
import { PreviewTable } from './components/PreviewTable';
import { MarkdownDisplay } from './components/MarkdownDisplay';
import { processJsonData } from './services/jsonProcessor';
import { FlatRow } from './types';
import { Zap, Github } from 'lucide-react';

export default function App() {
  const [flattenedData, setFlattenedData] = useState<FlatRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [markdown, setMarkdown] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleFileProcess = (file: File) => {
    setFileName(file.name.replace('.json', ''));
    setIsLoading(true);
    setErrorMsg("");
    setFlattenedData([]);
    setHeaders([]);
    setMarkdown("");

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result;
        if (typeof result !== 'string') throw new Error("File read failed");
        
        const json = JSON.parse(result);
        
        // Use service to process data
        const processed = processJsonData(json);
        
        setFlattenedData(processed.rows);
        setHeaders(processed.headers);
        setMarkdown(processed.markdown);
      } catch (err: any) {
        console.error(err);
        setErrorMsg(err.message || "Failed to parse JSON. Please ensure the format is correct.");
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      setErrorMsg("Error reading file.");
      setIsLoading(false);
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-950 text-slate-200 font-sans selection:bg-tech-500 selection:text-white">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-tech-600/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 flex-1 flex flex-col max-w-7xl">
        
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-tech-400 animate-pulse"></span>
            <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">JSON Processing Unit</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight flex items-center justify-center gap-3">
             <Zap className="w-10 h-10 text-tech-400 fill-tech-400/20" />
             <span>JSON to Markdown</span>
          </h1>
          
          <p className="text-slate-400 max-w-lg mx-auto text-lg leading-relaxed">
            Transform nested JSON data into clean, readable Markdown tables instantly.
            Designed for developers and technical writers.
          </p>
        </header>

        {/* Input Section */}
        <section className="mb-12 max-w-2xl mx-auto w-full">
          <UploadZone 
            onFileSelect={handleFileProcess} 
            isLoading={isLoading} 
            errorMsg={errorMsg} 
          />
        </section>

        {/* Results Section */}
        {flattenedData.length > 0 && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-forwards">
            <div className="h-[600px]">
              <PreviewTable data={flattenedData} headers={headers} />
            </div>
            <div className="h-[600px]">
              <MarkdownDisplay markdown={markdown} fileName={fileName} />
            </div>
          </section>
        )}
        
        {!flattenedData.length && !isLoading && (
            <div className="flex-1 flex flex-col items-center justify-end pb-10 opacity-30">
                <div className="text-center">
                    <p className="text-sm font-mono text-slate-500">System Ready</p>
                </div>
            </div>
        )}

      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 bg-slate-950/50 backdrop-blur-md mt-auto">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} JSON-MD Converter</p>
          <div className="flex gap-4">
             <a href="#" className="hover:text-tech-400 transition-colors flex items-center gap-2">
                <Github className="w-4 h-4" />
                <span>Source</span>
             </a>
          </div>
        </div>
      </footer>
    </div>
  );
}