import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Logout() {
  return (
    <View style={styles.container}>
      
     
      <View style={styles.iconBox}>
        <FontAwesome name="sign-out" size={40} color="#ef4444" />
      </View>

    
      <Text style={styles.title}>Leaving Already?</Text>
      <Text style={styles.subText}>
        You will be logged out from your account.
        You can login again anytime.
      </Text>

      
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Yes, Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => router.back()}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#fee2e2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subText: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: 30,
    fontSize: 14,
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    width: "100%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  cancelBtn: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    width: "100%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelText: {
    color: "#374151",
    fontWeight: "600",
  },
});
