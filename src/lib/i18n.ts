import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: "Command Center Dashboard",
      search: "Search or jump to...",
      home: "Home",
      users: "Operatives",
      analytics: "Analytics",
      projects: "Operations",
      messages: "Transmissions",
      theme: "Interface Mode",
      status: "Operational Status",
      online: "Systems Online",
      logout: "Terminate Session",
      accent: "Accent Core"
    }
  },
  ur: {
    translation: {
      welcome: "کمانڈ سینٹر ڈیش بورڈ",
      search: "تلاش کریں...",
      home: "ہوم",
      users: "آپریٹوز",
      analytics: "تجزیات",
      projects: "آپریشنز",
      messages: "پیغامات",
      theme: "انٹرفیس موڈ",
      status: "آپریشنل حیثیت",
      online: "سسٹم آن لائن",
      logout: "سیشن ختم کریں",
      accent: "ایکسنٹ کور"
    }
  },
  es: {
    translation: {
      welcome: "Panel de Centro de Mando",
      search: "Buscar o ir a...",
      home: "Inicio",
      users: "Operativos",
      analytics: "Analítica",
      projects: "Operaciones",
      messages: "Transmisiones",
      theme: "Modo de Interfaz",
      status: "Estado Operativo",
      online: "Sistemas en Línea",
      logout: "Terminar Sesión",
      accent: "Core de Acento"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
