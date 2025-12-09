import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity
} from "react-native";
import vaccines from "../../utils/vaccines";

export default function BabyDetailsScreen({ route, navigation }) {
  const { baby } = route.params;

  const babyPhoto = baby.photo
    ? `http://192.168.1.65:5000/${baby.photo}`
    : "https://cdn-icons-png.flaticon.com/512/2922/2922510.png";

  return (
    <ScrollView style={styles.container}>
      {/* HEADER WITH GRADIENT-LIKE STYLE */}
      <View style={styles.header}>
        <Image source={{ uri: babyPhoto }} style={styles.photo} />
        <Text style={styles.name}>{baby.name}</Text>
        <Text style={styles.info}>DOB: {baby.dob}</Text>
        <Text style={styles.info}>Gender: {baby.gender}</Text>
      </View>

      {/* VACCINATION CARD */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Vaccination Schedule</Text>

        {vaccines.map((v, index) => {
          const key = "v" + index;
          const saved = baby.vaccines?.[key] || {};
          let statusColor = "#d1d5db";

          if (saved.status === "done") statusColor = "#bbf7d0";
          if (saved.status === "due") statusColor = "#fef9c3";
          if (saved.status === "missed") statusColor = "#fecaca";

          return (
            <TouchableOpacity
              key={index}
              style={[styles.vaccineRow, { backgroundColor: statusColor }]}
              onPress={() =>
                navigation.navigate("VaccineStatus", {
                  baby,
                  index,
                  vaccine: v,
                  saved,
                })
              }
            >
              <Text style={styles.vaccineAge}>{v.age}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.vaccineName}>{v.name}</Text>
                {saved.status && (
                  <Text style={styles.vaccineStatus}>
                    Status: {saved.status.toUpperCase()}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f3ff" },

  header: {
    backgroundColor: "#7c3aed",
    paddingVertical: 35,
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 20,
  },

  photo: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "white",
    marginBottom: 10,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },

  info: { color: "#ede9fe", fontSize: 15, marginVertical: 2 },

  card: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#5b21b6",
    marginBottom: 15,
    textAlign: "center",
  },

  vaccineRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  vaccineAge: {
    width: 90,
    fontWeight: "bold",
    fontSize: 14,
    color: "#4c1d95",
  },

  vaccineName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4c1d95",
  },

  vaccineStatus: {
    fontSize: 13,
    color: "#6b7280",
  },
});
