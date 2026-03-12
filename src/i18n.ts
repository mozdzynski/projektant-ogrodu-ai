import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  pl: {
    translation: {
      "title": "Projektant Ogrodów AI",
      "upload_text": "Przeciągnij zdjęcie ogrodu tutaj lub kliknij, aby wybrać",
      "style_label": "Wybierz styl:",
      "wishes_placeholder": "Opisz swoje życzenia (np. dużo kwiatów, miejsce na grilla)...",
      "generate_viz": "Generuj Wizualizację",
      "generate_advice": "Generuj Porady Roślinne",
      "generating": "Generowanie...",
      "generating_advice": "Generowanie porad...",
      "show_before": "Pokaż Przed",
      "show_after": "Pokaż Po",
      "expert_advice": "Projekt: {{style}}",
      "suggested_plants": "Proponowane rośliny:",
      "ai_advice": "Eksperckie porady AI:",
      "export_pdf": "Eksportuj do PDF",
      "summary_title": "Podsumowanie projektu ogrodu",
      "summary_style": "Styl",
      "summary_wishes": "Życzenia",
      "summary_visualization": "Wizualizacja"
    }
  },
  en: {
    translation: {
      "title": "AI Garden Designer",
      "upload_text": "Drag garden photo here or click to select",
      "style_label": "Choose a style:",
      "wishes_placeholder": "Describe your wishes (e.g., lots of flowers, BBQ area)...",
      "generate_viz": "Generate Visualization",
      "generate_advice": "Generate Plant Advice",
      "generating": "Generating...",
      "generating_advice": "Generating advice...",
      "show_before": "Show Before",
      "show_after": "Show After",
      "expert_advice": "Project: {{style}}",
      "suggested_plants": "Suggested plants:",
      "ai_advice": "Expert AI Advice:",
      "export_pdf": "Export to PDF",
      "summary_title": "Garden Design Summary",
      "summary_style": "Style",
      "summary_wishes": "Wishes",
      "summary_visualization": "Visualization"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'pl',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
