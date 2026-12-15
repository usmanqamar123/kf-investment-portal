
export const DEFAULT_INVESTMENT_PREFERENCES = {
  region: "All Regions",
  assetClass: "All Assets",
  minYield: "6",
  maxBudget: "0",
  tenure: "Any",
};

const STORAGE_KEY = "kf_investment_preferences";

export function getInvestmentPreferences() {
  if (typeof window === "undefined") {
    return DEFAULT_INVESTMENT_PREFERENCES;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? { ...DEFAULT_INVESTMENT_PREFERENCES, ...JSON.parse(saved) }
      : DEFAULT_INVESTMENT_PREFERENCES;
  } catch {
    return DEFAULT_INVESTMENT_PREFERENCES;
  }
}

export function saveInvestmentPreferences(preferences) {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));

  window.dispatchEvent(new Event("investment-preferences-updated"));
}
