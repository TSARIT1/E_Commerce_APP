


import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";



export default function ProductDetails() {
  const { name, price,  rating } = useLocalSearchParams();
  


  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);

  const totalPrice = Number(price) * qty;

  
  const addToCart = () => {
    const cartProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      qty,
      size: selectedSize || "Not Selected",
      total: totalPrice,
      image,
    };

    router.push({
      pathname: "/Cart",
      params: { product: JSON.stringify(cartProduct) },
    });
  };

  
  const buyNow = () => {
    router.push({
      pathname: "/component/BuyNow",
      params: { product: JSON.stringify({ name, price, image, qty, size: selectedSize || "Not Selected" }) },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      {/* <Image source={{ uri : image}} style={styles.image} /> */}
      {/* <Image source={imageSource} style={{ width: "100%", height: 320 }} /> */}


      <View style={styles.infoBox}>
        <Text style={styles.title}>{name}</Text>
        <View style={styles.ratingRow}>
          <FontAwesome name="star" size={16} color="#f59e0b" />
          <FontAwesome name="star" size={16} color="#f59e0b" />
          <FontAwesome name="star" size={16} color="#f59e0b" />
          <FontAwesome name="star" size={16} color="#f59e0b" />
          <FontAwesome name="star-o" size={16} color="#f59e0b" />
          <Text style={styles.ratingText}> {rating}</Text>
        </View>

        <Text style={styles.price}>₹{price}</Text>
        <Text style={styles.free}>Free Delivery</Text>
      </View>

    
      <Text style={styles.sectionTitle}>Product Highlights</Text>
      <View style={styles.highlightBox}>
        <Text>✔ Premium Quality Fabric</Text>
        <Text>✔ Comfortable for Daily Wear</Text>
        <Text>✔ Trendy & Stylish Look</Text>
        <Text>✔ Easy to Wash & Maintain</Text>
      </View>

     
      <Text style={styles.sectionTitle}>Product Description</Text>
      <View style={styles.detailBox}>
        <Text>Material: Cotton Blend</Text>
        <Text>Fit: Regular Fit</Text>
        <Text>Occasion: Casual / Party</Text>
        <Text>Pattern: Solid</Text>
        <Text>Country of Origin: India</Text>
      </View>

      
      <Text style={styles.sectionTitle}>Select Size</Text>
      <View style={styles.sizeRow}>
        {["S", "M", "L", "XL"].map((size) => (
          <TouchableOpacity
            key={size}
            style={[styles.sizeBox, selectedSize === size && styles.activeSize]}
            onPress={() => setSelectedSize(size)}
          >
            <Text>{size}</Text>
          </TouchableOpacity>
        ))}
      </View>

    
      <Text style={styles.sectionTitle}>Quantity</Text>
      <View style={styles.qtyRow}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => qty > 1 && setQty(qty - 1)}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtyNumber}>{qty}</Text>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => setQty(qty + 1)}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.total}>Total Price: ₹{totalPrice}</Text>

     
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.cartBtn} onPress={addToCart}>
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyBtn} onPress={buyNow}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff" },
  back: { fontSize: 16, margin: 10, color: "#2563eb" },
  image: { width: "100%", height: 320 },
  infoBox: { padding: 15 },
  title: { fontSize: 20, fontWeight: "bold" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  ratingText: { fontWeight: "600" },
  price: { fontSize: 18, color: "green", marginVertical: 5 },
  free: { color: "#16a34a", fontWeight: "600" },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginHorizontal: 15, marginTop: 10 },
  highlightBox: { margin: 15, backgroundColor: "#f9fafb", padding: 10, borderRadius: 8 },
  detailBox: { margin: 15, backgroundColor: "#f9fafb", padding: 10, borderRadius: 8 },
  sizeRow: { flexDirection: "row", marginHorizontal: 15, marginTop: 8 },
  sizeBox: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginRight: 10 },
  activeSize: { borderColor: "#ef4444", backgroundColor: "#fee2e2" },
  qtyRow: { flexDirection: "row", alignItems: "center", marginHorizontal: 15, marginTop: 8 },
  qtyBtn: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginHorizontal: 10 },
  qtyText: { fontSize: 18, fontWeight: "bold" },
  qtyNumber: { fontSize: 16, fontWeight: "bold" },
  total: { marginHorizontal: 15, fontSize: 16, fontWeight: "600", marginVertical: 8 },
  buttonRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 20 },
  cartBtn: { backgroundColor: "#fb923c", padding: 15, borderRadius: 8, width: "45%", alignItems: "center" },
  buyBtn: { backgroundColor: "#ef4444", padding: 15, borderRadius: 8, width: "45%", alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
});
