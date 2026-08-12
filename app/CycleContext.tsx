import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform } from "react-native";

type CycleContextType = {
  userName: string;
  isActive: boolean;
  actionDate: Date;
  ringDays: number;
  breakDays: number;
  inventory: number;
  alarmType: string;
  alarmDays: number;
  alarmTime: Date;
  isDiscreet: boolean;
  isLoading: boolean;
  toggleRing: () => Promise<void>;
  updateInventory: (amount: number) => Promise<void>;
  updateSetting: (key: string, value: any) => Promise<void>;
  refreshData: () => Promise<void>;
};

export const CycleContext = createContext<CycleContextType>(
  {} as CycleContextType,
);

export const CycleProvider = ({ children }: { children: React.ReactNode }) => {
  const [userName, setUserName] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [actionDate, setActionDate] = useState(new Date());
  const [ringDays, setRingDays] = useState(21);
  const [breakDays, setBreakDays] = useState(7);
  const [inventory, setInventory] = useState(3);
  const [alarmType, setAlarmType] = useState("both");
  const [alarmDays, setAlarmDays] = useState(1);
  const [alarmTime, setAlarmTime] = useState(
    new Date(new Date().setHours(20, 0, 0, 0)),
  );
  const [isDiscreet, setIsDiscreet] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const storedName = await AsyncStorage.getItem("@user_name");
      const storedActive = await AsyncStorage.getItem("@is_active");
      const storedDate = await AsyncStorage.getItem("@last_action_date");
      const storedRing = await AsyncStorage.getItem("@ring_days");
      const storedBreak = await AsyncStorage.getItem("@break_days");
      const storedInv = await AsyncStorage.getItem("inventory");
      const storedAlarmType = await AsyncStorage.getItem("@alarm_type");
      const storedAlarmDays = await AsyncStorage.getItem("@notify_days");
      const storedAlarmTime = await AsyncStorage.getItem("@notify_time");
      const storedDiscreet = await AsyncStorage.getItem("isDiscreet");

      if (storedName) setUserName(storedName);
      if (storedActive) setIsActive(storedActive === "true");
      if (storedDate) {
        const d = new Date(storedDate);
        d.setHours(0, 0, 0, 0);
        setActionDate(d);
      }
      if (storedRing) setRingDays(parseInt(storedRing, 10));
      if (storedBreak) setBreakDays(parseInt(storedBreak, 10));
      if (storedInv) setInventory(parseInt(storedInv, 10));
      if (storedAlarmType) setAlarmType(storedAlarmType);
      if (storedAlarmDays) setAlarmDays(parseInt(storedAlarmDays, 10));
      if (storedAlarmTime) setAlarmTime(new Date(storedAlarmTime));
      if (storedDiscreet) setIsDiscreet(storedDiscreet === "true");
    } catch (e) {
      console.log("Errore nel caricamento del Context", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    requestNotificationPermissions();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      scheduleNotification();
    }
  }, [
    isActive,
    actionDate,
    ringDays,
    breakDays,
    alarmType,
    alarmDays,
    alarmTime,
    isDiscreet,
    isLoading,
  ]);

  const requestNotificationPermissions = async () => {
    if (Platform.OS !== "web") {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        console.log("Permessi notifiche non concessi!");
      }

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "Promemoria Ciclo",
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#ec4899", // Aggiornato al nuovo Rosa
        });
      }
    }
  };

