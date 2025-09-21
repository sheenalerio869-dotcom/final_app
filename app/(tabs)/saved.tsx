import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SavedScreen() {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // 🔹 Load saved items from storage
  useEffect(() => {
    const loadItems = async () => {
      try {
        const stored = await AsyncStorage.getItem("savedItems");
        if (stored) {
          setItems(JSON.parse(stored));
        }
      } catch (err) {
        console.log("Error loading items:", err);
      }
    };
    loadItems();
  }, []);

  // 🔹 Save items to storage whenever they change
  useEffect(() => {
    const saveItems = async () => {
      try {
        await AsyncStorage.setItem("savedItems", JSON.stringify(items));
      } catch (err) {
        console.log("Error saving items:", err);
      }
    };
    saveItems();
  }, [items]);

  // ✅ Add or Update
  const handleSave = () => {
    if (!input.trim()) return;

    if (editingIndex !== null) {
      const updated = [...items];
      updated[editingIndex] = input;
      setItems(updated);
      setEditingIndex(null);
    } else {
      setItems([...items, input]);
    }

    setInput("");
  };

  // ✏️ Edit
  const handleEdit = (index: number) => {
    setInput(items[index]);
    setEditingIndex(index);
  };

  // ❌ Delete
  const handleDelete = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>SAVED ITEMS</Text>

      {/* Input + Button */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Enter item..."
          placeholderTextColor="#e8db78ff"
        />
        <TouchableOpacity style={styles.addButton} onPress={handleSave}>
          <Text style={styles.buttonText}>
            {editingIndex !== null ? "Update" : "Add"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={items}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleEdit(index)}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(index)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#8B4513" },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  inputRow: { flexDirection: "row", marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: "#f7c036ff",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 8,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#f9f9f9",
    borderBottomWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    marginBottom: 8,
  },
  itemText: { fontSize: 16 },
  actions: { flexDirection: "row" },
  editButton: {
    backgroundColor: "#712d08ff",
    padding: 6,
    borderRadius: 6,
    marginRight: 6,
  },
  deleteButton: {
    backgroundColor: "#d9534f",
    padding: 6,
    borderRadius: 6,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
