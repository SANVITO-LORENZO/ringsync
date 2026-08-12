import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCycle } from "./CycleContext";

export default function OnboardingScreen() {
  const { refreshData } = useCycle();
  const [name, setName] = useState("");
  const [ringDays, setRingDays] = useState(21);
  const [breakDays, setBreakDays] = useState(7);
  const [isInserted, setIsInserted] = useState(true);
  const [actionDate, setActionDate] = useState(new Date());

  const [pickerConfig, setPickerConfig] = useState({
    show: false,
    mode: "date" as "date" | "time",
  });

  const adjustValue = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    current: number,
    amount: number,
    min: number,
    max: number,
  ) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newVal = current + amount;
    if (newVal >= min && newVal <= max) setter(newVal);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setPickerConfig({ show: Platform.OS === "ios", mode: "date" });
    if (event.type === "set" && selectedDate) {
      setPickerConfig({ show: false, mode: "date" });
      setActionDate(selectedDate);
    } else {
      setPickerConfig({ show: false, mode: "date" });
    }
  };

  const finishSetup = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    try {
      actionDate.setHours(0, 0, 0, 0);
      await AsyncStorage.setItem("hasCompletedOnboarding", "true");
      await AsyncStorage.setItem(
        "@user_name",
        name.trim() !== "" ? name : "Bellissima",
      );
      await AsyncStorage.setItem("@ring_days", ringDays.toString());
      await AsyncStorage.setItem("@break_days", breakDays.toString());
      await AsyncStorage.setItem("@is_active", isInserted ? "true" : "false");
      await AsyncStorage.setItem("@last_action_date", actionDate.toISOString());
      await AsyncStorage.setItem("@alarm_type", "none");
      await AsyncStorage.setItem("inventory", "3");

      await refreshData();
      router.replace("/(tabs)/home");
    } catch (e) {
      console.log("Errore nel salvataggio", e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Configurazione</Text>
          <Text style={styles.subtitle}>
            Imposta i tuoi dati base per iniziare.
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Come ti chiami?</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Inserisci il tuo nome..."
              placeholderTextColor="#475569"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Durata del Ciclo</Text>
            <View style={styles.counterRowSpacing}>
              <Text style={styles.cardDesc}>Giorni di utilizzo</Text>
              <View style={styles.counterRow}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => adjustValue(setRingDays, ringDays, -1, 1, 30)}
                >
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.numberText}>{ringDays}</Text>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => adjustValue(setRingDays, ringDays, 1, 1, 30)}
                >
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.counterRowSpacing}>
              <Text style={styles.cardDesc}>Giorni di pausa</Text>
              <View style={styles.counterRow}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() =>
                    adjustValue(setBreakDays, breakDays, -1, 0, 14)
                  }
                >
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.numberText}>{breakDays}</Text>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => adjustValue(setBreakDays, breakDays, 1, 0, 14)}
                >
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.switchRow}>
              <View style={styles.switchTextContainer}>
                <Text style={styles.cardTitle}>Stato Attuale</Text>
                <Text style={styles.cardDesc}>
                  Hai l'anello INSERITO in questo momento?
                </Text>
              </View>
              <Switch
                value={isInserted}
                onValueChange={(v) => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setIsInserted(v);
                }}
                trackColor={{ false: "#2d3340", true: "#ec4899" }}
                thumbColor={"#ffffff"}
              />
            </View>

            <View style={styles.dateTimeContainer}>
              <Text style={styles.cardDescBold}>
                {isInserted
                  ? "In che giorno lo hai INSERITO?"
                  : "In che giorno lo hai RIMOSSO?"}
              </Text>
              <TouchableOpacity
                style={styles.pickerButtonFull}
                onPress={() => setPickerConfig({ show: true, mode: "date" })}
              >
                <Text style={styles.pickerButtonText}>
                  📅{" "}
                  {actionDate.toLocaleDateString("it-IT", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {pickerConfig.show && (
            <DateTimePicker
              value={actionDate}
              mode={pickerConfig.mode}
              is24Hour={true}
              display="spinner"
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.mainButton} onPress={finishSetup}>
          <Text style={styles.mainButtonText}>Salva e Inizia</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1115" },
  scrollContent: { paddingHorizontal: 25, paddingTop: 60, paddingBottom: 40 },
  title: { color: "#ffffff", fontSize: 36, fontWeight: "900", marginBottom: 5 },
  subtitle: { color: "#94a3b8", fontSize: 16, marginBottom: 30 },
  card: {
    backgroundColor: "#1a1d24",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2d3340",
  },
  cardTitle: {
    color: "#ec4899", // Sostituito con il Rosa
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 15,
  },
  textInput: {
    backgroundColor: "#2d3340",
    color: "#ffffff",
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    fontWeight: "600",
  },
  cardDesc: { color: "#94a3b8", fontSize: 14, flex: 1, lineHeight: 20 },
  cardDescBold: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 5,
  },
  counterRowSpacing: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  counterRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2d3340",
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: { color: "#ffffff", fontSize: 22, fontWeight: "600", marginTop: -2 },
  numberText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    width: 40,
    textAlign: "center",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchTextContainer: { flex: 1, paddingRight: 15 },
  dateTimeContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#2d3340",
  },
  pickerButtonFull: {
    backgroundColor: "#2d3340",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
    marginTop: 5,
  },
  pickerButtonText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
  footer: {
    paddingHorizontal: 25,
    paddingBottom: 30,
    paddingTop: 15,
    backgroundColor: "#0f1115",
    borderTopWidth: 1,
    borderTopColor: "#1a1d24",
  },
  mainButton: {
    backgroundColor: "#ec4899", // Sostituito con il Rosa
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  mainButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 1,
  },
});
