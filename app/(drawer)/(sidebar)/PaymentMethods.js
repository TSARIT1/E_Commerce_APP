import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function PaymentMethods() {
  const [selected, setSelected] = useState("card1"); 

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Payment Methods</Text>

      
      <Text style={styles.sectionTitle}>Saved Cards</Text>
      <TouchableOpacity 
        style={[styles.paymentItem, selected === "card1" && styles.selected]} 
        onPress={() => setSelected("card1")}
      >
        <FontAwesome name="credit-card" size={24} color="#ff4500" />
        <Text style={styles.paymentText}>Visa **** 1234</Text>
        {selected === "card1" && <FontAwesome name="check-circle" size={20} color="green" />}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.paymentItem, selected === "card2" && styles.selected]} 
        onPress={() => setSelected("card2")}
      >
        <FontAwesome name="credit-card" size={24} color="#ff4500" />
        <Text style={styles.paymentText}>MasterCard **** 5678</Text>
        {selected === "card2" && <FontAwesome name="check-circle" size={20} color="green" />}
      </TouchableOpacity>

   
      <Text style={styles.sectionTitle}>Wallets</Text>
      <TouchableOpacity 
        style={[styles.paymentItem, selected === "wallet1" && styles.selected]} 
        onPress={() => setSelected("wallet1")}
      >
        <FontAwesome name="money" size={24} color="#ff4500" />
        <Text style={styles.paymentText}>Paytm Wallet</Text>
        {selected === "wallet1" && <FontAwesome name="check-circle" size={20} color="green" />}
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.paymentItem, selected === "wallet2" && styles.selected]} 
        onPress={() => setSelected("wallet2")}
      >
        <FontAwesome name="money" size={24} color="#ff4500" />
        <Text style={styles.paymentText}>PhonePe Wallet</Text>
        {selected === "wallet2" && <FontAwesome name="check-circle" size={20} color="green" />}
      </TouchableOpacity>

      
      <TouchableOpacity style={styles.addBtn} onPress={() => alert("Add new payment method")}>
        <FontAwesome name="plus-circle" size={24} color="#fff" />
        <Text style={styles.addText}>Add New Payment Method</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 15 },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#ff4500" },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginVertical: 10 },
  paymentItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
  },
  paymentText: { flex: 1, marginLeft: 15, fontSize: 16 },
  selected: { borderWidth: 1, borderColor: "green" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff4500",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  addText: { color: "#fff", marginLeft: 10, fontWeight: "600", fontSize: 16 },
});
