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
import { useRouter } from 'expo-router';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

export default function AddClient() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState('');
  const [plan, setPlan] = useState('');

  const handleSave = () => {
    if (!name) {
      Alert.alert('Validation Error', 'Please enter client name');
      return;
    }

    // later you can save to Firebase here
    console.log({ name, phone, program, plan });

    Alert.alert('Success', 'Client Added Successfully! ✅');

    router.back(); // go back to home/clients
  };

  const programs = [
    { label: 'Weight Loss', icon: 'fitness-outline' },
    { label: 'Strength', icon: 'barbell-outline' },
    { label: 'Cardio', icon: 'heart-outline' },
    { label: 'Yoga', icon: 'leaf-outline' },
  ];

  return (
    <>
  <Stack.Screen options={{ headerShown: false }} />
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

        <Text style={styles.title}>Add New Client</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="person-add" size={24} color="#00F5D4" />
          </View>
          <Text style={styles.infoText}>
            Add client details to start tracking their fitness journey
          </Text>
        </View>

        {/* Form Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CLIENT INFORMATION</Text>
          
          <View style={styles.inputCard}>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={18} color="rgba(255,255,255,0.4)" />
              <TextInput
                placeholder="Full Name"
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View style={styles.inputCard}>
            <View style={styles.inputContainer}>
              <Ionicons name="call-outline" size={18} color="rgba(255,255,255,0.4)" />
              <TextInput
                placeholder="Phone Number"
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        {/* Program Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SELECT PROGRAM</Text>
          
          <View style={styles.programGrid}>
            {programs.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.programCard,
                  program === item.label && styles.programCardActive
                ]}
                onPress={() => setProgram(item.label)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.programIcon,
                  program === item.label && styles.programIconActive
                ]}>
                  <Ionicons 
                    name={item.icon as any} 
                    size={20} 
                    color={program === item.label ? '#00F5D4' : 'rgba(255,255,255,0.4)'} 
                  />
                </View>
                <Text style={[
                  styles.programLabel,
                  program === item.label && styles.programLabelActive
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Plan Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUBSCRIPTION PLAN</Text>
          
          <TouchableOpacity
            style={[styles.planCard, plan === 'Weekly' && styles.planCardActive]}
            onPress={() => setPlan('Weekly')}
            activeOpacity={0.7}
          >
            <View style={styles.planLeft}>
              <View style={[
                styles.radioOuter,
                plan === 'Weekly' && styles.radioOuterActive
              ]}>
                {plan === 'Weekly' && <View style={styles.radioInner} />}
              </View>
              <View>
                <Text style={[
                  styles.planTitle,
                  plan === 'Weekly' && styles.planTitleActive
                ]}>
                  Weekly Plan
                </Text>
                <Text style={styles.planSubtitle}>4 sessions per week</Text>
              </View>
            </View>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceText}>$120</Text>
              <Text style={styles.planPriceLabel}>/week</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.planCard, plan === 'Monthly' && styles.planCardActive]}
            onPress={() => setPlan('Monthly')}
            activeOpacity={0.7}
          >
            <View style={styles.planLeft}>
              <View style={[
                styles.radioOuter,
                plan === 'Monthly' && styles.radioOuterActive
              ]}>
                {plan === 'Monthly' && <View style={styles.radioInner} />}
              </View>
              <View>
                <Text style={[
                  styles.planTitle,
                  plan === 'Monthly' && styles.planTitleActive
                ]}>
                  Monthly Plan
                </Text>
                <Text style={styles.planSubtitle}>16 sessions per month</Text>
              </View>
            </View>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceText}>$400</Text>
              <Text style={styles.planPriceLabel}>/month</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle" size={22} color="#0A0D14" />
          <Text style={styles.saveButtonText}>Add Client</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
    </>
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
    backgroundColor: 'rgba(0,245,212,0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,245,212,0.1)',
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
    backgroundColor: 'rgba(0,245,212,0.1)',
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

  // Program Grid
  programGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  programCard: {
    width: (screenWidth - 60) / 2,
    backgroundColor: '#151922',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  programCardActive: {
    backgroundColor: 'rgba(0,245,212,0.05)',
    borderColor: '#00F5D4',
  },
  programIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  programIconActive: {
    backgroundColor: 'rgba(0,245,212,0.1)',
  },
  programLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    fontWeight: '600',
  },
  programLabelActive: {
    color: '#00F5D4',
  },

  // Plan Cards
  planCard: {
    backgroundColor: '#151922',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planCardActive: {
    backgroundColor: 'rgba(0,245,212,0.05)',
    borderColor: '#00F5D4',
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#00F5D4',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00F5D4',
  },
  planTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 15,
    fontWeight: 'bold',
  },
  planTitleActive: {
    color: 'white',
  },
  planSubtitle: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
    marginTop: 2,
  },
  planPrice: {
    alignItems: 'flex-end',
  },
  planPriceText: {
    color: '#00F5D4',
    fontSize: 20,
    fontWeight: 'bold',
  },
  planPriceLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
  },

  // Save Button
  saveButton: {
    backgroundColor: '#00F5D4',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#00F5D4',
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