import React, { useState, useEffect } from 'react';
import { ActiveTab, Chapter, JournalEntry, UserProgress } from './types/nikmat';
import { getProgress, toggleChapterCompletion, markAudioListened, getJournals, addJournalEntry, deleteJournalEntry, updateJournalEntry, saveProgress, getSyncedChapterId, saveSyncedChapterId } from './utils/storage';
import { Navbar } from './components/Navbar';
import { SpiritualHomeView } from './components/SpiritualHomeView';
import { CatalogSection } from './components/CatalogSection';
import { AudioPlaylistPlayer } from './components/AudioPlaylistPlayer';
import { JournalSection } from './components/JournalSection';
import { AiGratitudeAssistant } from './components/AiGratitudeAssistant';
import { GuideSection } from './components/GuideSection';
import { MediaViewerModal } from './components/MediaViewerModal';
import { DocumentTabView } from './components/DocumentTabView';
import { ProgressModal } from './components/ProgressModal';
import { ChapterExplanationModal } from './components/ChapterExplanationModal';
import { ApiKeyModal } from './components/ApiKeyModal';
import { AppLogo } from './components/AppLogo';
import { CHAPTERS } from './data/nikmatData';
import { Moon, Sun, Heart, BookOpen, Sparkles, Headphones, PenTool } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [journals, setJournals] = useState<JournalEntry[]>(getJournals());
  const [searchTerm, setSearchTerm] = useState('');
  
  // Theme state (Dark/Light)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Modal states
  const [selectedMediaChapter, setSelectedMediaChapter] = useState<Chapter | null>(null);
  const [selectedMediaType, setSelectedMediaType] = useState<'ebook' | 'slide' | 'audio' | 'jurnal' | null>(null);
  const [selectedExplanationChapter, setSelectedExplanationChapter] = useState<Chapter | null>(null);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [journalSelectedChapter, setJournalSelectedChapter] = useState<Chapter | null>(null);
  const [syncedChapterId, setSyncedChapterId] = useState<number>(getSyncedChapterId());

  const handleUpdateSyncedChapter = (id: number) => {
    setSyncedChapterId(id);
    saveSyncedChapterId(id);
    const ch = CHAPTERS.find(c => c.id === id);
    if (ch) setJournalSelectedChapter(ch);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleComplete = (chapterId: number) => {
    const updated = toggleChapterCompletion(chapterId);
    setProgress({ ...updated });
  };

  const handleMarkAudioListened = (chapterId: number) => {
    const updated = markAudioListened(chapterId);
    setProgress({ ...updated });
  };

  const handleOpenMedia = (chapter: Chapter, type: 'ebook' | 'slide' | 'audio' | 'jurnal') => {
    handleUpdateSyncedChapter(chapter.id);
    if (type === 'ebook') {
      setActiveTab('ebook');
    } else if (type === 'slide') {
      setActiveTab('slide');
    } else if (type === 'audio') {
      handleMarkAudioListened(chapter.id);
      setActiveTab('audio');
    } else if (type === 'jurnal') {
      setActiveTab('printable');
    }
  };

  const handleCloseMedia = () => {
    setSelectedMediaChapter(null);
    setSelectedMediaType(null);
  };

  const handleOpenExplanation = (chapter: Chapter) => {
    handleUpdateSyncedChapter(chapter.id);
    setSelectedExplanationChapter(chapter);
  };

  const handleAddJournal = (entry: Omit<JournalEntry, 'id'>) => {
    const updated = addJournalEntry(entry);
    setJournals([...updated]);
  };

  const handleDeleteJournal = (id: string) => {
    const updated = deleteJournalEntry(id);
    setJournals([...updated]);
  };

  const handleUpdateJournal = (entry: JournalEntry) => {
    const updated = updateJournalEntry(entry);
    setJournals([...updated]);
  };

  const handleResetProgress = () => {
    const fresh: UserProgress = {
      completedChapters: [],
      listenedAudios: [],
      downloadedMedia: [],
      streakDays: 1,
      lastVisited: new Date().toISOString()
    };
    saveProgress(fresh);
    setProgress(fresh);
    setIsProgressModalOpen(false);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 selection:bg-emerald-500 selection:text-white`}>
      
      {/* Top Header with Left Off-Canvas Drawer Menu */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progress={progress}
        onOpenProgress={() => setIsProgressModalOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-16">
        
        {/* Tab 1: Beranda / Hero (Spiritual Sanctuary) */}
        {activeTab === 'beranda' && (
          <SpiritualHomeView
            setActiveTab={setActiveTab}
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onOpenCatalog={() => setActiveTab('katalog')}
            onSelectChapter={(id) => {
              const ch = CHAPTERS.find(c => c.id === id);
              if (ch) handleOpenMedia(ch, 'ebook');
            }}
            progress={progress}
            journals={journals}
            onSaveQuickJournal={(reflection) => {
              handleAddJournal({
                date: new Date().toISOString(),
                chapterId: syncedChapterId,
                chapterTitle: CHAPTERS.find(c => c.id === syncedChapterId)?.title || "Nikmat Iman dan Kehidupan",
                title: `Syukur & Muhasabah Bab #${syncedChapterId}`,
                reflection: reflection,
                gratitudeRating: 5,
                tags: ['syukur-harian', `bab-${syncedChapterId}`]
              });
            }}
          />
        )}

        {/* Menu 2: E-Book */}
        {activeTab === 'ebook' && (
          <DocumentTabView
            mode="ebook"
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onOpenExplanation={handleOpenExplanation}
          />
        )}

        {/* Menu 3: Slide */}
        {activeTab === 'slide' && (
          <DocumentTabView
            mode="slide"
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onOpenExplanation={handleOpenExplanation}
          />
        )}

        {/* Tab 2: 50 Bab Katalog */}
        {activeTab === 'katalog' && (
          <CatalogSection
            progress={progress}
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onToggleComplete={handleToggleComplete}
            onOpenMedia={handleOpenMedia}
            onOpenExplanation={handleOpenExplanation}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        )}

        {/* Tab 3: Audio Pembahasan */}
        {activeTab === 'audio' && (
          <AudioPlaylistPlayer
            progress={progress}
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onMarkListened={handleMarkAudioListened}
            onSelectChapterToView={(ch) => handleOpenMedia(ch, 'audio')}
          />
        )}

        {/* Tab 4: Jurnal Muhasabah */}
        {activeTab === 'jurnal' && (
          <JournalSection
            journals={journals}
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenMedia={(ch, type) => handleOpenMedia(ch, type)}
            onAddEntry={handleAddJournal}
            onUpdateEntry={handleUpdateJournal}
            onDeleteEntry={handleDeleteJournal}
            initialSelectedChapter={journalSelectedChapter}
            onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          />
        )}

        {/* Menu 6: Worksheet Printable */}
        {activeTab === 'printable' && (
          <DocumentTabView
            mode="printable"
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onOpenExplanation={handleOpenExplanation}
          />
        )}

        {/* Tab 5: AI Tafakur */}
        {activeTab === 'ai-tafakur' && (
          <AiGratitudeAssistant
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenChapter={(ch) => {
              handleOpenMedia(ch, 'ebook');
            }}
            onSaveToJournal={(entry) => {
              handleAddJournal(entry);
              setActiveTab('jurnal');
            }}
            onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          />
        )}

        {/* Tab 6: Panduan & Pengantar */}
        {activeTab === 'panduan' && (
          <GuideSection />
        )}

      </main>

      {/* Floating Theme Toggle & Quick Help Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-amber-400 border border-slate-200 dark:border-slate-700 shadow-xl hover:scale-110 transition-all flex items-center justify-center"
          title={isDarkMode ? "Ganti ke Mode Terang (Light Mode)" : "Ganti ke Mode Gelap (Dark Mode)"}
        >
          {isDarkMode ? <Sun className="w-5 h-5 fill-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="w-full md:w-[90%] max-w-none mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2">
            <div className="mb-3">
              <AppLogo size="md" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mb-4 font-light">
              Jurnal Syukur, Tadabbur Al-Qur'an, dan Muhasabah Harian Berbasis Al-Qur'an. Membantu setiap Muslim menyadari nikmat Allah sebelum nikmat itu menjadi kenangan.
            </p>
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold italic text-xs">
              <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Semoga kita dicatat sebagai hamba yang pandai bersyukur (Abdan Syakura). Aamiin.</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveTab('beranda')} className="hover:text-emerald-600 cursor-pointer">1. Beranda</button></li>
              <li><button onClick={() => setActiveTab('katalog')} className="hover:text-emerald-600 cursor-pointer">2. Materi Aplikasi</button></li>
              <li><button onClick={() => setActiveTab('slide')} className="hover:text-emerald-600 cursor-pointer">3. Slide</button></li>
              <li><button onClick={() => setActiveTab('audio')} className="hover:text-emerald-600 cursor-pointer">4. Kajian Audio</button></li>
              <li><button onClick={() => setActiveTab('ai-tafakur')} className="hover:text-emerald-600 cursor-pointer">5. Teman Muhasabah (AI)</button></li>
              <li><button onClick={() => setActiveTab('jurnal')} className="hover:text-emerald-600 cursor-pointer">6. Worksheet Digital</button></li>
              <li><button onClick={() => setActiveTab('printable')} className="hover:text-emerald-600 cursor-pointer">7. Worksheet Printable (Pdf)</button></li>
              <li><button onClick={() => setActiveTab('ebook')} className="hover:text-emerald-600 cursor-pointer">8. Ebook (Sumber)</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Media Pembelajaran
            </h4>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveTab('ebook')} className="flex items-center gap-1.5 hover:text-emerald-600 cursor-pointer"><BookOpen className="w-3.5 h-3.5 text-emerald-500" /> E-Book PDF Lengkap</button></li>
              <li><button onClick={() => setActiveTab('audio')} className="flex items-center gap-1.5 hover:text-emerald-600 cursor-pointer"><Headphones className="w-3.5 h-3.5 text-purple-500" /> Audio Pembahasan Bab 1-50</button></li>
              <li><button onClick={() => setActiveTab('slide')} className="flex items-center gap-1.5 hover:text-emerald-600 cursor-pointer"><Sparkles className="w-3.5 h-3.5 text-blue-500" /> Slide Presentasi Visual</button></li>
              <li><button onClick={() => setActiveTab('printable')} className="flex items-center gap-1.5 hover:text-emerald-600 cursor-pointer"><Heart className="w-3.5 h-3.5 text-amber-500" /> Worksheet Printable</button></li>
              <li><button onClick={() => setActiveTab('jurnal')} className="flex items-center gap-1.5 hover:text-emerald-600 cursor-pointer"><PenTool className="w-3.5 h-3.5 text-teal-500" /> Worksheet Digital</button></li>
            </ul>
          </div>

        </div>

        <div className="w-full md:w-[90%] max-w-none mx-auto mt-6 p-4 sm:px-8 bg-emerald-500 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.15em] font-semibold shadow-md shadow-emerald-500/10">
          <div className="flex items-center gap-6">
            <span className="opacity-80">© {new Date().getFullYear()} Portal 1000 Nikmat Allah</span>
            <span className="hidden md:inline opacity-80">Elegance Access Edition</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> Semua Sistem Aktif</span>
            <div className="flex items-center gap-4 opacity-90">
              <button onClick={() => setActiveTab('panduan')} className="hover:underline">Pengantar</button>
              <button onClick={() => setActiveTab('panduan')} className="hover:underline">Panduan</button>
              <button onClick={() => setActiveTab('panduan')} className="hover:underline">Doa</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <MediaViewerModal
        chapter={selectedMediaChapter}
        mediaType={selectedMediaType}
        onClose={handleCloseMedia}
        onOpenDigitalJournal={(ch) => {
          setJournalSelectedChapter(ch);
          setActiveTab('jurnal');
        }}
        onOpenExplanation={handleOpenExplanation}
        onToggleComplete={(id) => {
          handleToggleComplete(id);
        }}
        isCompleted={selectedMediaChapter ? progress.completedChapters.includes(selectedMediaChapter.id) : false}
      />
      <ChapterExplanationModal
        chapter={selectedExplanationChapter}
        onClose={() => setSelectedExplanationChapter(null)}
        onOpenDigitalJournal={(ch) => {
          setJournalSelectedChapter(ch);
          setActiveTab('jurnal');
        }}
        onOpenPdfMedia={(ch) => {
          handleOpenMedia(ch, 'ebook');
        }}
        onToggleComplete={(id) => {
          handleToggleComplete(id);
        }}
        isCompleted={selectedExplanationChapter ? progress.completedChapters.includes(selectedExplanationChapter.id) : false}
      />

      <ProgressModal
        isOpen={isProgressModalOpen}
        onClose={() => setIsProgressModalOpen(false)}
        progress={progress}
        journalCount={journals.length}
        onResetProgress={handleResetProgress}
      />

      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
      />

    </div>
  );
}
