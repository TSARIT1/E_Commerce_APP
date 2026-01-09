import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const banners = ["Mega Sale", "Festive Offers", "Daily Deals"];
const categories = ["Electronics", "Fashion", "Shoes", "Mobiles", "Home & Kitchen"];
const popularProducts = ["Smartphone", "Running Shoes", "Laptop", "T-Shirt", "Watch"];

export default function MallPage() {
  const router = useRouter();

  const handleCategoryPress = (categoryName) => {
    router.push(`/drawer/tabs/category/${categoryName}`);
  };

  const handleProductPress = (productName) => {
    router.push(`/drawer/tabs/product/${productName}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Banners */}
      <Text style={styles.sectionTitle}> Banners</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
        {banners.map((banner, index) => (
          <View key={index} style={styles.bannerBox}>
            <Text style={styles.bannerText}>{banner}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Categories */}
      <Text style={styles.sectionTitle}> Categories</Text>
      <View style={styles.grid}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={index}
            style={styles.categoryBox}
            onPress={() => handleCategoryPress(category)}
          >
            <Text style={styles.categoryText}>{category}</Text>
          </TouchableOpacity>
        ))}
      </View>

     
      <Text style={styles.sectionTitle}> Popular Products</Text>
      <View style={styles.grid}>
        {popularProducts.map((product, index) => (
          <TouchableOpacity
            key={index}
            style={styles.productBox}
            onPress={() => handleProductPress(product)}
          >
            <Text style={styles.productText}>{product}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#ff6347",
  },
  bannerBox: {
    backgroundColor: "#ffdab9",
    padding: 30,
    marginRight: 15,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  bannerText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryBox: {
    width: "30%",
    backgroundColor: "#ffe4e1",
    paddingVertical: 20,
    marginBottom: 10,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: "#333",
  },
  productBox: {
    width: "45%",
    backgroundColor: "#fff0f5",
    padding: 20,
    marginBottom: 10,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  productText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
});
