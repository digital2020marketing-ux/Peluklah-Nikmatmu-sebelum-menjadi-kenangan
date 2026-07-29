import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  BookOpen, 
  PenTool, 
  Check, 
  ArrowRight, 
  Share2, 
  Bookmark, 
  RefreshCw, 
  MessageCircleHeart, 
  ShieldCheck, 
  Smile, 
  Award, 
  ChevronDown,
  Compass,
  Moon,
  Sun,
  Feather
} from 'lucide-react';
import { ActiveTab, UserProgress, JournalEntry } from '../types/nikmat';
import { AppLogo } from './AppLogo';

interface SpiritualHomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectChapter: (id: number) => void;
  progress: UserProgress;
  journals: JournalEntry[];
  onSaveQuickJournal: (reflection: string) => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
  onOpenAi?: (ch: any) => void;
  onOpenCatalog?: () => void;
}

const DAILY_VERSES = [
  {
    surah: "QS. Ar-Rahman : 13",
    arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
    translation: "Maka nikmat Tuhanmu yang manakah yang kamu dustakan?",
    tafsir: "Ayat ini diulang sebanyak 31 kali dalam Surah Ar-Rahman sebagai ketukan lembut bagi hati yang sering lupa, bahwa setiap detik nafas kita adalah belas kasih-Nya yang tak terputus.",
    reflection: "Hari ini jangan menghitung masalah. Hitunglah nikmat Allah."
  },
  {
    surah: "QS. Ibrahim : 7",
    arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
    translation: "Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu, tetapi jika kamu mengingkari (nikmat-Ku), maka pasti azab-Ku sangat pedih.",
    tafsir: "Syukur adalah magnet rahmat. Ketika kita mengapresiasi nikmat kecil, Allah membukakan pintu-pintu keberkahan yang jauh lebih besar dan menenangkan jiwa.",
    reflection: "Syukuri apa yang ada di genggaman hari ini, sebelum ia berubah menjadi kenangan yang dirindukan."
  },
  {
    surah: "QS. An-Nahl : 18",
    arabic: "وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا ۗ إِنَّ اللَّهَ لَغَفُورٌ رَّحِيمٌ",
    translation: "Dan jika kamu menghitung-hitung nikmat Allah, niscaya kamu takkan dapat menentukan jumlahnya. Sesungguhnya Allah benar-benar Maha Pengampun lagi Maha Penyayang.",
    tafsir: "Bahkan kemampuan kita untuk bersyukur pun merupakan nikmat dari Allah. Kasih sayang-Nya melingkupi kita saat tidur, saat terjaga, dan dalam setiap tarikan nafas.",
    reflection: "Ketenangan hati dimulai saat kita berhenti membandingkan hidup kita dengan orang lain."
  },
  {
    surah: "QS. Ad-Dhuha : 11",
    arabic: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
    translation: "Dan terhadap nikmat Tuhanmu, maka hendaklah kamu menyebut-nyebutnya (dengan bersyukur).",
    tafsir: "Menyebut nikmat bukan untuk menyombongkan diri, melainkan untuk meneguhkan rasa syukur di dalam hati serta membagikan kebahagiaan dan optimisme kepada sesama.",
    reflection: "Bagikan kehangatan dan senyuman hari ini sebagai wujud syukur atas nikmat kehidupan."
  }
];

const TODAY_BLESSINGS = [
  { id: 'iman', label: 'Iman & Hidayah', icon: '🕋', desc: 'Nikmat terbesar yang memandu hidup kita menuju cahaya.' },
  { id: 'nafas', label: 'Nafas yang Tenang', icon: '🌿', desc: 'Ribuan liter oksigen gratis yang kita hirup tanpa henti.' },
  { id: 'waktu', label: 'Waktu & Usia', icon: '⏳', desc: 'Kesempatan hari ini untuk memperbaiki diri dan beramal.' },
  { id: 'sehat', label: 'Kesehatan Tubuh', icon: '💪', desc: 'Jantung yang berdetak, mata yang melihat, dan langkah yang tegap.' },
  { id: 'keluarga', label: 'Keluarga & Sahabat', icon: '👨‍👩‍👧‍👦', desc: 'Kehangatan orang-orang tercinta yang mendoakan kita.' },
  { id: 'taubat', label: 'Kesempatan Bertaubat', icon: '✨', desc: 'Pintu ampunan Allah yang selalu terbuka lebar setiap saat.' },
  { id: 'rezeki', label: 'Rezeki yang Halal', icon: '☀️', desc: 'Makanan di meja, atap yang berteduh, dan kecukupan hari ini.' },
  { id: 'mata', label: 'Nikmat Melihat', icon: '👁️', desc: 'Melihat keindahan alam, wajah keluarga, dan ayat-ayat Al-Qur\'an.' },
  { id: 'dengar', label: 'Nikmat Mendengar', icon: '👂', desc: 'Mendengar nasihat baik, lantunan adzan, dan suara orang tercinta.' },
  { id: 'hati', label: 'Hati yang Merasa', icon: '❤️', desc: 'Kepekaan batin untuk terharu, menyayangi, dan mengingat Allah.' },
];

