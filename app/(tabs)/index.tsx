import EmptyCard from "@/components/ui/EmptyCard";
import WeatherCard from "@/components/ui/WeatherCard";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import useWeather from "../../hooks/useWeather";

export default function Index() {
  const [city, setCity] = useState("");
  const { weather, loading, fetchWeather } = useWeather();
  const navigation = useNavigation();

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const forecastDaily = [
    { label: "Today", temp_min: 26, temp_max: 34, description: "Cloudy", icon: "03d" },
    { label: "Tomorrow", temp_min: 26, temp_max: 33, description: "Rain", icon: "10d" },
    { label: "Mon", temp_min: 26, temp_max: 33, description: "Rain", icon: "10d" },
  ];

  return (
    <ImageBackground
  source={require("../../assets/images/backgroundImg.png")}
  style={styles.background}
  resizeMode="cover"
>

      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.row}>
          <TextInput
            placeholder="Enter city"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={() => { fetchWeather(city); Keyboard.dismiss(); }}
            style={styles.input}
            returnKeyType="search"
          />
          <Pressable
            style={styles.btn}
            onPress={() => { fetchWeather(city); Keyboard.dismiss(); }}
          >
            <Text style={styles.btnText}>Go</Text>
          </Pressable>
        </View>

        {weather ? (
          <WeatherCard
            data={weather}
            forecastDaily={forecastDaily}
            primaryLabel="Open forecast"
            secondaryLabel="More details"
            onPressPrimary={() => navigation.navigate("forecast", { city: weather?.name })}
            onPressSecondary={() => navigation.navigate("Details", { city: weather?.name })}
            loading={false}
          />
        ) : (
          
          <EmptyCard
            {...{
              loading,
              message:<Text style={styles.emptText} >Oops! Looks like we don’t have weather info for this place.   </Text>,
              icon: (
                <View style={styles.loaderContainer}>
                  <ActivityIndicator size="large" color="#0000ff" />
                </View>
              )
            }}
          />
        )}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  emptText: {color :'#f7f8fbff', fontSize: 16},
  scrollContainer: { flexGrow: 1, padding: 20, paddingTop: Platform.OS === "android" ? 40 : 60 },
  row: { flexDirection: "row", gap: 10, marginBottom: 16, marginTop: 50 },
  input: { flex: 1, backgroundColor: "#fff", padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#e5e7eb" },
  btn: { backgroundColor: "#2563eb", paddingHorizontal: 16, justifyContent: "center", borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "600" },
  loaderContainer: { marginVertical: 20, alignItems: "center", justifyContent: "center" },
});
