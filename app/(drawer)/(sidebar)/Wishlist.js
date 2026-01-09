import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Wishlist() {
 
  const [show1, setShow1] = useState(true);
  const [show2, setShow2] = useState(true);
  const [show3, setShow3] = useState(true);
  const [show4, setShow4] = useState(true);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>My Wishlist</Text>

      <View style={styles.grid}>
        
        {show1 && (
          <View style={styles.card}>
            {/* <Image source={require("../../assets/images/frock.png")} style={styles.productImage} /> */}
            <Text style={styles.productName}>Pink Dress</Text>
            <Text style={styles.price}>₹1499</Text>
            <View style={styles.cardFooter}>
              <TouchableOpacity onPress={() => setShow1(false)}>
                <FontAwesome name="heart" size={24} color="#ff4500" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

       
        {show2 && (
          <View style={styles.card}>
            {/* <Image source={require("../../assets/images/Runshoes.jpeg")} style={styles.productImage} /> */}
            <Text style={styles.productName}>Running Shoes</Text>
            <Text style={styles.price}>₹2499</Text>
            <View style={styles.cardFooter}>
              <TouchableOpacity onPress={() => setShow2(false)}>
                <FontAwesome name="heart" size={24} color="#ff4500" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

      
        {show3 && (
          <View style={styles.card}>
            {/* <Image source={require("../../assets/images/Smartwatch.jpeg")} style={styles.productImage} /> */}
            <Text style={styles.productName}>Smart Watch</Text>
            <Text style={styles.price}>₹1299</Text>
            <View style={styles.cardFooter}>
              <TouchableOpacity onPress={() => setShow3(false)}>
                <FontAwesome name="heart" size={24} color="#ff4500" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        
        {show4 && (
          <View style={styles.card}>
            {/* <Image source={require("../../assets/images/Handbag.jpeg")} style={styles.productImage} /> */}
            <Text style={styles.productName}>Handbag</Text>
            <Text style={styles.price}>₹1799</Text>
            <View style={styles.cardFooter}>
              <TouchableOpacity onPress={() => setShow4(false)}>
                <FontAwesome name="heart" size={24} color="#ff4500" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

     
      {!show1 && !show2 && !show3 && !show4 && (
        <Text style={styles.emptyText}>Your wishlist is empty </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 10 },
  header: { fontSize: 28, fontWeight: "bold", marginVertical: 20, color: "#ff4500" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },
  productImage: { width: "100%", height: 120, borderRadius: 12 },
  productName: { fontWeight: "600", marginTop: 5, fontSize: 14 },
  price: { color: "green", fontWeight: "bold", marginTop: 2 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  addBtn: {
    backgroundColor: "#ff4500",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  addText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#555" },
});
