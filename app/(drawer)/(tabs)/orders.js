import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

// import Mobile from "../../assets/images/products/mobile.png";
// import Fashion from "../../assets/images/products/fashion.png";

export default function Orders() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      
      <View style={styles.orderCard}>
        {/* <Image source={Mobile} style={styles.productImage} /> */}

        <View style={styles.orderInfo}>
          <Text style={styles.productName}>Smart Phone</Text>
          <Text style={styles.price}>₹12,999</Text>
          <Text style={styles.statusDelivered}>
            <FontAwesome name="check-circle" size={14} /> Delivered
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.trackBtn}>
              <Text style={styles.btnText}>Track</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

     
      <View style={styles.orderCard}>
        {/* <Image source={Fashion} style={styles.productImage} /> */}

        <View style={styles.orderInfo}>
          <Text style={styles.productName}>Fashion Wear</Text>
          <Text style={styles.price}>₹1,999</Text>
          <Text style={styles.statusProcessing}>
            <FontAwesome name="truck" size={14} /> Processing
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.trackBtn}>
              <Text style={styles.btnText}>Track</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    backgroundColor: "#4a90e2",
    padding: 15,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  orderCard: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    elevation: 3,
  },

  productImage: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },

  orderInfo: {
    flex: 1,
    marginLeft: 10,
  },

  productName: {
    fontSize: 14,
    fontWeight: "600",
  },

  price: {
    color: "#4a90e2",
    fontWeight: "bold",
    marginVertical: 4,
  },

  statusDelivered: {
    color: "green",
    fontSize: 12,
    marginBottom: 6,
  },

  statusProcessing: {
    color: "#ff9800",
    fontSize: 12,
    marginBottom: 6,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 5,
  },

  trackBtn: {
    backgroundColor: "#4a90e2",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
  },

  cancelBtn: {
    backgroundColor: "#ff5252",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  btnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
