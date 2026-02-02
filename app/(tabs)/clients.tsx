import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { useState } from "react";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const clientsData = [
  {
    id: "1",
    name: "Alex Rivera",
    program: "Weight Loss",
    plan: "Monthly",
    status: "Paid",
    nextSession: "Jan 31",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  },
  {
    id: "2",
    name: "Jordan Smith",
    program: "Strength",
    plan: "Weekly",
    status: "Due",
    nextSession: "Jan 30",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
  },
  {
    id: "3",
    name: "Elena Vance",
    program: "Rehab",
    plan: "Monthly",
    status: "Paid",
    nextSession: "Feb 02",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
  {
    id: "4",
    name: "Sarah Connor",
    program: "HIIT",
    plan: "Weekly",
    status: "Overdue",
    nextSession: "Jan 30",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
];

export default function Clients() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = clientsData.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || c.status === filter),
  );

  const openClient = (id: string) => {
    router.push(`/client/${id}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Clients</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/client/add")}
        >
          <Ionicons name="add" size={22} color="#0A0D14" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <TextInput
        placeholder="Search clients..."
        placeholderTextColor="#777"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      {/* Filter buttons */}
      <View style={styles.filters}>
        {["All", "Paid", "Due", "Overdue"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setFilter(tab)}
            style={[styles.filterBtn, filter === tab && styles.filterActive]}
          >
            <Text
              style={
                filter === tab ? styles.filterTextActive : styles.filterText
              }
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => openClient(item.id)}
          >
            <Image source={{ uri: item.image }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>
                {item.program} • {item.plan}
              </Text>
              <Text style={styles.next}>Next: {item.nextSession}</Text>
            </View>

            <Ionicons name="chevron-forward" size={18} color="#555" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0D14",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  addBtn: {
    backgroundColor: "#00F5D4",
    padding: 10,
    borderRadius: 14,
  },

  input: {
    marginTop: 16,
    backgroundColor: "#151922",
    padding: 12,
    borderRadius: 12,
    color: "white",
  },

  filters: {
    flexDirection: "row",
    marginVertical: 12,
    gap: 8,
  },

  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: "#151922",
    borderRadius: 20,
  },

  filterActive: {
    backgroundColor: "#00F5D4",
  },

  filterText: {
    color: "#888",
    fontSize: 12,
  },

  filterTextActive: {
    color: "#0A0D14",
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#151922",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    marginRight: 12,
  },

  name: {
    color: "white",
    fontWeight: "bold",
  },

  sub: {
    color: "#777",
    fontSize: 12,
  },

  next: {
    color: "#00F5D4",
    fontSize: 11,
    marginTop: 3,
  },
});
