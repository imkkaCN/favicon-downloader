
const locales = ['en', 'es', 'de_DE', 'fr', 'it', 'nl', 'pl', 'pt', 'sv', 'tr', 'ru', 'zh', 'ja', "ko"] as const;
const defaultLocale = "zh" as const;

export type LocaleType = typeof locales[number];

export const appConfig = {
  appDomain: process.env.NODE_ENV === 'development' ? "127.0.0.1:3000" : "icon.imkka.cn",
  appRootDomain: "imkka.cn",
  appName: "IMKKA 图标提取",
  appDescription: "输入域名，提取任意网站的 favicon 图标，支持多尺寸下载与 HTML 代码生成",
  i18n: {
    locales,
    defaultLocale,
    labels: {
      "de_DE": "Deutsch",
      "en": "English",
      "es": "Español",
      "fr": "Français",
      "it": "Italian",
      "pt": "Português",
      "nl": "Nederlands",
      "pl": "Polski",
      "sv": "Svenska",
      "tr": "Türkçe",
      "ru": "Русский",
      "ja": "日本語",
      "zh": "中文",
      "ko": "한국어"
    } as Record<LocaleType, string>
  }
}