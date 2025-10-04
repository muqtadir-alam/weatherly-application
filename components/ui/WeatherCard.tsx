import React from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";

type Now = {
  name: string;
  main: { temp: number; feels_like?: number; humidity?: number };
  weather: { description: string; icon: string }[];
};

type ForecastDay = {
  label: string;
  temp_min: number;
  temp_max: number;
  description: string;
  icon?: string;
};

type Props = {
  data: Now;
  forecastDaily: ForecastDay[];
  onPressPrimary?: () => void;     // new
  onPressSecondary?: () => void;   // new
  primaryLabel?: string;           // new
  secondaryLabel?: string;         // new
  loading?: boolean;               // new
};

export default function WeatherCard({
  data,
  forecastDaily,
  onPressPrimary,
  onPressSecondary,
  primaryLabel = "5-day forecast",
  secondaryLabel = "More details",
  loading = false,
}: Props) {
  const nowIcon = data?.weather?.[0]?.icon;
  const nowIconUrl = nowIcon ? `https://openweathermap.org/img/wn/${nowIcon}@2x.png` : undefined;

  return (
    <View>
      <View style={s.card}>
        {/* Current */}
        <View style={s.row}>
          {nowIconUrl ? <Image source={{ uri: nowIconUrl }} style={s.iconNow} /> : null}
          <View style={s.info}>
            <Text style={s.city}>{data?.name ?? "-"}</Text>
            <Text style={s.temp}>{Number.isFinite(data?.main?.temp) ? `${Math.round(data.main.temp)}°C` : "-"}</Text>
            <Text style={s.desc}>{data?.weather?.[0]?.description ?? "-"}</Text>
          </View>
        </View>

        {/* Meta */}
        <View style={s.meta}>
          <Text style={s.metaText}>
            Feels: {Number.isFinite(data?.main?.feels_like) ? `${Math.round(data!.main!.feels_like!)}°C` : "-"}
          </Text>
          <Text style={s.metaText}>Humidity: {Number.isFinite(data?.main?.humidity) ? `${data!.main!.humidity!}%` : "-"}</Text>
        </View>
      </View>

      <View style={s.forCasetCard}>
        {Array.isArray(forecastDaily) && forecastDaily.length > 0 ? (
          <View style={s.forecastWrap}>
            <Text style={s.sectionTitle}>5-day forecast</Text>
            <FlatList
              data={forecastDaily.slice(0, 5)}
              keyExtractor={(it) => it.label}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={s.divider} />}
              renderItem={({ item }) => {
                const iconUrl = item.icon ? `https://openweathermap.org/img/wn/${item.icon}.png` : undefined;
                return (
                  <View style={s.forecastRow}>
                    <Text style={s.day}>{item.label}</Text>
                    <View style={s.rangeWrap}>
                      <Text style={s.max}>{Math.round(item.temp_max)}°</Text>
                      <Text style={s.min}>{Math.round(item.temp_min)}°</Text>
                    </View>
                    <Text style={s.cond} numberOfLines={1}>
                      {item.description}
                    </Text>
                    {iconUrl ? <Image source={{ uri: iconUrl }} style={s.iconSmall} /> : null}
                  </View>
                );
              }}
            />
          </View>
        ) : null}

        {/* Actions */}
        <View style={s.actions}>
          <Pressable
            onPress={onPressPrimary}
            disabled={loading}
            style={({ pressed }) => [
              s.primaryBtn,
              loading && s.btnDisabled,
              pressed && !loading && s.btnPressed,
            ]}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.primaryText}>{primaryLabel}</Text>}
          </Pressable>

          {onPressSecondary ? (
            <Pressable onPress={onPressSecondary} hitSlop={8} style={s.secondaryBtn}>
              <Text style={s.secondaryText}>{secondaryLabel}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: "#0b1220", padding: 16, borderRadius: 16 },
  forCasetCard: { backgroundColor: "#0b1220", padding: 16, borderRadius: 16, marginTop: 60 },

  row: { flexDirection: "row", alignItems: "center" },
  iconNow: { width: 72, height: 72, marginRight: 12 },
  info: { flexShrink: 1 },
  city: { color: "#e5e7eb", fontSize: 18, fontWeight: "700" },
  temp: { color: "#f9fafb", fontSize: 32, fontWeight: "800", marginTop: 4 },
  desc: { marginTop: 6, color: "#93a3b8", textTransform: "capitalize" },

  meta: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  metaText: { color: "#93a3b8" },

  forecastWrap: { marginTop: 16, backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 12, padding: 12 },
  sectionTitle: { color: "#e5e7eb", fontWeight: "700", marginBottom: 8 },
  divider: { height: 8 },
  forecastRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  day: { color: "#e5e7eb", width: 90, fontWeight: "600" },
  rangeWrap: { flexDirection: "row", width: 80, justifyContent: "space-between", marginRight: 8 },
  max: { color: "#f97316", fontWeight: "700" },
  min: { color: "#60a5fa" },
  cond: { color: "#c7d2fe", flex: 1, textTransform: "capitalize", marginRight: 8 },
  iconSmall: { width: 28, height: 28 },

  actions: { marginTop: 16 },
  primaryBtn: {
    marginTop:10,
    backgroundColor: "#2563eb",
    borderRadius: 12,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPressed: { opacity: 0.9 },
  btnDisabled: { opacity: 0.6 },
  primaryText: { color: "#fff", fontWeight: "700" },

  secondaryBtn: { alignSelf: "flex-end", paddingVertical: 20, paddingBottom:0 },
  secondaryText: { color: "#9db2ff", fontWeight: "600"},
});
