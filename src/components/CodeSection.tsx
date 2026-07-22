import React, { useState } from 'react';
import { CodeTemplate } from '../types';
import { Check, Copy, FileText, Info } from 'lucide-react';

interface CodeSectionProps {
  template: CodeTemplate;
}

export function CodeSection({ template }: CodeSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(template.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Safe custom highlighting function for Java code
  const highlightJava = (codeText: string) => {
    const lines = codeText.split('\n');
    return lines.map((line, idx) => {
      // Escape HTML entities to avoid issues
      let safeLine = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      // Comments: highlight first to avoid coloring keywords inside comments
      const commentRegex = /(\/\/.*)$/;
      let commentMatch = safeLine.match(commentRegex);
      let commentPart = '';
      if (commentMatch) {
        commentPart = `<span class="text-emerald-500 italic">${commentMatch[1]}</span>`;
        safeLine = safeLine.substring(0, commentMatch.index);
      }

      // Strings
      safeLine = safeLine.replace(/("[^"]*")/g, '<span class="text-amber-500 font-semibold">$1</span>');
      // Chars
      safeLine = safeLine.replace(/('[^']')/g, '<span class="text-amber-600 font-semibold">$1</span>');

      // Keywords
      const keywords = [
        'class', 'public', 'private', 'static', 'void', 'int', 'char', 'boolean',
        'new', 'if', 'else', 'while', 'true', 'false', 'break', 'continue',
        'return', 'import', 'extends', 'implements', 'this', 'interface', 'null'
      ];
      keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'g');
        safeLine = safeLine.replace(regex, `<span class="text-indigo-400 font-bold">${kw}</span>`);
      });

      // Annotations
      safeLine = safeLine.replace(/(@\w+)/g, '<span class="text-violet-400 font-medium">$1</span>');

      // Standard Java SDK Classes
      const javaClasses = [
        'System', 'Scanner', 'String', 'JFrame', 'JButton', 'JLabel', 'JPanel', 'BorderLayout', 
        'GridLayout', 'Font', 'BorderFactory', 'SwingConstants', 'SwingUtilities', 'ActionListener', 
        'ActionEvent', 'UUID', 'List', 'ArrayList', 'HashMap', 'Map', 'Connection', 'DriverManager', 
        'PreparedStatement', 'Statement', 'ResultSet', 'SQLException', 'ObjectOutputStream', 
        'ObjectInputStream', 'FileOutputStream', 'FileInputStream', 'File', 'IOException', 'Serializable',
        'JobApplication', 'TrackerManager', 'TrackerDatabaseHelper', 'Status', 'JobType'
      ];
      javaClasses.forEach(cls => {
        const regex = new RegExp(`\\b${cls}\\b`, 'g');
        safeLine = safeLine.replace(regex, `<span class="text-sky-400 font-medium">$cls</span>`.replace('$cls', cls));
      });

      // Join comment back
      const finalLine = safeLine + commentPart;

      return (
        <div key={idx} className="flex leading-relaxed hover:bg-slate-800/40 px-4 py-0.5 select-text">
          <span className="text-slate-500 text-right pr-4 select-none w-10 text-xs font-mono border-r border-slate-800/60 mr-4">
            {idx + 1}
          </span>
          <span 
            className="text-slate-300 font-mono text-xs whitespace-pre break-all"
            dangerouslySetInnerHTML={{ __html: finalLine || ' ' }}
          />
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* File Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-slate-950 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">{template.filename}</h3>
            <p className="text-xs text-slate-400 font-medium">{template.title}</p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          id="btn-copy-code"
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 active:scale-95 rounded-lg border border-slate-700 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Editor Body */}
      <div className="flex-1 overflow-y-auto py-4 bg-slate-950/40 scrollbar-thin">
        <div className="min-w-max">
          {highlightJava(template.code)}
        </div>
      </div>

      {/* Description and Key Highlights footer */}
      <div className="p-5 bg-slate-950/80 border-t border-slate-800/80 space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" /> About This Implementation
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {template.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {template.keyHighlights.map((hl, index) => (
            <div key={index} className="p-3 bg-slate-900/60 rounded-lg border border-slate-800/80 space-y-1">
              <h5 className="text-xs font-semibold text-slate-200">{hl.title}</h5>
              <p className="text-xs text-slate-400 leading-relaxed">{hl.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
