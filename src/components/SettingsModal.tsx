import React, { useRef, useState } from 'react';
import {
  X,
  Moon,
  Sun,
  Volume2,
  Calendar,
  Target,
  Download,
  Upload,
  RotateCcw,
  Check,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ open, onClose }) => {
  const { store, updateSettings, resetAllProgress, exportStoreJson, importStoreJson } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const showToast = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const handleExport = () => {
    const json = exportStoreJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cet6-master-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出本地学习进度备份');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importStoreJson(String(reader.result ?? ''));
      showToast(ok ? '已成功恢复学习进度！' : '文件格式无效，恢复失败');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const { settings } = store;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-[2px] sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] max-h-[86vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#F9F8F5] dark:bg-[#151D2C] text-slate-900 dark:text-slate-100 shadow-2xl border border-stone-200/80 dark:border-slate-800 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#F9F8F5]/95 dark:bg-[#151D2C]/95 backdrop-blur-md border-b border-stone-200/70 dark:border-slate-800">
          <h2 className="text-base font-bold tracking-tight">学习设置与备份</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            aria-label="关闭设置"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {notice && (
            <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <Check className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {/* Appearance */}
          <section className="rounded-2xl bg-white dark:bg-slate-900/80 border border-stone-200/70 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  {settings.darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-semibold">夜间护眼模式</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">宿舍关灯背词更柔和</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                className={`relative h-7 w-12 rounded-full transition-colors ${
                  settings.darkMode ? 'bg-indigo-600' : 'bg-stone-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    settings.darkMode ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Voice / TTS */}
          <section className="rounded-2xl bg-white dark:bg-slate-900/80 border border-stone-200/70 dark:border-slate-800 p-4 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Volume2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>语音朗读 (离线系统 TTS)</span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400">发音口音</span>
              <div className="flex gap-1.5">
                {(['en-US', 'en-GB'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateSettings({ ttsLang: lang })}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                      settings.ttsLang === lang
                        ? 'bg-indigo-600 text-white'
                        : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'en-US' ? '美式发音' : '英式发音'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400">朗读语速</span>
              <div className="flex gap-1.5">
                {[
                  { rate: 0.75, label: '0.75x 慢速' },
                  { rate: 0.95, label: '1.0x 标准' },
                  { rate: 1.15, label: '1.15x 提速' },
                ].map((opt) => (
                  <button
                    key={opt.rate}
                    type="button"
                    onClick={() => updateSettings({ ttsRate: opt.rate })}
                    className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      settings.ttsRate === opt.rate
                        ? 'bg-indigo-600 text-white'
                        : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-600 dark:text-slate-400">切卡自动朗读单词</span>
              <button
                type="button"
                onClick={() => updateSettings({ autoSpeakWord: !settings.autoSpeakWord })}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  settings.autoSpeakWord ? 'bg-indigo-600' : 'bg-stone-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    settings.autoSpeakWord ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Study Goal & Exam Date */}
          <section className="rounded-2xl bg-white dark:bg-slate-900/80 border border-stone-200/70 dark:border-slate-800 p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <Target className="h-4 w-4 text-amber-500" />
                <span>每日背词目标</span>
              </div>
              <div className="flex gap-1.5">
                {[15, 20, 30, 50].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => updateSettings({ dailyWordGoal: goal })}
                    className={`rounded-xl px-2.5 py-1 text-xs font-semibold ${
                      settings.dailyWordGoal === goal
                        ? 'bg-amber-500 text-white'
                        : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <Calendar className="h-4 w-4 text-indigo-500" />
                <span>目标考试日期</span>
              </div>
              <input
                type="date"
                value={settings.examDate}
                onChange={(e) => updateSettings({ examDate: e.target.value })}
                className="rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-medium outline-none focus:border-indigo-500"
              />
            </div>
          </section>

          {/* Backup & Reset */}
          <section className="rounded-2xl bg-white dark:bg-slate-900/80 border border-stone-200/70 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Smartphone className="h-3.5 w-3.5" />
              <span>纯离线本地数据管理</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 active:scale-95"
              >
                <Download className="h-3.5 w-3.5" />
                <span>导出进度备份</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 active:scale-95"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>导入恢复进度</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportFile}
              />
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900/60 py-2 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重置所有学习记录</span>
              </button>
            ) : (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 p-2.5">
                <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                  确认清空全部背诵与打卡记录？
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1 text-xs"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetAllProgress();
                      setConfirmReset(false);
                      showToast('已重置学习进度');
                    }}
                    className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    确认清空
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
