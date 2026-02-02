import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const payments = [
  { id: '1', client: 'Jordan Smith', plan: 'Weekly Plan', amount: '$45.00', date: 'Due Today', status: 'Due', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
  { id: '2', client: 'Sarah Connor', plan: 'Weekly Plan', amount: '$45.00', date: 'Jan 28', status: 'Overdue', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: '3', client: 'Alex Rivera', plan: 'Monthly Elite', amount: '$450.00', date: 'Jan 25', status: 'Paid', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: '4', client: 'Elena Vance', plan: 'Monthly Elite', amount: '$450.00', date: 'Jan 22', status: 'Paid', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
];

export default function Payments() {

  const getStatusColor = (status: string) => {
    if (status === 'Paid') return '#00E676';
    if (status === 'Overdue') return '#ff5252';
    return '#FFD600';
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Payments</Text>
        <Ionicons name="notifications-outline" size={22} color="white" />
      </View>

      {/* Summary cards */}
      <View style={styles.row}>

        <View style={[styles.summaryCard, { borderLeftColor: '#00E676' }]}>
          <Text style={styles.label}>Paid This Month</Text>
          <Text style={styles.big}>$6,240</Text>
        </View>

        <View style={[styles.summaryCard, { borderLeftColor: '#ff5252' }]}>
          <Text style={styles.label}>Pending Balance</Text>
          <Text style={styles.big}>$840</Text>
        </View>

      </View>

      {/* List */}
      <Text style={styles.section}>Recent Invoices</Text>

      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image source={{ uri: item.image }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.client}</Text>
              <Text style={styles.sub}>{item.plan}</Text>
              <Text style={styles.date}>Date: {item.date}</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>{item.amount}</Text>

              <View
                style={[
                  styles.badge,
                  { backgroundColor: getStatusColor(item.status) + '20' }
                ]}
              >
                <Text style={[styles.badgeText, { color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>

          </View>
        )}
      />

      {/* Reminder Card */}
      <View style={styles.reminderCard}>
        <Ionicons name="cash-outline" size={24} color="#00F5D4" />

        <View style={{ flex: 1 }}>
          <Text style={styles.reminderTitle}>Auto-Reminders Active</Text>
          <Text style={styles.reminderSub}>
            Clients get automatic SMS reminders before due date
          </Text>
        </View>
      </View>

    </ScrollView>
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

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },

  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: '#151922',
    padding: 16,
    borderRadius: 14,
    borderLeftWidth: 4,
  },

  label: {
    color: '#888',
    fontSize: 11,
  },

  big: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },

  section: {
    marginTop: 25,
    color: '#888',
    fontWeight: 'bold',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151922',
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
  },

  name: {
    color: 'white',
    fontWeight: 'bold',
  },

  sub: {
    color: '#777',
    fontSize: 12,
  },

  date: {
    color: '#999',
    fontSize: 11,
    marginTop: 3,
  },

  amount: {
    color: 'white',
    fontWeight: 'bold',
  },

  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 4,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },

  reminderCard: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 30,
    backgroundColor: '#151922',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  reminderTitle: {
    color: 'white',
    fontWeight: 'bold',
  },

  reminderSub: {
    color: '#888',
    fontSize: 12,
  },
});
