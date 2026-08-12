import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TermsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#ec4899" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Termini di Servizio</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.lastUpdated}>
          Ultimo aggiornamento: Agosto 2026
        </Text>

        <Text style={styles.sectionTitle}>1. Accettazione dei Termini</Text>
        <Text style={styles.paragraph}>
          Scaricando, installando e utilizzando questa applicazione, l'utente
          accetta integralmente e senza riserve i presenti Termini di Servizio.
          Se non si accettano questi termini, si è pregati di disinstallare
          immediatamente l'app.
        </Text>

        <Text style={styles.sectionTitle}>
          2. Esclusione di Consulenza Medica
        </Text>
        <Text
          style={[styles.paragraph, { color: "#ec4899", fontWeight: "bold" }]}
        >
          QUESTA APPLICAZIONE NON FORNISCE CONSIGLI MEDICI, DIAGNOSI O
          TRATTAMENTI.
        </Text>
        <Text style={styles.paragraph}>
          L'app è stata progettata esclusivamente come strumento di supporto
          personale (calendario e promemoria digitale) per aiutare l'utente a
          tracciare le tempistiche del proprio anello. Non sostituisce in alcun
          modo il parere, la prescrizione o il consulto di un medico, di un
          ginecologo o di un professionista sanitario qualificato.
        </Text>

        <Text style={styles.sectionTitle}>
          3. Limitazione Estrema di Responsabilità
        </Text>
        <Text style={styles.paragraph}>
          L'utente comprende e accetta che lo sviluppatore di questa
          applicazione non può essere ritenuto responsabile, in nessuna
          circostanza, per:
          {"\n"}• Gravidanze indesiderate.
          {"\n"}• Problemi di salute o effetti collaterali legati all'uso o al
          malfunzionamento del proprio dispositivo medico.
          {"\n"}• Dimenticanze dovute alla mancata ricezione di una notifica
          (causate da spegnimento del telefono, bug di sistema, impostazioni di
          risparmio energetico o cancellazione involontaria dell'avviso).
          {"\n"}
          L'uso corretto e puntuale del dispositivo contraccettivo rimane di
          esclusiva responsabilità dell'utente.
        </Text>

        <Text style={styles.sectionTitle}>4. Accuratezza dei Dati</Text>
        <Text style={styles.paragraph}>
          L'efficacia dei calcoli forniti dall'app dipende interamente
          dall'accuratezza dei dati inseriti (giorni di durata, date fornite).
          Lo sviluppatore non garantisce la precisione temporale in caso di
          input errati da parte dell'utente.
        </Text>

        <Text style={styles.sectionTitle}>5. Modifiche al Servizio</Text>
        <Text style={styles.paragraph}>
          Ci riserviamo il diritto di aggiornare, modificare o interrompere
          (temporaneamente o permanentemente) l'applicazione e le sue
          funzionalità senza preavviso.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1115" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#2d3340",
  },
  backButton: { padding: 5 },
  headerTitle: { color: "#ffffff", fontSize: 20, fontWeight: "800" },
  content: { padding: 25, paddingBottom: 50 },
  lastUpdated: {
    color: "#94a3b8",
    fontSize: 14,
    marginBottom: 25,
    fontStyle: "italic",
  },
  sectionTitle: {
    color: "#ec4899",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
  },
  paragraph: {
    color: "#cbd5e1",
    fontSize: 15,
    lineHeight: 24,
    textAlign: "justify",
  },
});
