import { Injectable, signal } from '@angular/core';

export type Language = 'en' | 'es';

interface Translations {
  [key: string]: {
    en: string;
    es: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang = signal<Language>('en');

  private translations: Translations = {
    'title': { en: 'Valorant Database', es: 'Base de Datos Valorant' },
    'agents': { en: 'Agents', es: 'Agentes' },
    'weapons': { en: 'Weapons', es: 'Armas' },
    'maps': { en: 'Maps', es: 'Mapas' },
    'buddies': { en: 'Gun Buddies', es: 'Dijes' },
    'sprays': { en: 'Sprays', es: 'Sprays' },
    'playerCards': { en: 'Player Cards', es: 'Tarjetas' },
    'abilities': { en: 'Abilities', es: 'Habilidades' },
    'error': { en: 'Error loading data', es: 'Error al cargar datos' },
    'darkMode': { en: 'Dark Mode', es: 'Modo Oscuro' },
    'lightMode': { en: 'Light Mode', es: 'Modo Claro' }
  };

  translate(key: string): string {
    return this.translations[key]?.[this.currentLang()] || key;
  }

  setLanguage(lang: Language): void {
    this.currentLang.set(lang);
  }
}
