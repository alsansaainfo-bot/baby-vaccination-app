import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Alert
} from "react-native";
import { updateVaccine } from "../api/api";

export default function VaccineStatusScreen({ route, navigation }) {
  const { baby, index, vaccine, saved } = route.params;
  const key = "v" + index;

  const [status, setStatus] = useState(saved.status || "");
  const [date, setDate] = useState(saved.date || "");
  const [doctor, setDoctor] = useState(saved.doctor || "");
  const [due, setDue] = useState(saved.due || "");
  const [reason, setReason] = useState(saved.reason || "");

  const save = async () => {
    if (!status) {
      Alert.alert("Select Status", "Please choose a vaccine status.");
      return;
    }

    const data = { status };

    if (status === "done") {
      if (!date) return Alert.alert("Missing", "Please enter vaccination date.");
      data.date = date;
      data.doctor = doctor;
    }
    if (status === "due") {
      if (!due) return Alert.alert("Missing", "Please enter due date.");
      data.due = due;
    }
    if (status === "missed") {
      if (!reason) return Alert.alert("Missing", "Please enter reason.");
      data.reason = reason;
    }

    try {
      await updateVaccine(baby._id, key, data);
      Alert.alert("Updated", "Vaccine status updated!");
      navigation.goBack();
    } catch (err) {
      console.log("Update error:", err.message);
      Alert.alert("Error", "Unable to update status.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>{vaccine.name}</Text>
      <Text style={styles.subHeader}>Age: {vaccine.age}</Text>

      {/* STATUS SELECTOR */}
      <View style={styles.cardGroup}>
        <TouchableOpacity
          style={[
            styles.statusCard,
            status === "done" && styles.selectedDone,
          ]}
          onPress={() => setStatus("done")}
        >
          <Text style={styles.statusTitle}>✔ Done</Text>
          <Text style={styles.statusDesc}>Vaccine already given</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusCard,
            status === "due" && styles.selectedDue,
          ]}
          onPress={() => setStatus("due")}
        >
          <Text style={styles.statusTitle}>📅 Due</Text>
          <Text style={styles.statusDesc}>Scheduled for later</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusCard,
            status === "missed" && styles.selectedMissed,
          ]}
          onPress={() => setStatus("missed")}
        >
          <Text style={styles.statusTitle}>⚠ Missed</Text>
          <Text style={styles.statusDesc}>Vaccine not given</Text>
        </TouchableOpacity>
      </View>

      {/* DYNAMIC INPUT FIELDS BASED ON STATUS */}
      <View style={styles.formBox}>
        {status === "done" && (
          <>
            <Text style={styles.label}>Vaccination Date</Text>
            <TextInput
              placeholder="YYYY-MM-DD"
              value={date}
              onChangeText={setDate}
              style={styles.input}
            />

            <Text style={styles.label}>Doctor Name</Text>
            <TextInput
              placeholder="Enter doctor name"
              value={doctor}
              onChangeText={setDoctor}
              style={styles.input}
            />
          </>
        )}

        {status === "due" && (
          <>
            <Text style={styles.label}>Due Date</Text>
            <TextInput
              placeholder="YYYY-MM-DD"
              value={due}
              onChangeText={setDue}
              style={styles.input}
            />
          </>
        )}

        {status === "missed" && (
          <>
            <Text style={styles.label}>Reason for Missing</Text>
            <TextInput
              placeholder="Explain why vaccine was missed"
              value={reason}
              onChangeText={setReason}
              style={styles.input}
            />
          </>
        )}
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Save Status</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f3ff" },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4c1d95",
    textAlign: "center",
    marginTop: 25,
  },
  subHeader: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 20,
  },

  cardGroup: { padding: 20 },

  statusCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  selectedDone: { backgroundColor: "#bbf7d0" },
  selectedDue: { backgroundColor: "#fef9c3" },
  selectedMissed: { backgroundColor: "#fecaca" },

  statusTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#4c1d95",
  },
  statusDesc: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 5,
  },

  formBox: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5b21b6",
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#f3e8ff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  saveBtn: {
    backgroundColor: "#7c3aed",
    padding: 15,
    borderRadius: 12,
    margin: 20,
  },

  saveBtnText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },
});
