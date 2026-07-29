import React, { useState } from 'react';
import { Chapter, JournalEntry } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { Sparkles, Heart, BookOpen, ExternalLink, MessageSquareQuote, Check, Copy, ShieldCheck, Bookmark, Volume2, FileText } from 'lucide-react';

interface AiGratitudeAssistantProps {
  onOpenChapter: (chapter: Chapter) => void;
  onSaveToJournal: (entry: Omit<JournalEntry, 'id'>) => void;
  onOpenApiKeyModal?: () => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
}

export const AiGratitudeAssistant: React.FC<AiGratitudeAssistantProps> = ({
  onOpenChapter,
  onSaveToJournal,
  onOpenApiKeyModal,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenJournal
}) => {
  const [copiedId, setCopiedId] = useState<number | string | null>(null);
  const activeCh = CHAPTERS.find(c => c.id === (syncedChapterId || 1)) || CHAPTERS[0];
  const syncedPrompt = `Tolong bantu saya merenungkan dan mensyukuri materi di Bab #${activeCh.id}: "${activeCh.title}". Saya ingin menemukan ketenangan batin, menyadari nikmat-nikmat tersembunyi yang sering saya lupakan terkait hal ini, dan merumuskan doa muhasabah yang tulus.`;

  const EXAMPLE_TOPICS = [
    {
      id: 1,
      title: "🥺 Merasa Lelah & Penat Kerja",
      prompt: "Saya merasa sangat lelah dengan rutinitas pekerjaan dan tekanan hidup saat ini. Tolong bantu saya menenangkan pikiran dan menemukan hikmah syukur di balik lelahnya ikhtiar ini.",
      tag: "Rezeki & Pekerjaan",
      icon: "💼"
    },
    {
      id: 2,
      title: "🌿 Alhamdulillah Sehat & Bugar",
      prompt: "Hari ini saya merasa sangat bugar dan bersyukur atas nikmat kesehatan tubuh. Bagaimana cara terbaik menyalurkan rasa syukur atas nikmat sehat menurut ajaran Rasulullah SAW?",
      tag: "Tubuh & Kesehatan",
      icon: "🏃‍♂️"
    },
    {
      id: 3,
      title: "👨‍👩‍👧‍👦 Hangatnya Kumpul Keluarga",
      prompt: "Saya baru saja melewati momen hangat bersama keluarga dan anak-anak. Tolong berikan doa penyejuk hati untuk keutuhan keluarga dan tafsir ayat tentang syukur atas nikmat keluarga.",
      tag: "Keluarga & Kasih Sayang",
      icon: "🏡"
    },
    {
      id: 4,
      title: "🌧️ Sedang Mengalami Ujian / Sakit",
      prompt: "Saya sedang diuji dengan sakit dan kesulitan yang terasa berat. Beri saya nasehat muhasabah penenteram jiwa dan doa penawar dari Al-Qur'an dan Hadits agar saya tetap sabar.",
      tag: "Kesabaran & Ujian",
      icon: "🤲"
    },
    {
      id: 5,
      title: "📖 Memahami Tafsir & Hikmah Syukur",
      prompt: "Tolong jelaskan pandangan Imam Al-Qurthubi (dalam Tafsir Al-Qurthubi) tentang pentingnya menjaga nikmat dengan syukur, serta apa saja akibat jika kita lalai dari menyadari nikmat Allah.",
      tag: "Tafsir & Tadabbur",
      icon: "📚"
    },
    {
      id: 6,
      title: "✨ Ketenangan Usai Shalat & Zikir",
      prompt: "Saya merasakan ketenangan yang luar biasa setelah shalat dan berzikir. Apa amalan atau doa harian agar hati saya selalu terpaut pada zikir dan syukur (Abdan Syakura)?",
      tag: "Spiritual & Zikir",
      icon: "🕋"
    }
  ];

  const handleCopyPrompt = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-[32px] p-8 sm:p-12 border border-emerald-800/60 shadow-2xl relative overflow-hidden mb-10 text-center">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-600/60 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Pendamping Spiritual Digital Resmi</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold mb-4 leading-tight tracking-tight text-white">
            Teman Muhasabah di <span className="text-emerald-400 font-serif font-normal italic">ChatGPT</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed font-light mb-8 max-w-2xl mx-auto">
            Di sini Anda didengar tanpa dihakimi. Kami telah menghadirkan versi resmi <strong>Custom GPT "Teman Muhasabah"</strong> di platform OpenAI ChatGPT untuk menjadi pendamping dialog spiritual Anda kapan saja dan di mana saja.
          </p>

          <a
            href="https://chatgpt.com/g/g-6a67256a26788191965af500d66fdc67-teman-muhasabah/c/6a6725a7-d830-83ec-8a4f-2760279d995a"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-600/30 transition-all text-sm sm:text-base uppercase tracking-wider hover:scale-105 active:scale-95 cursor-pointer border border-emerald-300/40"
          >
            <span className="text-xl">💬</span>
            <span>Buka Teman Muhasabah di ChatGPT Sekarang</span>
            <ExternalLink className="w-5 h-5 text-emerald-200 animate-bounce" />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-6 border-t border-emerald-800/60 text-xs sm:text-sm text-slate-300 font-medium">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Curhat Rahasia & Tanpa Penghakiman
            </span>
            <span className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-amber-400" /> Rujukan Tafsir & Al-Qur'an
            </span>
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" /> Rekomendasi Doa & Munajat Khusus
            </span>
          </div>
        </div>
      </div>

      {/* Keunggulan Teman Muhasabah di ChatGPT */}
      <div className="mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">
            Mengapa Berdialog di Teman Muhasabah?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light">
            Dirancang khusus dengan nilai-nilai kebijaksanaan Islami dan rujukan buku 1000 Nikmat Allah (Abdan Syakura).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 text-2xl">
              🌿
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white mb-2">
              Ruang Curhat yang Menenteramkan
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
              Sedang lelah dengan pekerjaan, menghadapi konflik, atau merasa gelisah? Teman Muhasabah siap mendengarkan cerita Anda dengan empati, kelembutan, dan tanpa penghakiman.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 text-2xl">
              📖
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white mb-2">
              Bimbingan Ayat & Tafsir Al-Qurthubi
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
              Setiap nasehat disandarkan pada Al-Qur'an, hadits shahih, serta hikmah dari kitab tafsir klasik mu'tabar yaitu Tafsir Al-Qurthubi untuk memperkuat keimanan Anda.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 text-2xl">
              🤲
            </div>
            <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white mb-2">
              Doa Kustom & Rekomendasi Bab
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
              Dapatkan racikan doa penenteram kalbu yang dirumuskan khusus sesuai situasi emosional Anda, lengkap dengan panduan bab yang relevan dari 50 Bab Syukur.
            </p>
          </div>
        </div>
      </div>

      {/* Contoh Topik & Ide Obrolan */}
      <div className="bg-slate-50 dark:bg-slate-900/60 rounded-[32px] p-6 sm:p-10 border border-slate-200 dark:border-slate-800 mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>Inspirasi Dialog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white">
              Topik Pilihan untuk Ditanyakan di ChatGPT
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-light">
              Klik tombol <strong>"Salin Topik Ini"</strong> pada contoh di bawah ini, lalu tempelkan (paste) ke ruang obrolan Teman Muhasabah di ChatGPT!
            </p>
          </div>
          <a
            href="https://chatgpt.com/g/g-6a67256a26788191965af500d66fdc67-teman-muhasabah/c/6a6725a7-d830-83ec-8a4f-2760279d995a"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-emerald-600 dark:hover:bg-emerald-400 dark:hover:text-slate-950 transition-all flex items-center gap-2 cursor-pointer shadow-sm self-start sm:self-auto"
          >
            <span>Buka ChatGPT Sekarang</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mb-8 bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-teal-500/20 border-2 border-amber-400/60 rounded-2xl p-6 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white font-extrabold text-lg flex items-center justify-center shadow-md">
                #{activeCh.id}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  🎯 Prompt Tersinkronisasi Bab Aktif
                </span>
                <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-white">
                  {activeCh.title}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAudio?.(activeCh)}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Audio Bab</span>
              </button>
              <button
                onClick={() => onOpenJournal?.(activeCh)}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Isi Jurnal Bab</span>
              </button>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 italic mb-4 shadow-inner">
            "{syncedPrompt}"
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(syncedPrompt);
              setCopiedId('synced');
              setTimeout(() => setCopiedId(null), 2500);
            }}
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-700 hover:to-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copiedId === 'synced' ? (
              <>
                <Check className="w-4 h-4 text-emerald-200" />
                <span>Prompt Bab #{activeCh.id} Berhasil Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>📋 Salin Prompt Bab #{activeCh.id} & Tanyakan di ChatGPT</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXAMPLE_TOPICS.map((topic) => (
            <div
              key={topic.id}
              className="bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-500/60 transition-all shadow-sm flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {topic.icon} {topic.tag}
                  </span>
                </div>
                <h3 className="text-base font-serif font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 italic">
                  "{topic.prompt}"
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/80">
                <button
                  onClick={() => handleCopyPrompt(topic.id, topic.prompt)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700/80 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-600 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === topic.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500 group-hover:text-white" />
                      <span className="text-emerald-600 dark:text-emerald-400 group-hover:text-white">Teks Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Topik Ini</span>
                    </>
                  )}
                </button>
                <a
                  href="https://chatgpt.com/g/g-6a67256a26788191965af500d66fdc67-teman-muhasabah/c/6a6725a7-d830-83ec-8a4f-2760279d995a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>Coba di ChatGPT</span> →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA to Read Chapters */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-8 sm:p-10 border border-emerald-800/60 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Rujukan Materi Pembahasan</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
            Ingin Membaca Materi Lengkap 50 Bab?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
            Selain berkonsultasi di ChatGPT, Anda dapat membaca dan merenungi langsung E-Book, Slide, dan penjelasan lengkap dari 50 Bab Syukur Abdan Syakura di aplikasi ini.
          </p>
        </div>
        <button
          onClick={() => onOpenChapter(CHAPTERS[0])}
          className="shrink-0 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-2xl shadow-lg transition-all text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
        >
          <BookOpen className="w-4 h-4" />
          <span>Buka Katalog 50 Bab Sekarang</span>
        </button>
      </div>

    </div>
  );
};
