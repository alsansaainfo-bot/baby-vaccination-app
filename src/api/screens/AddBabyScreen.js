import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { addBaby } from "../api/api";

export default function AddBabyScreen({ navigation, expoPushToken }) {

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [photo, setPhoto] = useState(null);

  // Pick Image from Gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const saveBaby = async () => {
    if (!name || !dob || !gender) {
      Alert.alert("Missing Info", "Please fill all fields.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("dob", dob);
    formData.append("gender", gender);
    formData.append("parentName", parentName);
    formData.append("expoPushToken", expoPushToken);


    if (photo) {
      formData.append("photo", {
        uri: photo,
        name: "baby.jpg",
        type: "image/jpeg",
      });
    }

    try {
      await addBaby(formData);
      Alert.alert("Success", "Baby added successfully!");
      navigation.goBack();
    } catch (err) {
      console.log("Add error:", err.message);
      Alert.alert("Error", "Unable to save baby.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* GRADIENT HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Add Baby Profile</Text>
      </View>

      {/* INPUTS */}
      <View style={styles.box}>
        <Text style={styles.label}>Baby Name</Text>
        <TextInput
          placeholder="Enter baby name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Date of Birth</Text>
        <TextInput
          placeholder="YYYY-MM-DD"
          style={styles.input}
          value={dob}
          onChangeText={setDob}
        />

        <Text style={styles.label}>Gender</Text>
        <TextInput
          placeholder="Boy / Girl"
          style={styles.input}
          value={gender}
          onChangeText={setGender}
        />

        {/* PHOTO PICKER */}
        <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <Text style={styles.photoText}>Tap to upload baby photo</Text>
          )}
        </TouchableOpacity>

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveBtn} onPress={saveBaby}>
          <Text style={styles.saveBtnText}>Save Baby</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f3ff" },

  header: {
    backgroundColor: "#7c3aed",
    paddingVertical: 30,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  headerText: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
  },

  box: { padding: 20 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5b21b6",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  photoBox: {
    backgroundColor: "#ede9fe",
    height: 180,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  photo: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },

  photoText: {
    color: "#6d28d9",
    fontSize: 16,
  },

  saveBtn: {
    backgroundColor: "#7c3aed",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  saveBtnText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
