import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const sessions = [
  { id: '1', time: '08:00 AM', client: 'Alex Rivera', type: 'Offline', location: 'Elite Gym', status: 'Confirmed', duration: '60m' },
  { id: '2', time: '09:30 AM', client: 'Jordan Smith', type: 'Online', location: 'Zoom Call', status: 'Confirmed', duration: '45m' },
  { id: '3', time: '11:00 AM', client: 'Elena Vance', type: 'Offline', location: 'Home Visit', status: 'Cancelled', duration: '60m' },
  { id: '4', time: '02:00 PM', client: 'Sarah Connor', type: 'Offline', location: 'Elite Gym', status: 'Pending', duration: '90m' },
];

export default function Bookings() {
  const [view, setView] = useState<'Day' | 'Week'>('Day');
  const [selectedDay, setSelectedDay] = useState(4);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getStatusColor = (status: string) => {
    if (status === 'Confirmed') return '#00E676';
    if (status === 'Cancelled') return '#ff5252';
    return '#FFD600';
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Schedule</Text>

        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={22} color="#0A0D14" />
        </TouchableOpacity>
      </View>

      {/* Calendar Strip */}
      <View style={styles.calendarCard}>

        <View style={styles.calendarHeader}>
          <Text style={styles.month}>January 2026</Text>

          <View style={styles.toggle}>
            {['Day', 'Week'].map(v => (
              <TouchableOpacity
                key={v}
                onPress={() => setView(v as any)}
                style={[styles.toggleBtn, view === v && styles.toggleActive]}
              >
                <Text style={view === v ? styles.toggleTextActive : styles.toggleText}>
                  {v}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {days.map((d, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setSelectedDay(i)}
              style={[
                styles.dayBtn,
                selectedDay === i && styles.dayActive
              ]}
            >
              <Text style={styles.dayText}>{d}</Text>
              <Text style={styles.dayNum}>{26 + i}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sessions list */}
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.sessionCard}>

            {/* Time */}
            <View style={styles.timeRow}>
              <Text style={styles.time}>{item.time}</Text>
              <Text style={styles.duration}>{item.duration}</Text>
            </View>

            {/* Main */}
            <View style={styles.sessionContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.client}>{item.client}</Text>

                <Text style={styles.location}>
                  {item.type} • {item.location}
                </Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(item.status) + '20' }
                ]}
              >
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>

          </View>
        )}
      />

    </View>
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

  addBtn: {
    backgroundColor: '#00F5D4',
    padding: 10,
    borderRadius: 14,
  },

  calendarCard: {
    marginTop: 18,
    backgroundColor: '#151922',
    padding: 14,
    borderRadius: 16,
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  month: {
    color: 'white',
    fontWeight: 'bold',
  },

  toggle: {
    flexDirection: 'row',
    backgroundColor: '#1f2530',
    borderRadius: 10,
  },

  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  toggleActive: {
    backgroundColor: '#00F5D4',
    borderRadius: 10,
  },

  toggleText: { color: '#888', fontSize: 12 },
  toggleTextActive: { color: '#0A0D14', fontWeight: 'bold' },

  dayBtn: {
    alignItems: 'center',
    padding: 10,
    marginRight: 8,
    backgroundColor: '#1f2530',
    borderRadius: 12,
  },

  dayActive: {
    backgroundColor: '#00F5D4',
  },

  dayText: {
    fontSize: 10,
    color: '#aaa',
  },

  dayNum: {
    color: 'white',
    fontWeight: 'bold',
  },

  sessionCard: {
    backgroundColor: '#151922',
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
  },

  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  time: {
    color: 'white',
    fontWeight: 'bold',
  },

  duration: {
    color: '#777',
    fontSize: 12,
  },

  sessionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  client: {
    color: 'white',
    fontWeight: 'bold',
  },

  location: {
    color: '#888',
    fontSize: 12,
    marginTop: 3,
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});
