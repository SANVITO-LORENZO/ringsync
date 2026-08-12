import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function StartPage() {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem("hasCompletedOnboarding");
        setIsFirstLaunch(value === null);
      } catch (error) {
        setIsFirstLaunch(true);
      }
    };
    checkOnboarding();
  }, []);

  if (isFirstLaunch === null) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#0f1115",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#ec4899" />
      </View>
    );
  }

  if (isFirstLaunch) {
    return <Redirect href="/onboarding" />;
  } else {
    return <Redirect href="/(tabs)/home" />;
  }
}
