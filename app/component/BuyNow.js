import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

export default function BuyNow() {
  const { name, price, image } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>

     
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <FontAwesome name="arrow-left" size={18} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      
      <View style={styles.card}>
        {/* <Image source={{ uri: image }} style={styles.productImage} /> */}
        <View style={{ flex: 1 }}>
          <Text style={styles.productName}>{name}</Text>
          <Text style={styles.price}>₹{price}</Text>
          <Text style={styles.delivery}>Free Delivery</Text>
        </View>
      </View>

      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <View style={styles.box}>
          <Text style={styles.lightText}>Khushi</Text>
          <Text style={styles.lightText}>
            21, MG Road, Indore  
            Madhya Pradesh - 452001
          </Text>
          <TouchableOpacity>
            <Text style={styles.change}>Change</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.boxRow}>
          <FontAwesome name="credit-card" size={20} color="#2563eb" />
          <Text style={styles.lightText}> Cash on Delivery</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Price Details</Text>
        <View style={styles.priceRow}>
          <Text style={styles.lightText}>Product Price</Text>
          <Text>₹{price}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.lightText}>Delivery</Text>
          <Text style={{ color: "green" }}>Free</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.total}>Total Amount</Text>
          <Text style={styles.total}>₹{price}</Text>
        </View>
      </View>

      
      <TouchableOpacity style={styles.orderBtn}>
        <Text style={styles.orderText}>Place Order</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 12,
    padding: 12,
    borderRadius: 10,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: "500",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
  },
  delivery: {
    color: "green",
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  box: {
    marginTop: 4,
  },
  boxRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  lightText: {
    fontSize: 13,
    fontWeight: "300",
  },
  change: {
    color: "#2563eb",
    fontSize: 12,
    marginTop: 4,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  total: {
    fontWeight: "600",
  },
  orderBtn: {
    backgroundColor: "#ef4444",
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  orderText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
