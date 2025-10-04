import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Modal</Text>
        <Text style={styles.text}>Example modal screen</Text>
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Close</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", alignItems: "center", justifyContent: "center" },
  box: { width: "90%", backgroundColor: "#fff", padding: 20, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  text: { marginBottom: 16, color: "#6b7280" },
  btn: { backgroundColor: "#2563eb", padding: 12, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "600" }
});
