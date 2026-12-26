const STORAGE_KEY = "ders_app_progress_v1";

const defaultState = {
  xp: 0,
  streak: 1,
  lastDate: new Date().toISOString().slice(0, 10),
  completedModules: []
};

window.DersProgress = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  },
  save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },
  addXP(amount, moduleId) {
    const state = this.load();
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDate !== today) {
      const diff = (new Date(today) - new Date(state.lastDate)) / 86400000;
      state.streak = diff === 1 ? state.streak + 1 : 1;
      state.lastDate = today;
    }
    state.xp += amount;
    if (moduleId && !state.completedModules.includes(moduleId)) {
      state.completedModules.push(moduleId);
    }
    this.save(state);
    return state;
  },
  exportData() {
    return JSON.stringify(this.load());
  },
  importData(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    this.save({ ...defaultState, ...parsed });
  }
};
