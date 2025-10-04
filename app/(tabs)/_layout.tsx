import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2563eb", // active tab color
        tabBarInactiveTintColor: "#8e8e93", // inactive tab color
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title:"Current Weather",
          headerTitle: ({ color, size }) => (
      <View style={{ flexDirection: "row", alignItems: "center" }}>
     <Image
    source={require("../../assets/images/weather-icon.png")}
    style={{ width: 30, height: 30, tintColor: '#2563eb'  }}
    resizeMode="contain"
  />
        <Text style={{ marginLeft: 8, fontSize: 18, fontWeight: "bold", color: '#2563eb' }}>
          Current Weather
        </Text>
      </View>
    ),
          tabBarIcon: ({ color, size }) => (
               <Image
    source={require("../../assets/images/weather-icon.png")}
    style={{ width: size, height: size, tintColor: color }}
    resizeMode="contain"
  />
          ),
        }}
      />
      <Tabs.Screen
        name="map" 
        options={{
          title: "Map View",
          headerTitle: () => (
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <MaterialIcons name="map" size={24} color="#2563eb" />
        <Text style={{ marginLeft: 8, fontSize: 18, fontWeight: "bold", color: '#2563eb' }}>
          Map view
        </Text>
      </View>
    ),
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="map" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
