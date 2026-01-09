import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";


const categories = [
  { id: "1", name: "Electronics" },
  { id: "2", name: "Fashion" },
  { id: "3", name: "Shoes" },
  { id: "4", name: "Mobiles" },
  { id: "5", name: "Home & Kitchen" },
  { id: "6", name: "Toys" },
  { id: "7", name: "Books" },
  { id: "8", name: "Groceries" },
  { id: "9", name: "Beauty" },
];

export default function Category() {
  const router = useRouter();

  const handleCategoryPress = (categoryName) => {
 
    router.push(`/drawer/tabs/category/${categoryName}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={3} 
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryBox}
            onPress={() => handleCategoryPress(item.name)}
          >
            <Text style={styles.categoryText}>{item.name}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  categoryBox: {
    flex: 1,
    margin: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    paddingVertical: 20,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
});
