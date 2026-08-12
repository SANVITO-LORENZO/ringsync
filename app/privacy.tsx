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

export default function PrivacyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#ec4899" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.lastUpdated}>
          Ultimo aggiornamento: Agosto 2026
        </Text>

        <Text style={styles.sectionTitle}>
          1. Raccolta e Archiviazione dei Dati
        </Text>
        <Text style={styles.paragraph}>
          La tutela della tua privacy è il principio fondamentale di questa
          applicazione. Tutti i dati generati e inseriti nell'app (inclusi i
          giorni di ciclo, le date di inserimento e rimozione, e le tue
          preferenze personali) sono archiviati{" "}
          <Text style={{ fontWeight: "bold", color: "#ec4899" }}>
            esclusivamente in locale
          </Text>{" "}
          sulla memoria del tuo dispositivo. Non utilizziamo database cloud,
          server esterni o servizi di sincronizzazione. I tuoi dati non escono
          mai dal tuo telefono.
        </Text>

        <Text style={styles.sectionTitle}>
          2. Condivisione dei Dati (No Analytics)
        </Text>
        <Text style={styles.paragraph}>
          Non raccogliamo, non tracciamo, non vendiamo e non condividiamo alcun
          tipo di dato personale con terze parti, agenzie pubblicitarie o enti
          governativi. L'applicazione non integra software di tracciamento o di
          analisi comportamentale.
        </Text>

        <Text style={styles.sectionTitle}>
          3. Funzionamento delle Notifiche
        </Text>
        <Text style={styles.paragraph}>
          I promemoria e gli allarmi sono gestiti nativamente dal sistema
          operativo del tuo smartphone ("Notifiche Locali"). Nessun server
          esterno elabora i tuoi orari o le tue abitudini per inviarti queste
          notifiche.
        </Text>

        <Text style={styles.sectionTitle}>
          4. Diritti dell'Utente e Cancellazione
        </Text>
        <Text style={styles.paragraph}>
          Hai il controllo totale sulle tue informazioni. Poiché i dati sono
          salvati solo sul tuo telefono, puoi cancellarli definitivamente in
          qualsiasi momento utilizzando la funzione "Formatta App" presente
          nelle Impostazioni, oppure disinstallando l'applicazione. Questa
          azione è irreversibile.
        </Text>

        <Text style={styles.sectionTitle}>5. Contatti</Text>
        <Text style={styles.paragraph}>
          Per qualsiasi domanda relativa alla tua privacy o al funzionamento
          dell'applicazione, puoi contattare lo sviluppatore all'indirizzo
          email: lorenzo.sanvito.dev@gmail.com.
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
