    // src/screens/HomeScreen.js
    import React from 'react';
    import { Text, View } from 'react-native';

    const HomeScreen = () => {
      return (
        <View>
          <Text>Welcome to the Home Screen!</Text>
        </View>
      );
    };
    import React, { useEffect, useState } from "react";
    import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { getBabies } from "../../api/api";
 

export default function HomeScreen({ navigation }) {
  const [babies, setBabies] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBabies = async () => {
    try {
      const res = await getBabies();
      setBabies(res.data);
    } catch (err) {
      console.log("Error loading babies:", err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", loadBabies);
    loadBabies();
    return unsub;
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Baby Profiles</Text>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("AddBaby")}
      >
        <Text style={styles.addBtnText}>+ Add Baby</Text>
      </TouchableOpacity>

      <FlatList
        data={babies}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("BabyDetails", { baby: item })}
          >
            <Image
              source={{
                uri: item.photo
                  ? `http://192.168.1.65:5002/${item.photo}`
                  : "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
              }}
              style={styles.photo}
            />

            <View style={{ marginLeft: 12 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.info}>DOB: {item.dob}</Text>
              <Text style={styles.info}>Gender: {item.gender}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f3ff",
    padding: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#6d28d9",
    textAlign: "center",
    marginBottom: 15,
  },
  addBtn: {
    backgroundColor: "#7c3aed",
    padding: 12,
    borderRadius: 12,
    marginBottom: 18,
  },
  addBtnText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  photo: {
    width: 70,
    height: 70,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#c4b5fd",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4c1d95",
  },
  info: {
    fontSize: 14,
    color: "#6b7280",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});