

import { useRouter } from "expo-router";

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

/*  Images */
import Earrings from "../../../assets/images/earrings.jpeg";
import Frock from "../../../assets/images/frock.png";
import Headphone from "../../../assets/images/Headphone.jpeg";
import Handbag from "../../../assets/images/Handbag.jpeg";
import Mensjacket from "../../../assets/images/Mensjacket.jpeg";
import Runshoes from "../../../assets/images/Runshoes.jpeg";
import Ysl from "../../../assets/images/ysl.webp";
import Nike from "../../../assets/images/nike.png";
import Adidas from "../../../assets/images/adidas.jpg";
import Lenskart from "../../../assets/images/lenskart.png";
import Gamepad from "../../../assets/images/gamepad.png";
import Mixture from "../../../assets/images/Mixture.jpeg";
import Smartwatch from "../../../assets/images/Smartwatch.jpeg";
import Spactacles from "../../../assets/images/Spactacles.jpeg";


export default function Home() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ++ Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>MyShop</Text>
        <FontAwesome name="shopping-cart" size={22} color="#fff" />
      </View>

      {/*  Search */}
      <View style={styles.searchBox}>
        <FontAwesome name="search" size={16} color="#999" />
        <TextInput placeholder="Search products..." style={styles.searchInput} />
      </View>

      {/*  Top Brands */}
      <Text style={styles.sectionTitle}>Top Brands</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandRow}>
        <View style={styles.brandCard}><Image source={Ysl} style={styles.brandImage} /></View>
        <View style={styles.brandCard}><Image source={Nike} style={styles.brandImage} /></View>
        <View style={styles.brandCard}><Image source={Lenskart} style={styles.brandImage} /></View>
        <View style={styles.brandCard}><Image source={Adidas} style={styles.brandImage} /></View>
      </ScrollView>

      {/*  Products */}
      <Text style={styles.sectionTitle}>Popular Products</Text>

      <View style={styles.cardRow}>
        <ProductCard
          img={Headphone}
          title="Headphone"
          price="₹2,499"
          onPress={() => router.push("/component/ProductDetails")}
        />

        <ProductCard
          img={Frock}
          title="Frock"
          price="₹1,999"
          onPress={() => router.push("/component/ProductDetails")}
        />
      </View>


      <View style={styles.cardRow}>
        <ProductCard img={Mensjacket} title="Men Jacket" price="₹3,299" />
        <ProductCard img={Runshoes} title="Running Shoes" price="₹2,199" />
      </View>
      <View style={styles.cardRow}>
        <ProductCard
          img={Mensjacket}
          title="Mensjacket"
          price="₹2,499"
          onPress={() => router.push("/component/ProductDetails")}
        />

        <ProductCard
          img={Runshoes}
          title="Runshoes"
          price="₹1,999"
          onPress={() => router.push("/component/ProductDetails")}
        />
      </View>


     
      <View style={styles.cardRow}>
        <ProductCard
          img={Earrings}
          title="Earrings"
          price="₹2,499"
          onPress={() => router.push("/component/ProductDetails")}
        />

        <ProductCard
          img={Handbag}
          title="Handbag"
          price="₹1,999"
          onPress={() => router.push("/Component/ProductDetails")}
        />
      </View>

     
      <View style={styles.cardRow}>
        <ProductCard
          img={Spactacles}
          title="Spactacles"
          price="₹2,499"
          onPress={() => router.push("/component/ProductDetails")}
        />

        <ProductCard
          img={Smartwatch}
          title="Smartwatch"
          price="₹1,999"
          onPress={() => router.push("/Component/ProductDetails")}
        />
      </View>

      
      <View style={styles.cardRow}>
        <ProductCard
          img={Mixture}
          title="Mixture"
          price="₹2,499"
          onPress={() => router.push("/component/ProductDetails")}
        />

        <ProductCard
          img={Gamepad}
          title="Gamepad"
          price="₹1,999"
          onPress={() => router.push("/Component/ProductDetails")}
        />
      </View>

      {/*  Offer */}
      <View style={styles.offerBox}>
        <View>
          <Text style={styles.offerTitle}>Special Offer </Text>
          <Text style={styles.offerText}>Flat 50% OFF on Fashion</Text>
        </View>
        <FontAwesome name="tag" size={30} color="#ff5252" />
      </View>

    </ScrollView>
  );
}


function ProductCard({ img, title, price, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={img} style={styles.productImage} />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.price}>{price}</Text>
      <TouchableOpacity style={styles.buyBtn}>
        <Text style={styles.buyText}>Buy Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

/*  Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    backgroundColor: "#ff0000",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: { color: "#fff", fontSize: 20, fontWeight: "bold" },

  searchBox: {
    backgroundColor: "#fff",
    margin: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  searchInput: { flex: 1, marginLeft: 8, height: 40 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 15,
    marginBottom: 10,
  },

  brandRow: { paddingLeft: 15, marginBottom: 10 },

  brandCard: {
    backgroundColor: "#fff",
    width: 80,
    height: 80,
    marginRight: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },

  brandImage: { width: 50, height: 50, resizeMode: "contain" },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 15,
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 3,
  },

  productImage: { width: 100, height: 100, resizeMode: "contain" },

  cardTitle: { fontSize: 14, fontWeight: "600" },

  price: { color: "#4a90e2", fontWeight: "bold", marginVertical: 5 },

  buyBtn: {
    backgroundColor: "#ff0707",
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  buyText: { color: "#fff", fontSize: 12, fontWeight: "600" },

  offerBox: {
    backgroundColor: "#fff3e0",
    margin: 15,
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  offerTitle: { fontSize: 16, fontWeight: "bold", color: "#ff5722" },
  offerText: { fontSize: 14, color: "#333", marginTop: 4 },
});
