import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCycle } from "../CycleContext";
import { useLanguage } from "../LanguageContext";

export default function SettingsScreen() {
  const { t, language, changeLanguage } = useLanguage();
  const {
    inventory,
    updateInventory,
    alarmType,
    alarmDays,
    alarmTime,
    isDiscreet,
    updateSetting,
    refreshData,
  } = useCycle();

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const availableLanguages = ["Italiano", "English"];

  const handleTimeChange = async (event: any, selectedDate?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (event.type === "set" && selectedDate) {
      setShowTimePicker(false);
      await updateSetting("@notify_time", selectedDate.toISOString());
    } else {
      setShowTimePicker(false);
    }
  };

  const selectLanguage = (lang: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    changeLanguage(lang);
    setShowLanguageModal(false);
  };

  const factoryReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(t("formatAlertTitle"), t("formatAlertMsg"), [
      { text: t("cancel"), style: "cancel" },
      {
        text: t("yesFormat"),
        style: "destructive",
        onPress: async () => {
          await Notifications.cancelAllScheduledNotificationsAsync();
          await AsyncStorage.clear();
          await refreshData();
          router.replace("/onboarding");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t("settings")}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="alarm" size={24} color="#ec4899" />
            </View>
            <Text style={styles.cardTitle}>{t("alarms")}</Text>
          </View>
          <Text style={styles.cardDesc}>{t("alarmsDesc")}</Text>

          <View style={styles.gridControl}>
            {["none", "insert", "remove", "both"].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.gridBtn,
                  alarmType === type && styles.gridActive,
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  updateSetting("@alarm_type", type);
                }}
              >
                <Text
                  style={[
                    styles.gridText,
                    alarmType === type && styles.gridTextActive,
                  ]}
                >
                  {type === "none"
                    ? t("off")
                    : type === "insert"
                      ? t("onlyInsert")
                      : type === "remove"
                        ? t("onlyRemove")
                        : t("both")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {alarmType !== "none" && (
            <View style={styles.alarmDetails}>
              <View style={styles.counterRowSpacing}>
                <Text style={styles.cardDesc}>{t("daysBefore")}</Text>
                <View style={styles.counterRow}>
                  <TouchableOpacity
                    style={styles.circleBtnSmall}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      if (alarmDays > 0)
                        updateSetting("@notify_days", alarmDays - 1);
                    }}
                  >
                    <Text style={styles.btnTextSmall}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.numberTextSmall}>{alarmDays}</Text>
                  <TouchableOpacity
                    style={styles.circleBtnSmall}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      if (alarmDays < 5)
                        updateSetting("@notify_days", alarmDays + 1);
                    }}
                  >
                    <Text style={styles.btnTextSmall}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={[styles.cardDesc, { marginTop: 15 }]}>
                {t("whatTime")}
              </Text>
              <TouchableOpacity
                style={styles.pickerButtonFull}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={styles.pickerButtonText}>
                  🕒{" "}
                  {alarmTime.toLocaleTimeString(
                    language === "Italiano" ? "it-IT" : "en-US",
                    { hour: "2-digit", minute: "2-digit" },
                  )}
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {showTimePicker && (
            <DateTimePicker
              value={alarmTime}
              mode="time"
              is24Hour={true}
              display="spinner"
              onChange={handleTimeChange}
            />
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="cube" size={24} color="#ec4899" />
            </View>
            <Text style={styles.cardTitle}>{t("inventory")}</Text>
          </View>
          <View style={styles.counterRowSpacing}>
            <Text style={styles.cardDesc}>{t("inventoryDesc")}</Text>
            <View style={styles.counterRow}>
              <TouchableOpacity
                style={styles.circleBtnSmall}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  updateInventory(-1);
                }}
              >
                <Text style={styles.btnTextSmall}>-</Text>
              </TouchableOpacity>
              <Text style={styles.numberTextSmall}>{inventory}</Text>
              <TouchableOpacity
                style={styles.circleBtnSmall}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  updateInventory(1);
                }}
              >
                <Text style={styles.btnTextSmall}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="settings-outline" size={24} color="#ec4899" />
            </View>
            <Text style={styles.cardTitle}>{t("preferences")}</Text>
          </View>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => setShowLanguageModal(true)}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name="language"
                size={20}
                color="#94a3b8"
                style={{ marginRight: 10 }}
              />
              <Text style={styles.linkText}>{t("language")}</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.versionText}>{language}</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color="#475569"
                style={{ marginLeft: 5 }}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          <View style={styles.rowLayout}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 4,
                }}
              >
                <Ionicons
                  name="eye-off"
                  size={20}
                  color="#94a3b8"
                  style={{ marginRight: 10 }}
                />
                <Text style={styles.linkText}>{t("discreet")}</Text>
              </View>
              <Text style={[styles.cardDesc, { marginLeft: 30 }]}>
                {t("discreetDesc")}
              </Text>
            </View>
            <Switch
              value={isDiscreet}
              onValueChange={(val) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                updateSetting("isDiscreet", val); // Ora passiamo il Booleano pulito!
              }}
              trackColor={{ false: "#2d3340", true: "#ec4899" }}
              thumbColor={"#ffffff"}
            />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="information-circle" size={24} color="#ec4899" />
            </View>
            <Text style={styles.cardTitle}>{t("infoPrivacy")}</Text>
          </View>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => router.push("/privacy")}
          >
            <Text style={styles.linkText}>{t("privacyPolicy")}</Text>
            <Ionicons name="chevron-forward" size={18} color="#475569" />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => router.push("/terms")}
          >
            <Text style={styles.linkText}>{t("terms")}</Text>
            <Ionicons name="chevron-forward" size={18} color="#475569" />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>{t("dangerZone")}</Text>
        <TouchableOpacity style={styles.resetButton} onPress={factoryReset}>
          <Ionicons name="trash-outline" size={22} color="#ef4444" />
          <Text style={styles.resetText}>{t("formatApp")}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={showLanguageModal}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t("chooseLang")}</Text>
            {availableLanguages.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={styles.languageOption}
                onPress={() => selectLanguage(lang)}
              >
                <Text
                  style={[
                    styles.languageText,
                    language === lang && styles.languageTextSelected,
                  ]}
                >
                  {lang}
                </Text>
                {language === lang && (
                  <Ionicons name="checkmark-circle" size={24} color="#ec4899" />
                )}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setShowLanguageModal(false)}
            >
              <Text style={styles.modalCloseText}>{t("cancel")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1115" },
  scrollContent: { paddingHorizontal: 20, paddingTop: 40, paddingBottom: 100 },
  header: { marginBottom: 25 },
  headerTitle: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#1a1d24",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2d3340",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  iconBox: {
    backgroundColor: "rgba(236, 72, 153, 0.15)",
    padding: 8,
    borderRadius: 12,
    marginRight: 12,
  },
  cardTitle: { color: "#ffffff", fontSize: 20, fontWeight: "800" },
  cardDesc: {
    color: "#94a3b8",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
    flex: 1,
    paddingRight: 10,
  },
  gridControl: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 15,
  },
  gridBtn: {
    width: "48%",
    backgroundColor: "#0f1115",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2d3340",
  },
  gridActive: {
    backgroundColor: "rgba(236, 72, 153, 0.15)",
    borderColor: "#ec4899",
  },
  gridText: { color: "#475569", fontSize: 13, fontWeight: "700" },
  gridTextActive: { color: "#ec4899", fontWeight: "800" },
  alarmDetails: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#2d3340",
  },
  counterRowSpacing: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#0f1115",
    padding: 5,
    borderRadius: 25,
  },
  circleBtnSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2d3340",
    justifyContent: "center",
    alignItems: "center",
  },
  btnTextSmall: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: -2,
  },
  numberTextSmall: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "900",
    width: 25,
    textAlign: "center",
  },
  pickerButtonFull: {
    backgroundColor: "#2d3340",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    width: "100%",
    marginTop: 8,
  },
  pickerButtonText: { color: "#ffffff", fontSize: 16, fontWeight: "800" },
  rowLayout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  linkText: { color: "#e2e8f0", fontSize: 16, fontWeight: "600" },
  versionText: { color: "#94a3b8", fontSize: 15, fontWeight: "500" },
  divider: { height: 1, backgroundColor: "#2d3340", marginVertical: 4 },
  sectionLabel: {
    color: "#ef4444",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 10,
    marginBottom: 10,
    paddingLeft: 10,
    letterSpacing: 1.5,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  resetText: {
    color: "#ef4444",
    fontSize: 18,
    fontWeight: "800",
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#1a1d24",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 25,
    paddingBottom: 40,
  },
  modalTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center",
  },
  languageOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#2d3340",
  },
  languageText: { color: "#94a3b8", fontSize: 18, fontWeight: "600" },
  languageTextSelected: { color: "#ec4899", fontWeight: "800" },
  modalCloseBtn: {
    marginTop: 25,
    backgroundColor: "#2d3340",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
  },
  modalCloseText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});
