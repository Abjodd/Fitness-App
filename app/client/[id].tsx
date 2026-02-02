import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Stack } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

export default function ClientDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const client = {
    name: 'Alex Rivera',
    goal: 'Weight Loss & Tone',
    plan: 'Monthly Elite',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    nextSession: 'Jan 31, 10:30 AM',
  };

  return (
     <>
      <Stack.Screen options={{ headerShown: false }} />
    
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Client Detail</Text>

        <Ionicons name="ellipsis-vertical" size={20} color="white" />
      </View>

      {/* Profile */}
      <View style={styles.profileRow}>
        <Image source={{ uri: client.image }} style={styles.avatar} />

        <View>
          <Text style={styles.name}>{client.name}</Text>
          <Text style={styles.goal}>{client.goal}</Text>
        </View>
      </View>

      {/* Metrics */}
      <View style={styles.grid}>
        {[
          { label: 'Weight', value: '82kg' },
          { label: 'Fat', value: '18%' },
          { label: 'Strength', value: '+15%' }
        ].map((m, i) => (
          <View key={i} style={styles.metricCard}>
            <Text style={styles.metricLabel}>{m.label}</Text>
            <Text style={styles.metricValue}>{m.value}</Text>
          </View>
        ))}
      </View>

      {/* Next Session */}
      <View style={styles.card}>
        <Text style={styles.label}>Next Session</Text>
        <Text style={styles.bigText}>{client.nextSession}</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Update Plan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={{ color: 'white' }}>Request Payment</Text>
        </TouchableOpacity>
      </View>

      {/* History */}
      <Text style={styles.section}>Session History</Text>

      {['Lower Body', 'Cardio', 'Push Day'].map((s, i) => (
        <View key={i} style={styles.listItem}>
          <Text style={{ color: 'white' }}>{s}</Text>
          <Ionicons name="chevron-forward" size={16} color="#555" />
        </View>
      ))}

      {/* Payment */}
      <Text style={styles.section}>Payments</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total Paid</Text>
        <Text style={styles.bigText}>$450.00</Text>
      </View>

    </ScrollView>
      </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0D14',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 20,
    marginRight: 15,
  },

  name: {
    fontSize: 22,
    color: 'white',
    fontWeight: 'bold',
  },

  goal: {
    color: '#00F5D4',
    marginTop: 4,
  },

  grid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },

  metricCard: {
    flex: 1,
    backgroundColor: '#151922',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  metricLabel: {
    color: '#888',
    fontSize: 11,
  },

  metricValue: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 4,
  },

  card: {
    marginTop: 20,
    backgroundColor: '#151922',
    padding: 16,
    borderRadius: 14,
  },

  label: {
    color: '#888',
    fontSize: 12,
  },

  bigText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 6,
  },

  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },

  primaryBtn: {
    flex: 1,
    backgroundColor: '#00F5D4',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  primaryText: {
    fontWeight: 'bold',
    color: '#0A0D14',
  },

  secondaryBtn: {
    flex: 1,
    backgroundColor: '#151922',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  section: {
    marginTop: 28,
    color: '#888',
    fontWeight: 'bold',
  },

  listItem: {
    backgroundColor: '#151922',
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
