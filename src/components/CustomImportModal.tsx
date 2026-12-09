import React, { useRef, useState } from 'react';
import { X, Upload, Sparkles, CheckCircle2, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CustomImportModalProps {
  open: boolean;
  onClose: () => void;
}

const SAMPLE_TEXT = `ephemeral | /ɪˈfemərəl/ | adj. | 短暂的，转瞬即逝的 | Social media trends are often ephemeral.
serendipity - 意外发现珍奇事物的运气，机缘巧合
quintessential - 典型的，精髓的
idiosyncratic - 独特的，有个人特质的`;

export const CustomImportModal: React.FC<CustomImportModalProps> = ({ open, onClose }) => {
  const { importCustomVocab } = useApp();
  const [rawText, setRawText] = useState('');
  const [result, setResult] = useState<{ added: number; skipped: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleImport = () => {
    const res = importCustomVocab(rawText);
    setResult(res);
    if (res.added > 0) {
      setRawText('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRawText(String(reader.result ?? ''));
      setResult(null);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-xs sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] max-h-[88vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#F2F2F7] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#F2F2F7] shadow-2xl border border-black/5 dark:border-white/10 animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#F2F2F7]/92 dark:bg-[#141416]/92 backdrop-blur-xl px-5 pt-2.5 pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-black/15 dark:bg-white/20" />
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-bold tracking-tight">导入自定义词表</h2>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-slate-600 dark:text-slate-300"
              aria-label="关闭导入窗口"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="apple-card rounded-[20px] p-4 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
            <p className="font-bold text-[#1C1C1E] dark:text-white">支持多种快捷格式（自动去重并加入艾宾浩斯队列）：</p>
            <ul className="space-y-1 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              <li>• 每行一词：<code className="font-mono text-[#007AFF]">单词 - 中文释义</code> 或 <code className="font-mono text-[#007AFF]">单词, 释义</code> 或 Tab 分隔</li>
              <li>• 完整字段：<code className="font-mono text-[#007AFF]">单词 | 音标 | 词性 | 释义 | 例句</code></li>
              <li>• 支持直接导入 <code className="font-mono">.txt / .csv / .json</code> 文件</li>
            </ul>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setRawText(SAMPLE_TEXT);
                  setResult(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#007AFF]/10 px-3 py-1.5 text-xs font-semibold text-[#007AFF] dark:text-[#64B5FF]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>填入示例词表</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.08] px-3 py-1.5 text-xs font-semibold"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>选择本地文件</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.csv,.tsv,.json"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <textarea
            rows={7}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setResult(null);
            }}
            placeholder="在此粘贴你的六级生词列表，例如：&#10;pragmatic - 务实的，实用主义的&#10;ubiquitous - 无处不在的"
            className="w-full rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#1C1C1E] p-4 font-mono text-xs leading-relaxed outline-none focus:border-[#007AFF]"
          />

          {result && (
            <div
              className={`flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold ${
                result.added > 0
                  ? 'bg-[#34C759]/12 text-[#1B7A34] dark:text-[#30D158]'
                  : 'bg-[#FF9500]/12 text-[#B25E00] dark:text-[#FF9F0A]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                {result.added > 0
                  ? `成功导入 ${result.added} 个自定义词汇${result.skipped > 0 ? `（跳过 ${result.skipped} 条重复或空行）` : ''}！`
                  : `未导入新词（跳过 ${result.skipped} 条重复或格式不符内容），请检查输入格式。`}
              </span>
            </div>
          )}

          <button
            type="button"
            disabled={!rawText.trim()}
            onClick={handleImport}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#007AFF] dark:bg-[#0A84FF] py-3.5 text-sm font-bold text-white shadow-sm disabled:opacity-40 active:scale-[0.98]"
          >
            <Upload className="h-4 w-4" />
            <span>立即导入到个人词库</span>
          </button>
        </div>
      </div>
    </div>
  );
};