const PRAYERS = [
  {
    title: "Doa Memohon Pertolongan untuk Selalu Bersyukur",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    latin: "Allahumma a'inni 'ala zikrika wa syukrika wa husni 'ibadatik.",
    meaning: "Ya Allah, bantulah aku untuk selalu mengingat-Mu, bersyukur atas segala nikmat-Mu, dan memperbagus ibadah kepada-Mu.",
    source: "HR. Abu Dawud & Ahmad"
  },
  {
    title: "Doa Syukur atas Nikmat Diri & Keluarga",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
    latin: "Rabbi awzi'ni an asykura ni'mataka allati an'amta 'alayya wa 'ala walidayya wa an a'mala shalihan tardhahu.",
    meaning: "Ya Tuhanku, berilah aku ilham untuk tetap mensyukuri nikmat-Mu yang telah Engkau anugerahkan kepadaku dan kepada kedua orang tuaku dan untuk mengerjakan amal saleh yang Engkau ridhai.",
    source: "QS. An-Naml : 19"
  }
];

export const SpiritualHomeView: React.FC<SpiritualHomeViewProps> = ({
  setActiveTab,
  onSelectChapter,
  progress,
  journals,
  onSaveQuickJournal,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenJournal,
  onOpenAi,
  onOpenCatalog
}) => {
  // States for interactive features
  const [verseIdx, setVerseIdx] = useState(0);
  const [checkedBlessings, setCheckedBlessings] = useState<string[]>([]);
  const [allBlessed, setAllBlessed] = useState(false);
  const [quickJournalText, setQuickJournalText] = useState('');
  const [isJournalSaved, setIsJournalSaved] = useState(false);
  
  // Prayer state
  const [prayerIdx, setPrayerIdx] = useState(0);
  const [isPrayerSaved, setIsPrayerSaved] = useState(false);
  const [shareToast, setShareToast] = useState('');

  const toggleBlessing = (id: string) => {
    if (checkedBlessings.includes(id)) {
      setCheckedBlessings(checkedBlessings.filter(item => item !== id));
    } else {
      const next = [...checkedBlessings, id];
      setCheckedBlessings(next);
      if (next.length === TODAY_BLESSINGS.length) {
        setAllBlessed(true);
      }
    }
  };

  const handleSelectAllBlessings = () => {
    if (checkedBlessings.length === TODAY_BLESSINGS.length) {
      setCheckedBlessings([]);
      setAllBlessed(false);
    } else {
      setCheckedBlessings(TODAY_BLESSINGS.map(b => b.id));
      setAllBlessed(true);
    }
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickJournalText.trim()) return;
    onSaveQuickJournal(quickJournalText.trim());
    setIsJournalSaved(true);
  };

  const handleSharePrayer = () => {
    const currentPrayer = PRAYERS[prayerIdx];
    const textToShare = `${currentPrayer.title}\n\n${currentPrayer.arabic}\n\n"${currentPrayer.latin}"\n\nArtinya: "${currentPrayer.meaning}"\n\n(${currentPrayer.source})\n\n— Dari 1000 Nikmat Allah`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToShare);
      setShareToast('Doa berhasil disalin ke clipboard!');
      setTimeout(() => setShareToast(''), 3000);
    }
  };

  const currentVerse = DAILY_VERSES[verseIdx];
  const currentPrayer = PRAYERS[prayerIdx];

  return (
    <div className="bg-[#FCFDFB] dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* =========================================================
          1. HERO SECTION (Spiritual Sanctuary Atmosphere)
          ========================================================= */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 dark:border-slate-800/60">
        
        {/* Soft Aura Backgrounds */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-emerald-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full md:w-[90%] max-w-none mx-auto text-center relative z-10">
          
          {/* Logo & Tagline Pill */}
          <div className="flex flex-col items-center justify-center mb-8 gap-3 animate-fadeIn">
            <AppLogo size="xl" showText={false} />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-emerald-300/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold tracking-widest uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Peluklah Nikmatmu Sebelum Menjadi Kenangan</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] mb-6">
            Mengenal Allah<br />
            <span className="text-emerald-700 dark:text-emerald-400 font-serif font-normal italic">Melalui Nikmat-Nya</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Allah telah memberikan begitu banyak nikmat hari ini. Sebagian kita syukuri. Sebagian lagi sering kita lupakan. Luangkan lima menit untuk menenangkan hati, bermuhasabah, dan kembali mengenal kasih sayang Allah.
          </p>

          {/* Elegant QS Ibrahim : 34 Quote Card */}
          <div className="max-w-2xl mx-auto mb-12 bg-amber-50/60 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-800/50 rounded-3xl p-6 sm:p-8 shadow-xs backdrop-blur-xs text-center">
            <p className="text-slate-800 dark:text-slate-200 text-sm sm:text-base font-serif italic leading-relaxed mb-3">
              “Dan jika kamu menghitung nikmat Allah, niscaya kamu tidak akan mampu menghitungnya.”
            </p>
            <span className="inline-block text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest font-mono">
              — QS. Ibrahim : 34 —
            </span>
          </div>

          {/* Three Serene CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md mx-auto sm:max-w-none">
            <button
              onClick={() => setActiveTab('jurnal')}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-emerald-700/20 transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm uppercase tracking-wider min-h-[50px] cursor-pointer"
            >
              <Heart className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
              <span>Mulai Worksheet Digital</span>
            </button>
            
            <button
              onClick={() => setActiveTab('ai-tafakur')}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-amber-600/20 transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm uppercase tracking-wider min-h-[50px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white shrink-0" />
              <span>Temui Teman Muhasabah</span>
            </button>

            <button
              onClick={() => { onOpenCatalog ? onOpenCatalog() : setActiveTab('katalog'); }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold px-8 py-4 rounded-full shadow-xs transition-all text-xs sm:text-sm uppercase tracking-wider min-h-[50px] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Jelajahi 1000 Nikmat Allah</span>
            </button>
          </div>

        </div>
      </section>

      {/* =========================================================
          2. NIKMAT HARI INI (Interactive Gratitude Pills)
          ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-[36px] p-6 sm:p-12 border border-slate-200/80 dark:border-slate-800/80 shadow-xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
              ✨ Sentuh Untuk Mensyukuri
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-3">
              Hari Ini Allah Masih Memberimu
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-light">
              Sentuh satu per satu nikmat di bawah ini sebagai tanda kita menyadari dan mengapresiasi kehadiran kasih sayang-Nya hari ini.
            </p>
          </div>

          {/* Grid of Blessing Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-10">
            {TODAY_BLESSINGS.map((item) => {
              const isChecked = checkedBlessings.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleBlessing(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left select-none relative overflow-hidden ${
                    isChecked 
                      ? 'bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-500 dark:border-emerald-600 shadow-md scale-[1.02]' 
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/70 hover:border-slate-400 dark:hover:border-slate-500'
                  }`}
                >
                  {isChecked && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center text-[10px] shadow-xs animate-scaleIn">
                      ✓
                    </div>
                  )}
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div>
                    <h4 className={`text-xs sm:text-sm font-bold mb-1 transition-colors ${
                      isChecked ? 'text-emerald-800 dark:text-emerald-200' : 'text-slate-800 dark:text-slate-200'
                    }`}>
                      {item.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Prompt / Action */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-base sm:text-lg font-serif font-semibold text-slate-800 dark:text-slate-200">
              Sudahkah hari ini kita mengucapkan <span className="text-emerald-600 dark:text-emerald-400 italic font-bold">Alhamdulillah</span>?
            </p>
            <button
              onClick={handleSelectAllBlessings}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center gap-2 ${
                allBlessed || checkedBlessings.length > 0
                  ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {checkedBlessings.length === TODAY_BLESSINGS.length 
                  ? '✨ Alhamdulillah, Semua Telah Disyukuri' 
                  : `Syukuri Terpilih (${checkedBlessings.length}/10)`}
              </span>
            </button>
          </div>

        </div>
      </section>

      {/* =========================================================
          3. AYAT HARI INI (Reflective Quranic Section)
          ========================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-amber-50/40 dark:bg-slate-900/40 border-y border-amber-100/80 dark:border-slate-800/80">
        <div className="w-full md:w-[90%] max-w-none mx-auto">
          
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-amber-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white">
                Ayat Hari Ini
              </h2>
            </div>
            <button
              onClick={() => setVerseIdx((prev) => (prev + 1) % DAILY_VERSES.length)}
              className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 bg-white dark:bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 font-semibold shadow-2xs transition-all active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Ganti Ayat</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-lg text-center space-y-6">
            <span className="inline-block px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
              {currentVerse.surah}
            </span>

            <p className="text-2xl sm:text-4xl font-serif leading-loose text-slate-900 dark:text-white font-normal pt-2 pb-4" dir="rtl">
              {currentVerse.arabic}
            </p>

            <p className="text-base sm:text-xl font-serif text-slate-700 dark:text-slate-200 font-medium max-w-2xl mx-auto italic">
              “{currentVerse.translation}”
            </p>

            <div className="bg-slate-50 dark:bg-slate-950/80 rounded-2xl p-5 text-left max-w-2xl mx-auto border border-slate-200/60 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 flex items-center gap-1.5">
                <span>💡 Tafsir Singkat & Refleksi</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-3">
                {currentVerse.tafsir}
              </p>
              <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs sm:text-sm font-serif font-bold text-amber-800 dark:text-amber-300 italic">
                Refleksi: "{currentVerse.reflection}"
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onSelectChapter(1)}
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <span>Renungkan & Baca Bab Relevan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================
          4. JURNAL SYUKUR (Notion / Apple Notes Premium Page)
          ========================================================= */}
      <section id="jurnal-syukur" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            📓 Catatan Hati
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-3">
            Jurnal Syukur Harian
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-light max-w-xl mx-auto">
            Ruang pribadi untuk mencatat satu kenikmatan yang paling menyentuh hati Anda hari ini.
          </p>
        </div>

        <div className="bg-[#FFFDF9] dark:bg-slate-900 border border-amber-200/80 dark:border-slate-800 rounded-[32px] p-6 sm:p-10 shadow-xl relative">
          
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-amber-100 dark:border-slate-800 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-amber-800 dark:text-amber-400 font-bold">
              <PenTool className="w-3.5 h-3.5" /> Halaman Jurnal Pribadi
            </span>
            <span>{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>

          {!isJournalSaved ? (
            <form onSubmit={handleSaveJournal} className="space-y-6">
              <div>
                <label className="block text-lg sm:text-xl font-serif font-bold text-slate-800 dark:text-slate-100 mb-3">
                  Apa nikmat terbesar yang Allah berikan hari ini?
                </label>
                <textarea
                  rows={4}
                  value={quickJournalText}
                  onChange={(e) => setQuickJournalText(e.target.value)}
                  placeholder="Tuliskan dengan jujur dan tenang... (misal: Alhamdulillah, hari ini saya masih diberikan kesehatan untuk berkumpul bersama keluarga di rumah...)"
                  className="w-full bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-sm sm:text-base rounded-2xl p-5 border border-amber-200 dark:border-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all resize-none leading-relaxed shadow-inner"
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <span className="text-xs text-slate-400 italic">
                  * Catatan ini tersimpan aman di perangkat Anda.
                </span>
                <button
                  type="submit"
                  disabled={!quickJournalText.trim()}
                  className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold px-8 py-4 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Syukur Hari Ini</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white">
                Alhamdulillah...
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-serif italic">
                "Catatan syukur Anda telah tersimpan. Semoga Allah menjaga hati Anda tetap lapang dan bahagia."
              </p>
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setActiveTab('jurnal')}
                  className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Buka Buku Jurnal Lengkap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { setQuickJournalText(''); setIsJournalSaved(false); }}
                  className="bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-6 py-3 rounded-full text-xs cursor-pointer"
                >
                  + Tulis Syukur Lainnya
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* =========================================================
          5. TEMAN MUHASABAH (AI Empathetic Sahabat Card)
          ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
        <div className="bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 text-white rounded-[36px] p-6 sm:p-14 border border-emerald-800/80 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
              <MessageCircleHeart className="w-4 h-4" />
              <span>Sahabat Spiritual Pribadi Anda</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              Teman Muhasabah
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 text-left space-y-4 backdrop-blur-xs max-w-2xl mx-auto">
              <p className="text-base sm:text-lg font-serif font-medium text-emerald-200 italic leading-relaxed">
                “Tidak semua luka dapat diceritakan. Tidak semua air mata terlihat.”
              </p>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                Jika hari ini hati Anda sedang lelah, sedang bersyukur, sedang kehilangan, atau hanya ingin ditemani, Teman Muhasabah siap mendengarkan Anda tanpa penghakiman—berlandaskan Al-Qur'an, Hadis, Tafsir para Ulama, serta hikmah Buku 1000 Nikmat Allah.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setActiveTab('ai-tafakur')}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold px-10 py-4 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>Mulai Berbincang Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. PERJALANAN 1000 NIKMAT ALLAH (Connected Timeline)
          ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto border-t border-slate-200/60 dark:border-slate-800/60">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            🗺️ Peta Spiritual 50 Bab
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-3">
            Perjalanan 1000 Nikmat Allah
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-light">
            Enam tahap terhubung untuk menelusuri samudera kasih sayang Allah dalam kehidupan kita sehari-hari.
          </p>
        </div>

        {/* Vertical Connected Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-8 bottom-8 left-6 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-emerald-500 via-amber-500 to-teal-500 opacity-30 pointer-events-none" />

          <div className="space-y-8">
            {[
              { id: 1, stage: "Tahap 1", title: "Mengenal Allah & Keimanan", icon: "🕋", desc: "Fondasi syukur atas hidayah, iman, dan kedekatan melalui ibadah yang menenteramkan jiwa.", color: "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20" },
              { id: 2, stage: "Tahap 2", title: "Nikmat Diri & Jiwa", icon: "🌿", desc: "Menyadari keajaiban anatomi tubuh, kesehatan organ, akal pikiran, dan keindahan akhlak.", color: "border-teal-500/40 bg-teal-50/50 dark:bg-teal-950/20" },
              { id: 3, stage: "Tahap 3", title: "Nikmat Keluarga & Kasih Sayang", icon: "👨‍👩‍👧‍👦", desc: "Kehangatan rumah tangga, anak-anak yang shalih, bakti orang tua, dan sahabat beriman.", color: "border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20" },
              { id: 4, stage: "Tahap 4", title: "Nikmat Rezeki & Waktu", icon: "☀️", desc: "Keberkahan usaha, pekerjaan yang halal, waktu luang yang bermanfaat, dan keindahan alam semesta.", color: "border-sky-500/40 bg-sky-50/50 dark:bg-sky-950/20" },
              { id: 5, stage: "Tahap 5", title: "Nikmat Ujian & Hikmah", icon: "🌧️", desc: "Ketabahan dalam kesulitan, sakit sebagai penggugur dosa, dan rahmat tersembunyi di balik cobaan.", color: "border-purple-500/40 bg-purple-50/50 dark:bg-purple-950/20" },
              { id: 6, stage: "Tahap 6", title: "Nikmat Menuju Surga", icon: "✨", desc: "Harapan akhirat, syafaat Rasulullah SAW, serta kenikmatan abadi memandang Wajah Allah di surga.", color: "border-amber-600/40 bg-orange-50/50 dark:bg-orange-950/20" },
            ].map((st, idx) => {
              const isEven = idx % 2 === 0;
              const repId = st.id === 1 ? 1 : st.id === 2 ? 11 : st.id === 3 ? 21 : st.id === 4 ? 31 : st.id === 5 ? 41 : 46;
              return (
                <div 
                  key={st.id} 
                  onClick={() => { onUpdateSyncedChapter?.(repId); if (onOpenCatalog) onOpenCatalog(); else setActiveTab('katalog'); }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 group cursor-pointer ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Center Node */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-500 flex items-center justify-center text-xl shadow-md z-10 group-hover:scale-110 group-hover:border-amber-500 transition-all">
                    {st.icon}
                  </div>

                  {/* Card Content */}
                  <div className={`w-full sm:w-[calc(50%-40px)] pl-16 sm:pl-0 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className={`p-6 rounded-3xl border ${st.color} bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all border-slate-200/80 dark:border-slate-800`}>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 block mb-1">
                        {st.stage}
                      </span>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {st.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-3">
                        {st.desc}
                      </p>
                      <div className={`text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                        <span>Buka Tahap Ini</span> →
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-12">
            <button
              onClick={() => setActiveTab('katalog')}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-emerald-700 dark:hover:bg-emerald-400 font-bold px-8 py-4 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Lihat Daftar Lengkap 50 Bab</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. DOA HARI INI (Elegant Daily Prayer Card)
          ========================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-amber-50/50 dark:bg-slate-900/50 border-y border-amber-200/60 dark:border-slate-800">
        <div className="w-full md:w-[90%] max-w-none mx-auto text-center">
          
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-amber-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold font-serif">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Doa & Amalan Syukur Hari Ini</span>
            </div>
            <button
              onClick={() => setPrayerIdx((prev) => (prev + 1) % PRAYERS.length)}
              className="text-xs text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1.5 font-medium cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Ganti Doa</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-10 border border-amber-200/80 dark:border-slate-800 shadow-lg space-y-6 relative">
            <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-white">
              {currentPrayer.title}
            </h3>

            <p className="text-2xl sm:text-3xl font-serif text-slate-900 dark:text-white leading-loose py-3 font-normal" dir="rtl">
              {currentPrayer.arabic}
            </p>

            <p className="text-xs sm:text-sm font-mono font-medium text-emerald-800 dark:text-emerald-300 italic">
              "{currentPrayer.latin}"
            </p>

            <p className="text-sm sm:text-base font-serif text-slate-700 dark:text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
              Artinya: “{currentPrayer.meaning}”
            </p>

            <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
              {currentPrayer.source}
            </span>

            {/* Action buttons: Simpan & Bagikan */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setIsPrayerSaved(true)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                  isPrayerSaved 
                    ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300' 
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${isPrayerSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isPrayerSaved ? '❤️ Tersimpan di Hati' : '❤️ Simpan Doa'}</span>
              </button>

              <button
                onClick={handleSharePrayer}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>📤 Bagikan Doa Ini</span>
              </button>
            </div>

            {shareToast && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-4 py-2 rounded-full shadow-md animate-fadeIn">
                {shareToast}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* =========================================================
          9. PROGRESS SYUKUR (Soothing Minimalist Stats)
          ========================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            🌱 Jejak Langkah Spiritual
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-2">
            Progress Syukur Anda
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-light">
            Setiap detik yang kita gunakan untuk mengingat Allah adalah investasi kedamaian batin yang abadi.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 text-center shadow-xs">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
              🗓️
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-1">
              {Math.max(1, journals.length + 3)} Hari
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Hari Bersyukur
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 text-center shadow-xs">
            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
              ✍️
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-1">
              {journals.length + 12} Nikmat
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Nikmat Ditulis
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 text-center shadow-xs">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
              📖
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-1">
              {progress.completedChapters.length * 3 + 7} Ayat
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Ayat Direnungkan
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 text-center shadow-xs">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
              📚
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-1">
              {progress.completedChapters.length} / 50 Bab
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bab Dibaca
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs font-serif italic text-slate-500 dark:text-slate-400">
            “Barangsiapa yang bersyukur atas nikmat yang sedikit, maka ia akan mampu bersyukur atas nikmat yang banyak.”
          </p>
        </div>
      </section>

      {/* =========================================================
          10. FOOTER EMOSIONAL (Spiritual Closing)
          ========================================================= */}
      <footer className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-amber-50/50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-t border-slate-200 dark:border-slate-800 text-center relative overflow-hidden">
        <div className="w-full md:w-[90%] max-w-none mx-auto space-y-8 relative z-10">
          
          <div className="w-12 h-12 bg-emerald-700/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 fill-emerald-700 dark:fill-emerald-400" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
            Peluklah Nikmatmu Sebelum Menjadi Kenangan
          </h2>

          <div className="space-y-2 text-sm sm:text-lg font-serif text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-xl mx-auto">
            <p>Hari ini mungkin kita masih bisa melihat.</p>
            <p>Masih bisa memeluk keluarga tercinta.</p>
            <p>Masih bisa mengucapkan <span className="font-bold text-emerald-700 dark:text-emerald-400 italic">Alhamdulillah</span>.</p>
            <p className="pt-4 font-normal text-slate-800 dark:text-slate-100">
              Semoga sebelum semua itu menjadi kenangan,<br />kita telah menjadi hamba yang pandai bersyukur.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-200/60 dark:border-slate-800 text-xs text-slate-400 font-mono space-y-2">
            <p>
              © {new Date().getFullYear()} 1000 Nikmat Allah. Pendamping Spiritual Harian Berbasis Al-Qur'an.
            </p>
            <p className="text-[11px] italic">
              Disusun untuk mendekatkan hati kepada sang Pemberi Nikmat.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
};