const scheduleNotification = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();

    if (alarmType === "none") return;

    const isNextActionRemove = isActive;

    if (alarmType === "onlyInsert" && isNextActionRemove) return;
    if (alarmType === "onlyRemove" && !isNextActionRemove) return;

    const targetDays = isActive ? ringDays : breakDays;
    const targetDate = new Date(actionDate);
    targetDate.setDate(targetDate.getDate() + targetDays - alarmDays);
    targetDate.setHours(alarmTime.getHours(), alarmTime.getMinutes(), 0, 0);

    const secondsLeft = Math.floor((targetDate.getTime() - Date.now()) / 1000);

    if (secondsLeft > 0) {
      // Leggiamo la lingua dal database per tradurre la notifica
      const savedLang = await AsyncStorage.getItem("@language");
      const isEnglish = savedLang === "English";
      
      const daysText = alarmDays === 1 
        ? (isEnglish ? "1 day" : "1 giorno") 
        : (isEnglish ? `${alarmDays} days` : `${alarmDays} giorni`);

      const title = isDiscreet
        ? (isEnglish ? "Reminder" : "Promemoria")
        : isNextActionRemove
          ? (isEnglish ? "Ring Removal" : "Rimozione Anello")
          : (isEnglish ? "Ring Insertion" : "Inserimento Anello");

      let body = "";
      if (isDiscreet) {
        body = alarmDays > 0
          ? (isEnglish ? `Your scheduled action is in ${daysText}.` : `La tua azione programmata sarà tra ${daysText}.`)
          : (isEnglish ? "It's time for your scheduled action." : "È il momento della tua azione programmata.");
      } else {
        if (isNextActionRemove) {
          body = alarmDays > 0
            ? (isEnglish ? `Remember to remove your ring in ${daysText}.` : `Ricorda: dovrai rimuovere l'anello tra ${daysText}.`)
            : (isEnglish ? "It's time to remove your ring." : "È ora di rimuovere l'anello.");
        } else {
          body = alarmDays > 0
            ? (isEnglish ? `Remember to insert your new ring in ${daysText}.` : `Ricorda: dovrai inserire il nuovo anello tra ${daysText}.`)
            : (isEnglish ? "It's time to insert your new ring." : "È ora di inserire il nuovo anello.");
        }
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: true,
        },
        trigger: {
          type: 'timeInterval',
          seconds: secondsLeft,
          repeats: false,
          channelId: 'default',
        } as any,
      });
    }
  };

  const toggleRing = async () => {
    const nextState = !isActive;
    let newInv = inventory;

    if (!isActive) {
      newInv = Math.max(0, inventory - 1);
      setInventory(newInv);
      await AsyncStorage.setItem("inventory", newInv.toString());
    }

    const newActionDate = new Date();
    newActionDate.setHours(0, 0, 0, 0);

    setIsActive(nextState);
    setActionDate(newActionDate);

    await AsyncStorage.setItem("@is_active", nextState ? "true" : "false");
    await AsyncStorage.setItem(
      "@last_action_date",
      newActionDate.toISOString(),
    );
  };

  const updateInventory = async (amount: number) => {
    const newVal = inventory + amount;
    if (newVal >= 0 && newVal <= 20) {
      setInventory(newVal);
      await AsyncStorage.setItem("inventory", newVal.toString());
    }
  };

  const updateSetting = async (key: string, value: any) => {
    let valueToStore = typeof value === "string" ? value : String(value);

    if (key === "@alarm_type") setAlarmType(value);
    if (key === "@notify_days") setAlarmDays(value);
    if (key === "@notify_time") {
      const newDate = new Date(value);
      setAlarmTime(newDate);
      valueToStore = newDate.toISOString();
    }

    // Correzione del Bug della Modalità Discreta
    if (key === "isDiscreet") {
      const boolValue = value === true || value === "true";
      setIsDiscreet(boolValue);
      valueToStore = String(boolValue);
    }

    await AsyncStorage.setItem(key, valueToStore);
  };

  return (
    <CycleContext.Provider
      value={{
        userName,
        isActive,
        actionDate,
        ringDays,
        breakDays,
        inventory,
        alarmType,
        alarmDays,
        alarmTime,
        isDiscreet,
        isLoading,
        toggleRing,
        updateInventory,
        updateSetting,
        refreshData: loadData,
      }}
    >
      {children}
    </CycleContext.Provider>
  );
};

export const useCycle = () => useContext(CycleContext);
