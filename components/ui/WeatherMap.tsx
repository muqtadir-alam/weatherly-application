/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable import/no-unresolved */
import useWeather from "@/hooks/useWeather";
import { Ionicons } from "@expo/vector-icons"; // or react-native-vector-icons/Ionicons
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { MapPressEvent, Marker } from "react-native-maps";
import EmptyCard from "./EmptyCard";

export default function WeatherMap({ city }: { city?: string }) {
  const { weather, loading, error, fetchWeather } = useWeather();
  const [markerCoord, setMarkerCoord] = useState<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
      if (weather) setMarkerCoord({ lat: weather.coord.lat, lon: weather.coord.lon });
      !weather && fetchWeather();
  }, [weather]);

  const handleMapPress = (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setMarkerCoord({ lat: latitude, lon: longitude });
    fetchWeather(undefined, { lat: latitude, lon: longitude });
  };

  const handleReset = () => {
    fetchWeather();
  };

  if (loading && !weather)
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  if (error)
    return <Text style={{ flex: 1, textAlign: "center", marginTop: 50 }}>{error}</Text>;

  if (!weather || !markerCoord)
    return <EmptyCard
      {...{
        loading,
        message: `Oops! Looks like we don’t have weather map info.`,
        icon: <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      }}
    />;

  const { name, weather: weatherDetails, main } = weather;

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: markerCoord.lat,
          longitude: markerCoord.lon,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        onLongPress={handleMapPress}
        onPress={handleMapPress}
      >
        <Marker
          coordinate={{ latitude: markerCoord.lat, longitude: markerCoord.lon }}
          title={name}
          description={`${weatherDetails?.[0]?.description}, ${main?.temp}°C`}
        />
      </MapView>

      {/* Reset Button */}
      <Pressable style={styles.resetButton} onPress={handleReset} >
        <Ionicons name="refresh" size={24} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    marginVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  resetButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 30,
    zIndex: 10,
  },
});
