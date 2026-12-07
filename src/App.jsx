import { useEffect, useState } from "react";
import { PRESET_FOLDERS } from "./data/presetFolders";
import {
  getCustomGroups,
  saveCustomGroup,
  deleteCustomGroup
} from "./services/storageService";
import { generateWordGroupWithAI } from "./services/aiService";
import CreateGroupModal from "./components/CreateGroupModal";
import EditGroupModal from "./components/EditGroupModal";
import WordCard from "./components/WordCard";
import StoryView from "./components/StoryView";
import SongSuggestions from "./components/SongSuggestions";

export default function App() {
  const [customGroups, setCustomGroups] = useState([]);
  const [selectedFolderId, setSelectedFolderId] = useState(PRESET_FOLDERS[0].id);
  const [activeTab, setActiveTab] = useState("words"); // "words" | "story" | "songs"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  useEffect(() => {
    const saved = getCustomGroups();
    setCustomGroups(saved);
  }, []);

  const allFolders = [...customGroups, ...PRESET_FOLDERS];
  const activeFolder =
    allFolders.find((folder) => folder.id === selectedFolderId) || PRESET_FOLDERS[0];

  const handleCreateGroup = async (title, rawWords) => {
    setIsGenerating(true);
    try {
      const newGroup = await generateWordGroupWithAI(title, rawWords);
      const updated = saveCustomGroup(newGroup);
      setCustomGroups(updated);
      setSelectedFolderId(newGroup.id);
      setActiveTab("words");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpdateGroup = async (group, words) => {
    setIsGenerating(true);
    try {
      const regenerated = await generateWordGroupWithAI(
        group.title,
        words.join(", ")
      );
      const updatedGroup = { ...regenerated, id: group.id };
      const updated = saveCustomGroup(updatedGroup);
      setCustomGroups(updated);
      setSelectedFolderId(updatedGroup.id);
      setActiveTab("words");
      setEditingGroup(null);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteGroup = (groupId) => {
    const updated = deleteCustomGroup(groupId);
    setCustomGroups(updated);
    if (selectedFolderId === groupId) {
      setSelectedFolderId(PRESET_FOLDERS[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Üst Menü */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-sm font-extrabold text-white">
                Wordify
              </span>
              <span className="text-xs font-medium text-slate-500">
                Bağlamsal İngilizce Kelime Platformu
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            + Özel Kelime Grubu Oluştur
          </button>
        </div>
      </header>

      {/* Ana Yerleşim */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sol Panel: Hazır ve Özel Klasörler */}
        <aside className="space-y-6 lg:col-span-4">
          {customGroups.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Özel Gruplarım ({customGroups.length})
              </h2>
              <div className="mt-3 space-y-2">
                {customGroups.map((group) => {
                  const isActive = group.id === activeFolder.id;
                  return (
                    <div
                      key={group.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition ${
                        isActive
                          ? "border-indigo-500 bg-indigo-50/70"
                          : "border-slate-100 bg-slate-50 hover:bg-slate-100"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFolderId(group.id);
                          setActiveTab("words");
                        }}
                        className="flex-1 text-left"
                      >
                        <div className="text-sm font-semibold text-slate-900">
                          {group.title}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                          <span className="rounded bg-white px-1.5 py-0.5 font-medium text-indigo-700 border border-indigo-100">
                            {group.cefrLevel}
                          </span>
                          <span>{group.words?.length || 0} kelime</span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingGroup(group)}
                        className="rounded-lg px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                        title="Kelime grubunu düzenle"
                      >
                        Düzenle
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteGroup(group.id)}
                        className="rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                        title="Grubu sil"
                      >
                        Sil
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Hazır Klasörler (Max 30 Kelime)
            </h2>
            <div className="mt-3 space-y-2">
              {PRESET_FOLDERS.map((folder) => {
                const isActive = folder.id === activeFolder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => {
                      setSelectedFolderId(folder.id);
                      setActiveTab("words");
                    }}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isActive
                        ? "border-indigo-500 bg-indigo-50/70"
                        : "border-slate-100 bg-slate-50 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {folder.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">
                        {folder.cefrLevel}
                      </span>
                      <span>{folder.theme}</span>
                      <span>• {folder.words?.length || 0} kelime</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Sağ Panel: Aktif Klasör Çalışma Alanı */}
        <main className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-800">
                    {activeFolder.cefrLevel}
                  </span>
                  {activeFolder.theme && (
                    <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-700">
                      {activeFolder.theme}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">
                    {activeFolder.words?.length || 0} / 30 kelime
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-bold text-slate-900">
                  {activeFolder.title}
                </h1>
              </div>
            </div>

            {/* Sekmeler */}
            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActiveTab("words")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "words"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Sözlük Kartları ({activeFolder.words?.length || 0})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("story")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "story"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Bağlamsal Hikaye
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("songs")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "songs"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Şarkı Önerileri ({activeFolder.songs?.length || 0})
              </button>
            </div>
          </div>

          {activeTab === "words" && (
            <div className="grid gap-4 md:grid-cols-2">
              {(activeFolder.words || []).map((wordItem, idx) => (
                <WordCard key={`${wordItem.word}-${idx}`} wordItem={wordItem} />
              ))}
            </div>
          )}

          {activeTab === "story" && (
            <StoryView
              key={activeFolder.id}
              story={activeFolder.story}
              words={activeFolder.words}
            />
          )}

          {activeTab === "songs" && (
            <SongSuggestions songs={activeFolder.songs} />
          )}
        </main>
      </div>

      <CreateGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateGroup={handleCreateGroup}
        isLoading={isGenerating}
      />
      {editingGroup && (
        <EditGroupModal
          group={editingGroup}
          isOpen
          onClose={() => setEditingGroup(null)}
          onSave={handleUpdateGroup}
          isLoading={isGenerating}
        />
      )}
    </div>
  );
}