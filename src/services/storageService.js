const STORAGE_KEY = "wordify_custom_groups_v1";

export function getCustomGroups() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("localStorage okuma hatası:", error);
    return [];
  }
}

export function saveCustomGroup(group) {
  try {
    if (!group || !group.id) {
      throw new Error("Geçerli bir grup verisi bulunamadı.");
    }

    const current = getCustomGroups();
    const alreadySaved = current.some((item) => item.id === group.id);
    const updated = alreadySaved
      ? current.map((item) => (item.id === group.id ? group : item))
      : [group, ...current];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error("localStorage kayıt hatası:", error);
    throw new Error("Veriler tarayıcı hafızasına kaydedilemedi.");
  }
}

export function deleteCustomGroup(groupId) {
  try {
    const current = getCustomGroups();
    const updated = current.filter((item) => item.id !== groupId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error("localStorage silme hatası:", error);
    throw new Error("Grup silinirken bir hata oluştu.");
  }
}