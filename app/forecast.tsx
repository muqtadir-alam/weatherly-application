import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { LineChart } from "react-native-chart-kit";

type ForecastItem = {
  dt_txt: string;
  main: { temp: number };
  weather: { main: string; description: string; icon: string }[];
};

const getWeatherColor = (weather: string) => {
  switch (weather.toLowerCase()) {
    case "clear":
      return "#fbbf24";
    case "clouds":
      return "#9ca3af";
    case "rain":
      return "#3b82f6";
    case "snow":
      return "#e5e7eb";
    case "thunderstorm":
      return "#374151";
    default:
      return "#60a5fa";
  }
};

export default function ForecastScreen() {
  const forecastData: ForecastItem[] = [
    { dt_txt: "2025-10-01 12:00:00", main: { temp: 28 }, weather: [{ main: "Clear", description: "Sunny", icon: "01d" }] },
    { dt_txt: "2025-10-02 12:00:00", main: { temp: 25 }, weather: [{ main: "Clouds", description: "Partly cloudy", icon: "02d" }] },
    { dt_txt: "2025-10-03 12:00:00", main: { temp: 22 }, weather: [{ main: "Rain", description: "Light rain", icon: "10d" }] },
    { dt_txt: "2025-10-04 12:00:00", main: { temp: 18 }, weather: [{ main: "Snow", description: "Snow flurries", icon: "13d" }] },
    { dt_txt: "2025-10-05 12:00:00", main: { temp: 30 }, weather: [{ main: "Thunderstorm", description: "Thunder", icon: "11d" }] },
  ];

  const labels = forecastData.map(item =>
    new Date(item.dt_txt).toLocaleDateString("en-US", { weekday: "short" })
  );

  const router = useRouter();
  const temps = forecastData.map(item => item.main.temp);

  return (
        <ImageBackground
         source={require("../assets/images/sky-with-cloud.jpg")}
          style={styles.background}
          resizeMode="cover"
        >
    {/* <SafeAreaView style={styles.safeArea}> */}
      <View style={styles.container}>
        {/* Header */}
         <View style={{ flexDirection: "row", alignItems: "center", padding: 16 }}>
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="rgba(242, 244, 249, 1)"  />
      </TouchableOpacity>
      <Text style={styles.title}>
        5-Day Forecast
      </Text>
    </View>

        {/* Temperature Graph */}
        <LineChart
          data={{
            labels: labels,
            datasets: [{ data: temps }],
          }}
          width={Dimensions.get("window").width - 32}
          height={250}
          yAxisSuffix="°C"
          chartConfig={{
            backgroundColor: "#f9fafb",
            backgroundGradientFrom: "#2563eb",
            backgroundGradientTo: "#60a5fa",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: { borderRadius: 16 },
            propsForDots: { r: "6", strokeWidth: "2", stroke: "#fff" },
          }}
          style={{ marginVertical: 16, borderRadius: 16 }}
        />

        {/* Forecast List */}
        <FlatList
          data={forecastData}
          keyExtractor={(item) => item.dt_txt}
          contentContainerStyle={{ paddingVertical: 8 }}
          renderItem={({ item }) => {
            const weather = item.weather[0].main;
            const bgColor = getWeatherColor(weather);

            return (
              <View style={[styles.card, { backgroundColor: bgColor }]}>
                <MaterialIcons
                  name={
                    weather.toLowerCase() === "rain"
                      ? "umbrella"
                      : weather.toLowerCase() === "clouds"
                      ? "cloud"
                      : weather.toLowerCase() === "snow"
                      ? "ac-unit"
                      : "wb-sunny"
                  }
                  size={36}
                  color="#fff"
                />
                <View style={styles.cardText}>
                  <Text style={styles.date}>
                    {new Date(item.dt_txt).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  <Text style={styles.description}>
                    {item.weather[0].description}
                  </Text>
                </View>
                <Text style={styles.temp}>{Math.round(item.main.temp)}°C</Text>
              </View>
            );
          }}
        />
      </View>
    {/* </SafeAreaView> */}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "rgba(249, 250, 251, 1)" },
  container: { flex: 1, padding: 10 , marginTop: 40},
  header: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  title: { fontSize: 20, fontWeight: "700", color: "rgba(249, 250, 251, 1)", marginLeft: 8 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardText: { flex: 1, marginLeft: 12 },
  date: { fontSize: 16, fontWeight: "600", color: "#fff" },
  description: { fontSize: 14, color: "#f3f4f6ff" },
  temp: { fontSize: 18, fontWeight: "700", color: "#fff" },
    background: { flex: 1, width: "100%", height: "100%" },
});
