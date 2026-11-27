import { createContext, useContext, useEffect, useState } from "react";
export type Locale = "en" | "ur";
export type Text = { en: string; ur: string };
const KEY = "dignitas.locale";
const Ctx = createContext<{ locale: Locale; setLocale: (l: Locale) => void }>({
  locale: "en",
  setLocale: () => {},
});
function initial(): Locale {
  try {
    return window.sessionStorage.getItem(KEY) === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}
/** Session-scoped language choice shared by every public route. */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initial);
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ur" ? "rtl" : "ltr";
    try {
      window.sessionStorage.setItem(KEY, locale);
    } catch {
      /* private mode: choice lasts for this page only */
    }
  }, [locale]);
  return <Ctx.Provider value={{ locale, setLocale }}>{children}</Ctx.Provider>;
}
export function useLocale() {
  const { locale, setLocale } = useContext(Ctx);
  const t = (s: Text) => s[locale];
  return { locale, setLocale, t, dir: locale === "ur" ? "rtl" : "ltr" } as const;
}
export function LocaleSwitch() {
  const { locale, setLocale } = useLocale();
  return (
    <div className="locale-switch" role="group" aria-label="Language / زبان">
      <button
        type="button"
        lang="en"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        English
      </button>
      <button
        type="button"
        lang="ur"
        aria-pressed={locale === "ur"}
        onClick={() => setLocale("ur")}
      >
        اردو
      </button>
    </div>
  );
}
