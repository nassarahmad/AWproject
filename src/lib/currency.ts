import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  createElement,
} from "react";

export type CurrencyInfo = {
  code: string;
  locale: string;
  rate: number;
};

const DEFAULT_CURRENCY: CurrencyInfo = { code: "JOD", locale: "ar-JO", rate: 1 };

const REGION_CURRENCY_MAP: Record<string, CurrencyInfo> = {
  JO: { code: "JOD", locale: "ar-JO", rate: 1 },
  US: { code: "JOD", locale: "en-JO", rate: 1 },
  CA: { code: "JOD", locale: "en-JO", rate: 1 },
  GB: { code: "JOD", locale: "en-JO", rate: 1 },
  IE: { code: "JOD", locale: "en-JO", rate: 1 },
  FR: { code: "JOD", locale: "fr-JO", rate: 1 },
  DE: { code: "JOD", locale: "de-JO", rate: 1 },
  ES: { code: "JOD", locale: "es-JO", rate: 1 },
  IT: { code: "JOD", locale: "it-JO", rate: 1 },
  NL: { code: "JOD", locale: "nl-JO", rate: 1 },
  SE: { code: "JOD", locale: "sv-JO", rate: 1 },
  NO: { code: "JOD", locale: "nb-JO", rate: 1 },
  DK: { code: "JOD", locale: "da-JO", rate: 1 },
  CH: { code: "JOD", locale: "de-JO", rate: 1 },
  AU: { code: "JOD", locale: "en-JO", rate: 1 },
  NZ: { code: "JOD", locale: "en-JO", rate: 1 },
  JP: { code: "JOD", locale: "ja-JO", rate: 1 },
  CN: { code: "JOD", locale: "zh-JO", rate: 1 },
  IN: { code: "JOD", locale: "hi-JO", rate: 1 },
  AE: { code: "JOD", locale: "ar-JO", rate: 1 },
  SA: { code: "JOD", locale: "ar-JO", rate: 1 },
  KW: { code: "JOD", locale: "ar-JO", rate: 1 },
  QA: { code: "JOD", locale: "ar-JO", rate: 1 },
  EG: { code: "JOD", locale: "ar-JO", rate: 1 },
  TR: { code: "JOD", locale: "tr-JO", rate: 1 },
  BR: { code: "JOD", locale: "pt-JO", rate: 1 },
  MX: { code: "JOD", locale: "es-JO", rate: 1 },
  AR: { code: "JOD", locale: "es-JO", rate: 1 },
  RU: { code: "JOD", locale: "ru-JO", rate: 1 },
};

const LANGUAGE_CURRENCY_MAP: Record<string, CurrencyInfo> = {
  ar: { code: "JOD", locale: "ar-JO", rate: 1 },
  en: { code: "JOD", locale: "en-JO", rate: 1 },
  fr: { code: "JOD", locale: "fr-JO", rate: 1 },
  de: { code: "JOD", locale: "de-JO", rate: 1 },
  es: { code: "JOD", locale: "es-JO", rate: 1 },
  pt: { code: "JOD", locale: "pt-JO", rate: 1 },
  ja: { code: "JOD", locale: "ja-JO", rate: 1 },
  zh: { code: "JOD", locale: "zh-JO", rate: 1 },
};

export function getCurrencyFromLocale(locale?: string): CurrencyInfo {
  const effectiveLocale = (
    locale ||
    (typeof navigator !== "undefined" ? navigator.language : "ar-JO") ||
    "ar-JO"
  )
    .replace("_", "-")
    .toLowerCase();
  const parts = effectiveLocale.split("-");
  const region = parts.length > 1 ? parts[parts.length - 1].toUpperCase() : "";
  const language = parts[0];

  return REGION_CURRENCY_MAP[region] ?? LANGUAGE_CURRENCY_MAP[language] ?? DEFAULT_CURRENCY;
}

export function formatCurrency(amount: number, locale?: string): string {
  const currency = getCurrencyFromLocale(locale);
  const formattedLocale = currency.locale.startsWith("ar") ? "ar-JO" : "en-JO";

  // Use Intl.NumberFormat for standard JOD presentation
  return new Intl.NumberFormat(formattedLocale, {
    style: "currency",
    currency: "JOD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function convertUsdToLocal(amount: number): number {
  return amount;
}

interface CurrencyContextValue {
  currency: CurrencyInfo;
  formatCurrency: (amountUsd: number) => string;
  formatPrice: (amount: number) => string;
  convertUsdToLocal: (amountUsd: number) => number;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyInfo>(DEFAULT_CURRENCY);

  useEffect(() => {
    setCurrency(getCurrencyFromLocale());
  }, []);

  const value = useMemo(() => {
    const formatter = (amount: number) => {
      const formattedLocale = currency.locale.startsWith("ar") ? "ar-JO" : "en-JO";
      return new Intl.NumberFormat(formattedLocale, {
        style: "currency",
        currency: "JOD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount);
    };

    return {
      currency,
      formatCurrency: formatter,
      formatPrice: formatter,
      convertUsdToLocal: (amount: number) => amount,
    };
  }, [currency]);

  return createElement(CurrencyContext.Provider, { value }, children);
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
}

export const formatPrice = formatCurrency;
