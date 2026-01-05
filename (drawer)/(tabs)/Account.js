

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Profile() {
  const [section, setSection] = useState("profile");

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <FontAwesome name="user-circle" size={110} color="#555" />
        <Text style={styles.name}>riya</Text>
        <Text style={styles.email}>riya@gmail.com</Text>
      </View>

      {/* Buttons */}
      <View style={styles.card}>
        <Btn title="Edit Profile" onPress={() => setSection("edit")} />
        <Btn title="Change Password" onPress={() => setSection("password")} />
        <Btn title="Add Contact" onPress={() => setSection("contact")} />
      </View>

      {/* Edit Profile */}
      {section === "edit" && (
        <View style={styles.form}>
          <Text style={styles.title}>Edit Profile</Text>
          <TextInput placeholder="Name" style={styles.input} />
          <TextInput placeholder="Email" style={styles.input} />
          <TextInput placeholder="Phone" style={styles.input} />
          <SaveBtn />
        </View>
      )}

      {/* Change Password */}
      {section === "password" && (
        <View style={styles.form}>
          <Text style={styles.title}>Change Password</Text>
          <TextInput placeholder="Old Password" secureTextEntry style={styles.input} />
          <TextInput placeholder="New Password" secureTextEntry style={styles.input} />
          <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input} />
          <SaveBtn />
        </View>
      )}

      {/* Add Contact */}
      {section === "contact" && (
        <View style={styles.form}>
          <Text style={styles.title}>Add Contact</Text>
          <TextInput placeholder="Contact Name" style={styles.input} />
          <TextInput placeholder="Phone Number" style={styles.input} />
          <TextInput placeholder="Email" style={styles.input} />
          <SaveBtn />
        </View>
      )}

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Btn({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={styles.itemText}>{title}</Text>
    </TouchableOpacity>
  );
}

function SaveBtn() {
  return (
    <TouchableOpacity style={styles.saveBtn}>
      <Text style={styles.saveText}>Save</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },

  header: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 30,
    marginBottom: 10,
  },

  name: { fontSize: 20, fontWeight: "bold", marginTop: 8 },
  email: { color: "gray", marginTop: 4 },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 10,
  },

  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  itemText: { fontSize: 16 },

  form: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 10,
  },

  title: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  saveBtn: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  saveText: { color: "#fff", fontSize: 16 },

  logoutBtn: {
    backgroundColor: "#ff4d4d",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  logoutText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
