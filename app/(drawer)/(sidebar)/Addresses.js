import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Addresses() {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Khushi Sharma",
      address: "Flat 21, Green Park Colony",
      city: "Jaipur, Rajasthan – 302019",
      phone: "98xxxxxx45",
    },
    {
      id: 2,
      type: "Work",
      name: "Khushi Sharma",
      address: "Office 301, Business Tower",
      city: "Delhi – 110021",
      phone: "97xxxxxx21",
    },
  ]);

  const [selectedId, setSelectedId] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    type: "",
    name: "",
    address: "",
    city: "",
    phone: "",
  });

  
  const openForm = (item = null) => {
    if (item) {
      setFormData(item);
    } else {
      setFormData({ id: null, type: "", name: "", address: "", city: "", phone: "" });
    }
    setModalVisible(true);
  };

 
  const saveAddress = () => {
    if (formData.id) {
      
      setAddresses(
        addresses.map((addr) => (addr.id === formData.id ? formData : addr))
      );
    } else {
      
      const newId = addresses.length ? addresses[addresses.length - 1].id + 1 : 1;
      setAddresses([...addresses, { ...formData, id: newId }]);
    }
    setModalVisible(false);
  };

  
  const deleteAddress = (id) => {
    setAddresses(addresses.filter((item) => item.id !== id));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>My Addresses</Text>

        {addresses.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, selectedId === item.id && styles.activeCard]}
            onPress={() => setSelectedId(item.id)}
          >
            <View style={styles.row}>
              <FontAwesome
                name={selectedId === item.id ? "dot-circle-o" : "circle-o"}
                size={20}
                color="#2563eb"
              />
              <Text style={styles.type}> {item.type}</Text>
            </View>

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.text}>{item.address}</Text>
            <Text style={styles.text}>{item.city}</Text>
            <Text style={styles.text}><FontAwesome name="phone" size={14} color="#6b7280" /> {item.phone}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => openForm(item)}>
                <Text style={styles.action}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteAddress(item.id)}>
                <Text style={styles.action}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        
        <TouchableOpacity style={styles.addBtn} onPress={() => openForm()}>
          <FontAwesome name="plus" size={16} color="#2563eb" />
          <Text style={styles.addText}> Add New Address</Text>
        </TouchableOpacity>
      </ScrollView>

     
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalHeading}>
            {formData.id ? "Edit Address" : "Add New Address"}
          </Text>

          {["type","name","address","city","phone"].map((field) => (
            <TextInput
              key={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              style={styles.input}
              value={formData[field]}
              onChangeText={(text) => setFormData({ ...formData, [field]: text })}
            />
          ))}

          <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 20 }}>
            <TouchableOpacity style={styles.saveBtn} onPress={saveAddress}>
              <Text style={{ color: "#fff", fontWeight: "500" }}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "#2563eb", fontWeight: "500" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 18, fontWeight: "400", marginBottom: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  activeCard: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  type: { fontWeight: "400", fontSize: 14 },
  name: { fontWeight: "400", marginBottom: 2 },
  text: { fontSize: 13, color: "#6b7280", fontWeight: "300" },
  actionRow: { flexDirection: "row", marginTop: 8, gap: 20 },
  action: { color: "#000000ff", fontSize: 13, fontWeight: "700",padding:10, backgroundColor:"#cadbffff" },
  addBtn: {
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2563eb",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  addText: { color: "#2563eb", fontWeight: "400" },
  modal: { flex: 1, backgroundColor: "#fff", padding: 20, justifyContent: "center" },
  modalHeading: { fontSize: 20, fontWeight: "500", marginBottom: 15, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    fontWeight: "400",
  },
  saveBtn: { backgroundColor: "#2563eb", padding: 14, borderRadius: 8, width: "45%", alignItems: "center" },
  cancelBtn: { borderWidth: 1, borderColor: "#2563eb", padding: 14, borderRadius: 8, width: "45%", alignItems: "center" },
});
