import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useCycle } from "../CycleContext";
import { useLanguage } from "../LanguageContext";

LocaleConfig.locales["it"] = {
  monthNames: [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ],
  monthNamesShort: [
    "Gen",
    "Feb",
    "Mar",
    "Apr",
    "Mag",
    "Giu",
    "Lug",
    "Ago",
    "Set",
    "Ott",
    "Nov",
    "Dic",
  ],
  dayNames: [
    "Domenica",
    "Lunedì",
    "Martedì",
    "Mercoledì",
    "Giovedì",
    "Venerdì",
    "Sabato",
  ],
  dayNamesShort: ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"],
  today: "Oggi",
};
LocaleConfig.locales["en"] = {
  monthNames: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  monthNamesShort: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  dayNames: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  dayNamesShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  today: "Today",
};

export default function CalendarScreen() {
  const { t, language } = useLanguage();
  const { isActive, actionDate, ringDays, breakDays, isLoading } = useCycle();
  LocaleConfig.defaultLocale = language === "English" ? "en" : "it";

  const [markedDates, setMarkedDates] = useState({});

  const getTodayString = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (!isLoading)
      generateExactCycle(actionDate.getTime(), isActive, ringDays, breakDays);
  }, [isActive, actionDate, ringDays, breakDays, isLoading, language]);

  const generateExactCycle = (
    baseTime: number,
    active: boolean,
    rDays: number,
    bDays: number,
  ) => {
    const marks: any = {};
    const dayMs = 24 * 60 * 60 * 1000;
    const totalCycle = rDays + bDays;
    const todayStr = getTodayString();

    for (let i = -totalCycle; i < 365 * 2; i++) {
      const currentDate = new Date(baseTime + i * dayMs);
      const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;

      let cycleDayIndex = (i + 100 * totalCycle) % totalCycle;
      let isRingDay = active ? cycleDayIndex < rDays : cycleDayIndex >= bDays;
      let isActionDay = cycleDayIndex === 0;
      let isToday = dateString === todayStr;

      let containerStyle: any = {
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
      };
      let textStyle: any = {};

      if (isRingDay) {
        containerStyle.backgroundColor = isActionDay
          ? "#ec4899"
          : "rgba(236, 72, 153, 0.2)";
        containerStyle.borderWidth = isToday ? 3 : isActionDay ? 2 : 0;
        containerStyle.borderColor = isToday
          ? "#fbbf24"
          : isActionDay
            ? "#ffffff"
            : "transparent";
        textStyle.color = isActionDay ? "#ffffff" : "#f472b6";
        textStyle.fontWeight = isActionDay ? "900" : "bold";
      } else {
        containerStyle.backgroundColor = isActionDay
          ? "#a855f7"
          : "rgba(168, 85, 247, 0.2)";
        containerStyle.borderWidth = isToday ? 3 : isActionDay ? 2 : 0;
        containerStyle.borderColor = isToday
          ? "#fbbf24"
          : isActionDay
            ? "#ffffff"
            : "transparent";
        textStyle.color = isActionDay ? "#ffffff" : "#c084fc";
        textStyle.fontWeight = isActionDay ? "900" : "bold";
      }

      marks[dateString] = {
        customStyles: { container: containerStyle, text: textStyle },
      };
    }
    setMarkedDates(marks);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t("calTitle")}</Text>
          <Text style={styles.headerSub}>{t("calSub")}</Text>
        </View>
        <View style={styles.legendContainer}>
          <View style={styles.legendColumn}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendCircle,
                  {
                    backgroundColor: "#ec4899",
                    borderWidth: 2,
                    borderColor: "#fff",
                  },
                ]}
              />
              <Text style={styles.legendText}>{t("calInsert")}</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendCircle,
                  { backgroundColor: "rgba(236, 72, 153, 0.3)" },
                ]}
              />
              <Text style={styles.legendText}>{t("calCover")}</Text>
            </View>
          </View>
          <View style={styles.legendColumn}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendCircle,
                  {
                    backgroundColor: "#a855f7",
                    borderWidth: 2,
                    borderColor: "#fff",
                  },
                ]}
              />
              <Text style={styles.legendText}>{t("calRemove")}</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendCircle,
                  {
                    backgroundColor: "transparent",
                    borderWidth: 2,
                    borderColor: "#fbbf24",
                  },
                ]}
              />
              <Text style={styles.legendText}>
                {language === "English" ? "Today" : "Oggi"}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.calendarWrapper}>
          <Calendar
            key={language}
            current={getTodayString()}
            style={styles.calendarElement}
            theme={{
              backgroundColor: "#1a1d24",
              calendarBackground: "#1a1d24",
              textSectionTitleColor: "#94a3b8",
              todayTextColor: "#fbbf24",
              dayTextColor: "#ffffff",
              textDisabledColor: "#2d3340",
              monthTextColor: "#ffffff",
              arrowColor: "#ec4899",
              textDayFontWeight: "500",
              textMonthFontWeight: "bold",
              textDayHeaderFontWeight: "600",
              textDayFontSize: 16,
              textMonthFontSize: 24,
              textDayHeaderFontSize: 14,
            }}
            markedDates={markedDates}
            markingType={"custom"}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1115" },
  header: { paddingHorizontal: 25, paddingTop: 40, paddingBottom: 10 },
  headerTitle: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  headerSub: { color: "#94a3b8", fontSize: 16, marginTop: 5 },
  legendContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 18,
    justifyContent: "space-between",
    backgroundColor: "#1a1d24",
    marginHorizontal: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2d3340",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  legendColumn: { gap: 10 },
  legendItem: { flexDirection: "row", alignItems: "center" },
  legendCircle: { width: 16, height: 16, borderRadius: 8, marginRight: 8 },
  legendText: { color: "#ffffff", fontSize: 13, fontWeight: "700" },
  calendarWrapper: { paddingHorizontal: 15, paddingBottom: 40 },
  calendarElement: {
    borderRadius: 24,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
});
