import React from "react";
import { useRouter } from "expo-router";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;

export default function Home() {
  const router = useRouter(); // ✅ navigation

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1544972917-3529b113a469?w=400&h=400&fit=crop",
              }}
              style={styles.avatar}
            />
          </View>

          <View>
            <Text style={styles.welcomeText}>WELCOME BACK</Text>
            <Text style={styles.coachName}>Coach David</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons
            name="notifications-outline"
            size={20}
            color="rgba(255,255,255,0.6)"
          />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>
      {/* Stats Summary */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>ACTIVE CLIENTS</Text>
          <View style={styles.statContent}>
            <Text style={styles.statNumber}>42</Text>
            <View style={styles.statBadge}>
              <Ionicons name="trending-up" size={12} color="#00F5D4" />
              <Text style={styles.statBadgeText}>+4</Text>
            </View>
          </View>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>SESSIONS TODAY</Text>
          <View style={styles.statContent}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statSubtext}>2 LEFT</Text>
          </View>
        </View>
      </View>
      {/* Main Stats Card */}
      <View style={styles.mainCard}>
        <View style={styles.glowEffect} />

        <View style={styles.mainCardContent}>
          <View style={styles.earningsHeader}>
            <View>
              <Text style={styles.earningsLabel}>MONTHLY EARNINGS</Text>
              <Text style={styles.earningsAmount}>$8,450.00</Text>
            </View>

            <View style={styles.dollarIconContainer}>
              <Ionicons name="cash-outline" size={24} color="#00F5D4" />
            </View>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressText}>85% of Goal</Text>
          </View>
        </View>
      </View>
      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>

        <View style={styles.actionsGrid}>
          {/* ✅ ONLY THIS BUTTON HAS NAVIGATION */}
          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.7}
            onPress={() => router.push("/client/add")}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: "rgba(0,245,212,0.08)" },
              ]}
            >
              <Ionicons name="add" size={24} color="#00F5D4" />
            </View>
            <Text style={styles.actionLabel}>ADD CLIENT</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.7}
            onPress={() => router.push("/booking/add")}
          >
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: "rgba(0,210,255,0.08)" },
              ]}
            >
              <Ionicons name="calendar-outline" size={24} color="#00D2FF" />
            </View>

            <Text style={styles.actionLabel}>NEW BOOKING</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
            <View
              style={[
                styles.actionIcon,
                { backgroundColor: "rgba(255,214,0,0.08)" },
              ]}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#FFD600"
              />
            </View>
            <Text style={styles.actionLabel}>REMINDER</Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* Upcoming Session */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>NEXT UP</Text>
          <TouchableOpacity>
            <Text style={styles.viewSchedule}>VIEW SCHEDULE</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.sessionCard}>
          <View style={styles.sessionLeftBorder} />

          <View style={styles.sessionContent}>
            <View style={styles.clientAvatar}>
              <Image
                source={{
                  uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                }}
                style={styles.clientAvatarImage}
              />
            </View>

            <View style={styles.sessionDetails}>
              <Text style={styles.clientName}>Alex Rivera</Text>
              <Text style={styles.metaText}>10:30 AM • Leg Day</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      {/* Pending Payments Alert */}
      <TouchableOpacity style={styles.alertCard} activeOpacity={0.8}>
        {" "}
        <View style={styles.alertContent}>
          {" "}
          <View style={styles.alertLeft}>
            {" "}
            <View style={styles.alertIcon}>
              {" "}
              <Ionicons name="cash-outline" size={20} color="#FF5252" />{" "}
            </View>{" "}
            <View>
              {" "}
              <Text style={styles.alertTitle}>3 Pending Payments</Text>{" "}
              <Text style={styles.alertSubtitle}>OVERDUE: $420.00</Text>{" "}
            </View>{" "}
          </View>{" "}
          <Ionicons
            name="chevron-forward"
            size={20}
            color="rgba(255,255,255,0.2)"
          />{" "}
        </View>{" "}
      </TouchableOpacity>{" "}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0D14",
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "rgba(0,245,212,0.2)",
    padding: 2,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 14,
  },
  welcomeText: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  coachName: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 2,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF5252",
    borderWidth: 2,
    borderColor: "#0A0D14",
  },

  // Stats Row
  statsRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#151922",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  statLabel: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  statContent: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 4,
  },
  statNumber: {
    color: "white",
    fontSize: 28,
    fontWeight: "900",
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statBadgeText: {
    color: "#00F5D4",
    fontSize: 10,
    fontWeight: "bold",
  },
  statSubtext: {
    color: "rgba(255,255,255,0.2)",
    fontSize: 10,
    fontWeight: "bold",
  },

  // Main Card
  mainCard: {
    backgroundColor: "#151922",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1F2937",
    marginBottom: 32,
    overflow: "hidden",
    position: "relative",
  },
  glowEffect: {
    position: "absolute",
    right: -32,
    top: -32,
    width: 128,
    height: 128,
    backgroundColor: "#00F5D4",
    opacity: 0.1,
    borderRadius: 64,
  },
  mainCardContent: {
    position: "relative",
    zIndex: 10,
  },
  earningsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  earningsLabel: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  earningsAmount: {
    color: "white",
    fontSize: 32,
    fontWeight: "900",
    marginTop: 4,
  },
  dollarIconContainer: {
    padding: 8,
    backgroundColor: "rgba(0,245,212,0.1)",
    borderRadius: 12,
  },
  progressContainer: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    width: "85%",
    height: "100%",
    backgroundColor: "#00F5D4",
    borderRadius: 3,
  },
  progressText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontWeight: "bold",
  },

  // Section
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  viewSchedule: {
    color: "#00F5D4",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },

  // Session Card
  sessionCard: {
    backgroundColor: "#151922",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1F2937",
    position: "relative",
    overflow: "hidden",
  },
  sessionLeftBorder: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: "#00F5D4",
  },
  sessionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  clientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  clientAvatarImage: {
    width: "100%",
    height: "100%",
  },
  sessionDetails: {
    flex: 1,
  },
  sessionTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clientName: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  sessionTime: {
    color: "#00F5D4",
    fontSize: 10,
    fontWeight: "900",
  },
  sessionMeta: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
  },

  // Alert Card
  alertCard: {
    backgroundColor: "rgba(255,82,82,0.05)",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,82,82,0.2)",
  },
  alertContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  alertLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  alertIcon: {
    padding: 8,
    backgroundColor: "rgba(255,82,82,0.2)",
    borderRadius: 12,
  },
  alertTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  alertSubtitle: {
    color: "#FF5252",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
    marginTop: 2,
  },
});
