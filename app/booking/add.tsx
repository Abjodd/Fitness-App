import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions
} from 'react-native';

import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

export default function AddBooking() {
  const router = useRouter();

  const [client, setClient] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!client || !date || !time) {
      Alert.alert('Validation Error', 'Please fill all required fields');
      return;
    }

    console.log({ client, date, time, type, notes });

    Alert.alert('Success', 'Booking Created Successfully! ✅');
    router.back();
  };

  const sessionTypes = [
    { label: 'Online', icon: 'videocam-outline', color: '#00D2FF' },
    { label: 'Offline', icon: 'location-outline', color: '#00F5D4' },
  ];

  const timeSlots = [
    '06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM',
    '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM'
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>

        <Text style={styles.title}>New Booking</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="calendar" size={24} color="#00D2FF" />
          </View>
          <Text style={styles.infoText}>
            Schedule a new session with your client
          </Text>
        </View>

        {/* Client Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CLIENT DETAILS</Text>
          
          <View style={styles.inputCard}>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={18} color="rgba(255,255,255,0.4)" />
              <TextInput
                placeholder="Select or enter client name"
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={styles.input}
                value={client}
                onChangeText={setClient}
              />
            </View>
          </View>
        </View>

        {/* Date & Time */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DATE & TIME</Text>
          
          <View style={styles.row}>
            <View style={[styles.inputCard, { flex: 1 }]}>
              <View style={styles.inputContainer}>
                <Ionicons name="calendar-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  style={styles.input}
                  value={date}
                  onChangeText={setDate}
                />
              </View>
            </View>

            <View style={[styles.inputCard, { flex: 1 }]}>
              <View style={styles.inputContainer}>
                <Ionicons name="time-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  placeholder="10:30 AM"
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  style={styles.input}
                  value={time}
                  onChangeText={setTime}
                />
              </View>
            </View>
          </View>

          {/* Quick Time Slots */}
          <Text style={styles.quickSelectLabel}>Quick Select</Text>
          <View style={styles.timeGrid}>
            {timeSlots.map((slot, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.timeSlot,
                  time === slot && styles.timeSlotActive
                ]}
                onPress={() => setTime(slot)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.timeSlotText,
                  time === slot && styles.timeSlotTextActive
                ]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Session Type */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SESSION TYPE</Text>
          
          <View style={styles.typeRow}>
            {sessionTypes.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.typeCard,
                  type === item.label && styles.typeCardActive
                ]}
                onPress={() => setType(item.label)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.typeIcon,
                  { backgroundColor: `${item.color}15` },
                  type === item.label && { backgroundColor: `${item.color}20` }
                ]}>
                  <Ionicons 
                    name={item.icon as any} 
                    size={24} 
                    color={type === item.label ? item.color : 'rgba(255,255,255,0.4)'} 
                  />
                </View>
                <Text style={[
                  styles.typeLabel,
                  type === item.label && { color: item.color }
                ]}>
                  {item.label}
                </Text>
                {type === item.label && (
                  <View style={[styles.checkmark, { backgroundColor: item.color }]}>
                    <Ionicons name="checkmark" size={12} color="#0A0D14" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ADDITIONAL NOTES</Text>
          
          <View style={[styles.inputCard, styles.notesCard]}>
            <View style={styles.inputContainer}>
              <Ionicons 
                name="document-text-outline" 
                size={18} 
                color="rgba(255,255,255,0.4)"
                style={{ alignSelf: 'flex-start', marginTop: 2 }}
              />
              <TextInput
                placeholder="Add any special instructions or notes..."
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={[styles.input, styles.notesInput]}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                value={notes}
                onChangeText={setNotes}
              />
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle" size={22} color="#0A0D14" />
          <Text style={styles.saveButtonText}>Create Booking</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0D14',
  },
  scrollContent: {
    padding: 24,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#0A0D14',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  // Info Card
  infoCard: {
    backgroundColor: 'rgba(0,210,255,0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,210,255,0.1)',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0,210,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    lineHeight: 18,
  },

  // Section
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 16,
  },

  // Row
  row: {
    flexDirection: 'row',
    gap: 12,
  },

  // Input
  inputCard: {
    backgroundColor: '#151922',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 15,
    fontWeight: '500',
  },
  notesCard: {
    minHeight: 120,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },

  // Time Slots
  quickSelectLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 8,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#151922',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  timeSlotActive: {
    backgroundColor: 'rgba(0,210,255,0.1)',
    borderColor: '#00D2FF',
  },
  timeSlotText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '600',
  },
  timeSlotTextActive: {
    color: '#00D2FF',
  },

  // Session Type
  typeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  typeCard: {
    flex: 1,
    backgroundColor: '#151922',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 20,
    alignItems: 'center',
    gap: 12,
    position: 'relative',
  },
  typeCardActive: {
    backgroundColor: 'rgba(0,210,255,0.05)',
    borderColor: '#00D2FF',
  },
  typeIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkmark: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Save Button
  saveButton: {
    backgroundColor: '#00D2FF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#00D2FF',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  saveButtonText: {
    color: '#0A0D14',
    fontSize: 16,
    fontWeight: 'bold',
  },
});