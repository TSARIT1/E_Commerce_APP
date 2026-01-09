import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function OrderTracking() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        <FontAwesome name="truck" size={22} /> Order Tracking
      </Text>

      {/* Order Info */}
      <View style={styles.orderBox}>
        <Text style={styles.orderText}>
          <FontAwesome name="barcode" size={16} /> Order ID: #MS12345
        </Text>
        <Text style={styles.orderText}>
          <FontAwesome name="rupee" size={16} /> 2,499
        </Text>
      </View>

      {/* Steps */}
      <View style={styles.stepActive}>
        <Text style={styles.stepTitle}>
          <FontAwesome name="check-circle" size={18} color="green" /> Order Placed
        </Text>
        <Text style={styles.stepDate}>12 Sep 2025</Text>
      </View>

      <View style={styles.stepActive}>
        <Text style={styles.stepTitle}>
          <FontAwesome name="archive" size={18} color="green" /> Packed
        </Text>
        <Text style={styles.stepDate}>13 Sep 2025</Text>
      </View>

      <View style={styles.stepActive}>
        <Text style={styles.stepTitle}>
          <FontAwesome name="truck" size={18} color="green" /> Shipped
        </Text>
        <Text style={styles.stepDate}>14 Sep 2025</Text>
      </View>

      <View style={styles.stepInactive}>
        <Text style={styles.stepTitle}>
          <FontAwesome name="home" size={18} color="#999" /> Out for Delivery
        </Text>
        <Text style={styles.stepDate}>Expected: 15 Sep</Text>
      </View>

      <View style={styles.stepInactive}>
        <Text style={styles.stepTitle}>
          <FontAwesome name="gift" size={18} color="#999" /> Delivered
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  orderBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  orderText: {
    fontSize: 16,
    marginBottom: 6,
  },
  stepActive: {
    backgroundColor: "#eaffea",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: "green",
  },
  stepInactive: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#ccc",
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  stepDate: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },
});
