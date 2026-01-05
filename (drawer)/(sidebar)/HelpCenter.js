import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HelpCenter() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Help & Support</Text>

     
      <View style={styles.faqItem}>
        <Text style={styles.faqQuestion}>How do I track my order?</Text>
        <Text style={styles.faqAnswer}>Go to My Orders and click on the order you want to track.</Text>
      </View>

      <View style={styles.faqItem}>
        <Text style={styles.faqQuestion}>How can I cancel my order?</Text>
        <Text style={styles.faqAnswer}>You can cancel an order from My Orders page if it hasn't been shipped yet.</Text>
      </View>

      
      <TouchableOpacity
        style={styles.contactBtn}
        onPress={() => Linking.openURL("mailto:support@myshop.com")}
      >
        <Ionicons name="mail-outline" size={20} color="#fff" />
        <Text style={styles.contactText}>Email Support</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.contactBtn, { backgroundColor: "#4CAF50" }]}
        onPress={() => Linking.openURL("tel:+911234567890")}
      >
        <Ionicons name="call-outline" size={20} color="#fff" />
        <Text style={styles.contactText}>Call Support</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 15 },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#ff4500" },
  faqItem: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },
  faqQuestion: { fontSize: 15, fontWeight: "500", marginBottom: 5 },
  faqAnswer: { fontSize: 14, color: "#555" },
  contactBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff4500",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  contactText: { color: "#fff", marginLeft: 10, fontWeight: "600", fontSize: 16 },
});
