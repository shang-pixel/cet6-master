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
  const { store, allVocab, updateSettings, resetAllProgress, exportStoreJson, importStoreJson } =
    useApp();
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
    showToast('已导出本地学习进度与自定义词库备份');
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-xs sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] max-h-[88vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#F2F2F7] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#F2F2F7] shadow-2xl border border-black/5 dark:border-white/10 animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Apple Sheet Grabber + Header */}
        <div className="sticky top-0 z-10 bg-[#F2F2F7]/92 dark:bg-[#141416]/92 backdrop-blur-xl px-5 pt-2.5 pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-black/15 dark:bg-white/20" />
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-bold tracking-tight">偏好设置与数据</h2>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-slate-600 dark:text-slate-300 active:scale-95"
              aria-label="关闭设置"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-5">
          {notice && (
            <div className="flex items-center gap-2 rounded-2xl bg-[#34C759]/12 border border-[#34C759]/30 px-3.5 py-2.5 text-xs font-semibold text-[#1B7A34] dark:text-[#30D158]">
              <Check className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {/* Appearance */}
          <div>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              外观显示
            </p>
            <section className="apple-card rounded-[20px] px-4 py-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5856D6]/12 text-[#5856D6] dark:text-[#8E8DFF]">
                    {settings.darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold">深色护眼外观</p>
                    <p className="text-[11px] text-slate-400">纯黑 OLED 低蓝光夜间界面</p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.darkMode}
                  onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                  className={`relative h-[30px] w-[50px] rounded-full transition-colors duration-200 ${
                    settings.darkMode ? 'bg-[#34C759]' : 'bg-black/15 dark:bg-white/20'
                  }`}
                >
                  <span
                    className={`absolute top-[2px] left-[2px] h-[26px] w-[26px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      settings.darkMode ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            </section>
          </div>

          {/* Speech */}
          <div>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              离线英语发音 (TTS)
            </p>
            <section className="apple-card rounded-[20px] divide-y divide-black/[0.06] dark:divide-white/[0.07]">
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="flex items-center gap-2.5 text-[13px] font-medium">
                  <Volume2 className="h-4 w-4 text-[#007AFF] dark:text-[#0A84FF]" />
                  <span>发音口音</span>
                </div>
                <div className="flex rounded-xl bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
                  {(['en-US', 'en-GB'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => updateSettings({ ttsLang: lang })}
                      className={`rounded-[9px] px-3 py-1 text-xs font-semibold transition-all ${
                        settings.ttsLang === lang
                          ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {lang === 'en-US' ? '美音' : '英音'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <span className="text-[13px] font-medium">默认语速</span>
                <div className="flex rounded-xl bg-black/[0.05] dark:bg-white/[0.08] p-0.5">
                  {[
                    { rate: 0.75, label: '0.75x' },
                    { rate: 0.95, label: '1.0x' },
                    { rate: 1.15, label: '1.15x' },
                  ].map((opt) => (
                    <button
                      key={opt.rate}
                      type="button"
                      onClick={() => updateSettings({ ttsRate: opt.rate })}
                      className={`rounded-[9px] px-2.5 py-1 text-xs font-semibold tabular-nums transition-all ${
                        settings.ttsRate === opt.rate
                          ? 'bg-white dark:bg-[#2C2C2E] text-[#1C1C1E] dark:text-white shadow-xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[13px] font-medium">切卡自动朗读单词</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.autoSpeakWord}
                  onClick={() => updateSettings({ autoSpeakWord: !settings.autoSpeakWord })}
                  className={`relative h-[30px] w-[50px] rounded-full transition-colors duration-200 ${
                    settings.autoSpeakWord ? 'bg-[#34C759]' : 'bg-black/15 dark:bg-white/20'
                  }`}
                >
                  <span
                    className={`absolute top-[2px] left-[2px] h-[26px] w-[26px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      settings.autoSpeakWord ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            </section>
          </div>

          {/* Goals */}
          <div>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              备考计划
            </p>
            <section className="apple-card rounded-[20px] divide-y divide-black/[0.06] dark:divide-white/[0.07]">
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="flex items-center gap-2 text-[13px] font-medium">
                  <Target className="h-4 w-4 text-[#FF9500]" />
                  <span>每日背词目标</span>
                </div>
                <div className="flex gap-1">
                  {[15, 20, 30, 50].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => updateSettings({ dailyWordGoal: goal })}
                      className={`rounded-xl px-2.5 py-1 text-xs font-bold tabular-nums transition-colors ${
                        settings.dailyWordGoal === goal
                          ? 'bg-[#007AFF] text-white'
                          : 'bg-black/[0.05] dark:bg-white/[0.08] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="flex items-center gap-2 text-[13px] font-medium">
                  <Calendar className="h-4 w-4 text-[#007AFF]" />
                  <span>目标考试日期</span>
                </div>
                <input
                  type="date"
                  value={settings.examDate}
                  onChange={(e) => updateSettings({ examDate: e.target.value })}
                  className="rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.06] px-3 py-1.5 text-xs font-semibold tabular-nums outline-none focus:border-[#007AFF]"
                />
              </div>
            </section>
          </div>

          {/* Data & About */}
          <div>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              离线数据备份 · v2.1.0（总词库 {allVocab.length} 词）
            </p>
            <section className="apple-card rounded-[20px] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Smartphone className="h-3.5 w-3.5" />
                <span>纯本地离线保存，零账号无追踪，可随时导出换机恢复</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleExport}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#007AFF]/10 text-[#007AFF] dark:bg-[#0A84FF]/15 dark:text-[#64B5FF] py-2.5 text-xs font-bold active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>导出 JSON 备份</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-black/[0.05] dark:bg-white/[0.08] py-2.5 text-xs font-bold active:scale-[0.98]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>导入恢复备份</span>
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
                  className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#FF3B30]/8 py-2.5 text-xs font-semibold text-[#FF3B30] dark:text-[#FF453A] active:scale-[0.98]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>重置全部学习与自定义记录</span>
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FF3B30]/10 p-3">
                  <span className="text-xs font-semibold text-[#D70015] dark:text-[#FF6961]">
                    确认清空全部进度与自定义词条？
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-xl bg-white dark:bg-[#2C2C2E] px-3 py-1.5 text-xs font-semibold"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetAllProgress();
                        setConfirmReset(false);
                        showToast('已重置学习记录');
                      }}
                      className="rounded-xl bg-[#FF3B30] px-3 py-1.5 text-xs font-bold text-white"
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
    </div>
  );
};
