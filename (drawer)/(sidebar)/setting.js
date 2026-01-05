
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons, MaterialIcons } from '@expo/vector-icons'; // icons ke liye

export default function setting({ navigation }) {
  return (
     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Settings</Text>

      
      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("./Profile")}  // yahan navigate karenge
      >
        <Ionicons name="person-outline" size={24} color="black" />
        <Text style={styles.optionText}>Profile</Text>
        <Ionicons name="chevron-forward" size={20} color="gray" />
      </TouchableOpacity>

      
      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/Notifications")}
      >
        <Ionicons name="notifications-outline" size={24} color="black" />
        <Text style={styles.optionText}>Notifications</Text>
        <Ionicons name="chevron-forward" size={20} color="gray" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/Language")}
      >
        <MaterialIcons name="language" size={24} color="black" />
        <Text style={styles.optionText}>Language</Text>
        <Ionicons name="chevron-forward" size={20} color="gray" />
      </TouchableOpacity>
 
      <TouchableOpacity
        style={styles.option}
        onPress={() => alert("Logged out")}
      >
        <Ionicons name="log-out-outline" size={24} color="red" />
        <Text style={[styles.optionText, { color: "red" }]}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}


// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    margin: 20,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
});
