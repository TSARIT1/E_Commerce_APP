


import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
// import MensJacket from "../assets/images/Mensjacket.jpeg";
// import Frock from "../../assets/images/frock.png";
// import Shoes from "../assets/images/Runshoes.jpeg";
// import Smartwatch from "../assets/images/Smartwatch.jpeg";


export default function Cart() {
  const { product } = useLocalSearchParams();

  // const images = {
  //   // "Mens Jacket": MensJacket,
  //   "Frock": Frock,
  //   // "Shoes": Shoes,
  //   // "Smartwatch": Smartwatch
  // };


// const imageSource = images[cartProduct?.name];


  const cartProduct = product ? JSON.parse(product) : null;

  if (!cartProduct) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={{ marginTop: 20 }}>Your cart is empty.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        {/* <Image source={cartProduct.image} style={styles.image} /> */}
              {/* <Image source={images} style={{ width: "100%", height: 320 }} /> */}
        {/* <Image source={imageSource} style={styles.image} /> */}

        <Text style={styles.name}>{cartProduct.name}</Text>
        <Text>Size: {cartProduct.size}</Text>
        <Text>Qty: {cartProduct.qty}</Text>
        <Text>Total: ₹{cartProduct.total}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  back: { fontSize: 16, color: "#2563eb", marginBottom: 10 },
  card: { marginBottom: 20, padding: 15, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  image: { width: "100%", height: 200, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
});
