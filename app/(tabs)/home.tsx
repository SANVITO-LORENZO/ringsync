import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Alert,
  LogBox,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCycle } from "../CycleContext";
import { useLanguage } from "../LanguageContext";

LogBox.ignoreLogs(["expo-notifications: Android Push notifications"]);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function App() {
  const { t, language } = useLanguage();
  const {
    userName,
    isActive,
    actionDate,
    ringDays,
    breakDays,
    inventory,
    toggleRing,
    isLoading,
  } = useCycle();

  if (isLoading) return <View style={styles.container} />;

  const getDaysPassed = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(actionDate);
    start.setHours(0, 0, 0, 0);
    return (
      Math.round((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) +
      1
    );
  };

  const daysPassed = getDaysPassed();
  const targetDays = isActive ? ringDays : breakDays;

  // Correzione Matematica: aggiungiamo +1 per calcolare correttamente il giorno dell'azione
  const remainingDays = targetDays - daysPassed + 1;

  const isActionDay = remainingDays === 0; // È il giorno esatto dell'inserimento/rimozione
  const isOverdue = remainingDays < 0; // Sei in ritardo

  const confirmToggleRing = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      isActive ? t("alertRemTitle") : t("alertInsTitle"),
      isActive ? t("alertRemMsg") : t("alertInsMsg"),
      [
        { text: t("cancel"), style: "cancel" },
        {
          text: t("alertConfirm"),
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            await toggleRing();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitleSmall}>{t("homeGreeting")}</Text>
          <Text style={styles.headerTitle}>{userName}</Text>
        </View>
        <View style={styles.inventoryBadge}>
          <Text style={styles.inventoryText}>
            {t("homeStock")} {inventory}
          </Text>
        </View>
      </View>

      <View style={styles.circleContainer}>
        <View
          style={[
            styles.ringCircle,
            isActive ? styles.ringActive : styles.ringInactive,
            isActionDay ? styles.ringActionDay : null,
            isOverdue ? styles.ringOverdue : null,
          ]}
        >
          <Text
            style={[
              styles.statusTitle,
              isOverdue
                ? { color: "#ef4444" }
                : isActionDay
                  ? { color: "#fbbf24" }
                  : null,
            ]}
          >
            {isActive ? t("homeActive") : t("homeBreak")}
          </Text>
          <Text
            style={[
              styles.dayCounter,
              isOverdue
                ? { color: "#ef4444" }
                : isActionDay
                  ? { color: "#fbbf24" }
                  : null,
            ]}
          >
            {t("homeDay")} {daysPassed} {t("homeOf")} {targetDays}
          </Text>

          {isOverdue ? (
            <Text style={styles.overdueText}>
              {t("homeOverdue")} {Math.abs(remainingDays)}{" "}
              {t("homeDays").toUpperCase()}
            </Text>
          ) : isActionDay ? (
            <Text style={styles.todayText}>
              {language === "English"
                ? "ACTION REQUIRED TODAY"
                : "DA FARE OGGI"}
            </Text>
          ) : (
            <Text style={styles.subText}>
              {isActive
                ? `${t("homeRemoveIn")} ${remainingDays} ${t("homeDays")}`
                : `${t("homeInsertIn")} ${remainingDays} ${t("homeDays")}`}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[
            styles.mainButton,
            isActive ? styles.buttonRemove : styles.buttonInsert,
          ]}
          onPress={confirmToggleRing}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isActive ? t("homeBtnRemove") : t("homeBtnInsert")}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1115" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 20,
    marginTop: 40,
  },
  headerTitleSmall: {
    color: "#94a3b8",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  inventoryBadge: {
    backgroundColor: "#1a1d24",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#2d3340",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  inventoryText: { color: "#ec4899", fontSize: 14, fontWeight: "800" },
  circleContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  ringCircle: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1d24",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 15,
  },
  ringActive: { borderColor: "#ec4899", shadowColor: "#ec4899" },
  ringInactive: { borderColor: "#a855f7", shadowColor: "#a855f7" },
  ringActionDay: {
    borderColor: "#fbbf24",
    backgroundColor: "rgba(251, 191, 36, 0.05)",
    shadowColor: "#fbbf24",
  },
  ringOverdue: {
    borderColor: "#ef4444",
    backgroundColor: "rgba(239, 68, 68, 0.05)",
    shadowColor: "#ef4444",
  },
  statusTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 10,
    textAlign: "center",
  },
  dayCounter: {
    color: "#ffffff",
    fontSize: 40,
    fontWeight: "900",
    marginBottom: 10,
  },
  subText: {
    color: "#94a3b8",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  todayText: {
    color: "#fbbf24",
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center",
    backgroundColor: "rgba(251, 191, 36, 0.15)",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: "hidden",
  },
  overdueText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: "hidden",
  },
  actionContainer: { paddingHorizontal: 25, paddingBottom: 40 },
  mainButton: {
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
  },
  buttonInsert: { backgroundColor: "#ec4899", shadowColor: "#ec4899" },
  buttonRemove: {
    backgroundColor: "#1a1d24",
    borderWidth: 2,
    borderColor: "#a855f7",
    shadowColor: "transparent",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },
});
