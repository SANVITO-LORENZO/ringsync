import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const translations: any = {
  Italiano: {
    tabHome: "Home", tabCal: "Calendario", tabSet: "Impostazioni",
    homeGreeting: "Bentornata,", homeInserted: "Inserito", homePaused: "In Pausa", homeStock: "Scorta:",
    homeActive: "ANELLO ATTIVO", homeBreak: "SETTIMANA DI PAUSA", homeDay: "Giorno", homeOf: "di",
    homeRemoveIn: "Rimuovi tra", homeInsertIn: "Inserisci tra", homeDays: "giorni", homeOverdue: "⚠️ IN RITARDO DI",
    homeBtnRemove: "REGISTRA RIMOZIONE", homeBtnInsert: "REGISTRA INSERIMENTO",
    alertRemTitle: "Rimozione Anello", alertInsTitle: "Inserimento Anello",
    alertRemMsg: "Confermi di voler registrare la rimozione dell'anello?", alertInsMsg: "Confermi di aver inserito un nuovo anello? (La scorta verrà aggiornata)",
    alertConfirm: "Conferma", cancel: "Annulla",
    calTitle: "Il tuo Calendario", calSub: "La tua mappa temporale esatta", calInsert: "Inserimento", calRemove: "Rimozione", calCover: "Copertura",
    settings: "Impostazioni", alarms: "Gestione Sveglie", alarmsDesc: "In quali occasioni vuoi essere avvisata?",
    off: "Spente", onlyInsert: "Solo Inserimento", onlyRemove: "Solo Rimozione", both: "Entrambi i cicli",
    daysBefore: "Giorni di preavviso:", whatTime: "A che ora vuoi la notifica?", inventory: "Gestione Scorta",
    inventoryDesc: "Quanti anelli hai in casa?", preferences: "Preferenze", language: "Lingua",
    discreet: "Modalità Discreta", discreetDesc: "Nasconde le parole esplicite dalle notifiche.",
    infoPrivacy: "Info e Privacy", privacyPolicy: "Informativa sulla Privacy", terms: "Termini di Servizio",
    appVersion: "Versione App", dangerZone: "ZONA PERICOLOSA", formatApp: "Formatta App",
    formatAlertTitle: "ATTENZIONE", formatAlertMsg: "Sei sicura di voler cancellare TUTTI i dati? Dovrai riconfigurare l'app da zero.",
    yesFormat: "Sì, Formatta", chooseLang: "Scegli la Lingua"
  },
  English: {
    tabHome: "Home", tabCal: "Calendar", tabSet: "Settings",
    homeGreeting: "Welcome back,", homeInserted: "Inserted", homePaused: "Paused", homeStock: "Stock:",
    homeActive: "RING ACTIVE", homeBreak: "BREAK WEEK", homeDay: "Day", homeOf: "of",
    homeRemoveIn: "Remove in", homeInsertIn: "Insert in", homeDays: "days", homeOverdue: "⚠️ OVERDUE BY",
    homeBtnRemove: "🔴 LOG REMOVAL", homeBtnInsert: "🔵 LOG INSERTION",
    alertRemTitle: "Ring Removal", alertInsTitle: "Ring Insertion",
    alertRemMsg: "Are you sure you want to log the ring removal?", alertInsMsg: "Are you sure you inserted a new ring? (Stock will be updated)",
    alertConfirm: "Confirm", cancel: "Cancel",
    calTitle: "Your Calendar", calSub: "Your exact time map", calInsert: "Insertion", calRemove: "Removal", calCover: "Coverage",
    settings: "Settings", alarms: "Alarms Management", alarmsDesc: "When do you want to be notified?",
    off: "Off", onlyInsert: "Insert Only", onlyRemove: "Remove Only", both: "Both cycles",
    daysBefore: "Days of notice:", whatTime: "At what time?", inventory: "Inventory Management",
    inventoryDesc: "How many rings do you have at home?", preferences: "Preferences", language: "Language",
    discreet: "Discreet Mode", discreetDesc: "Hides explicit words from lock screen notifications.",
    infoPrivacy: "Info & Privacy", privacyPolicy: "Privacy Policy", terms: "Terms of Service",
    appVersion: "App Version", dangerZone: "DANGER ZONE", formatApp: "Format App",
    formatAlertTitle: "WARNING", formatAlertMsg: "Are you sure you want to delete ALL data? You'll have to reconfigure from scratch.",
    yesFormat: "Yes, Format", chooseLang: "Choose Language"
  }
};

type LanguageContextType = {
  language: string;
  changeLanguage: (lang: string) => void;
  t: (key: string) => string;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'Italiano',
  changeLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState("Italiano");

  useEffect(() => {
    AsyncStorage.getItem("@language").then((lang) => {
      if (lang && translations[lang]) setLanguage(lang);
    });
  }, []);

  const changeLanguage = async (lang: string) => {
    setLanguage(lang);
    await AsyncStorage.setItem("@language", lang);
  };

  const t = (key: string) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);