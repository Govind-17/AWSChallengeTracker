import React, { useState, useCallback } from "react";
import { StyleSheet, View, Pressable, Alert, Switch } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, AWSColors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ProfileStackParamList } from "@/navigation/ProfileStackNavigator";
import { useNavigation } from "@react-navigation/native";
import {
  getProgress,
  getQuizScores,
  calculateQuizAverage,
  clearAllData,
  ProgressData,
} from "@/utils/storage";

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: keyof typeof Feather.glyphMap;
  value: string | number;
  label: string;
  color: string;
}) {
  const { theme } = useTheme();

  return (
    <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
      <View style={[styles.statIcon, { backgroundColor: color + "20" }]}>
        <Feather name={icon} size={20} color={color} />
      </View>
      <ThemedText type="h2" style={[styles.statValue, { color }]}>
        {value}
      </ThemedText>
      <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
        {label}
      </ThemedText>
    </View>
  );
}

function SettingsRow({
  icon,
  title,
  subtitle,
  onPress,
  rightElement,
  danger,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.settingsRow,
        { opacity: pressed && onPress ? 0.7 : 1 },
      ]}
    >
      <View
        style={[
          styles.settingsIcon,
          {
            backgroundColor: danger
              ? AWSColors.error + "20"
              : AWSColors.accent + "20",
          },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={danger ? AWSColors.error : AWSColors.accent}
        />
      </View>
      <View style={styles.settingsContent}>
        <ThemedText
          style={[styles.settingsTitle, danger && { color: AWSColors.error }]}
        >
          {title}
        </ThemedText>
        {subtitle && (
          <ThemedText style={[styles.settingsSubtitle, { color: theme.textSecondary }]}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      {rightElement || (onPress && <Feather name="chevron-right" size={20} color={theme.textSecondary} />)}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const [progress, setProgress] = useState<ProgressData>({
    completedDays: [],
    currentStreak: 0,
    lastCompletedDate: null,
  });
  const [quizAverage, setQuizAverage] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const loadData = useCallback(async () => {
    const progressData = await getProgress();
    setProgress(progressData);

    const average = await calculateQuizAverage();
    setQuizAverage(average);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleClearProgress = () => {
    Alert.alert(
      "Clear All Progress",
      "Are you sure you want to clear all your progress, notes, and quiz scores? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Confirm Clear",
              "This will permanently delete all your data. Are you absolutely sure?",
              [
                {
                  text: "Cancel",
                  style: "cancel",
                },
                {
                  text: "Yes, Clear Everything",
                  style: "destructive",
                  onPress: async () => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                    await clearAllData();
                    await loadData();
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  const handleNotificationToggle = (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotificationsEnabled(value);
  };

  const handlePrivacyPolicy = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Linking.openURL("https://aws.amazon.com/privacy/");
  };

  const completedDays = progress.completedDays.length;
  const percentage = Math.round((completedDays / 30) * 100);

  if (!user) {
    return (
      <ScreenScrollView>
        <View style={[styles.profileHeader, { backgroundColor: theme.backgroundDefault }]}>
          <View style={[styles.avatarContainer, { backgroundColor: AWSColors.secondary }]}>
            <Feather name="user" size={40} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
            Welcome, Guest
          </ThemedText>
          <ThemedText style={[styles.profileSubtitle, { color: theme.textSecondary }]}>
            Log in to save your progress
          </ThemedText>
          <View style={styles.authButtons}>
            <Pressable
              style={[styles.authButton, { backgroundColor: AWSColors.primary }]}
              onPress={() => navigation.navigate("Login")}
            >
              <ThemedText style={styles.authButtonText}>Log In</ThemedText>
            </Pressable>
            <Pressable
              style={[styles.authButton, { backgroundColor: theme.backgroundTertiary }]}
              onPress={() => navigation.navigate("Signup")}
            >
              <ThemedText style={[styles.authButtonText, { color: theme.text }]}>Sign Up</ThemedText>
            </Pressable>
          </View>
        </View>

        <View style={styles.aboutSection}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            About
          </ThemedText>
          <View style={[styles.aboutCard, { backgroundColor: theme.backgroundDefault }]}>
            <View style={styles.aboutRow}>
              <ThemedText style={{ color: theme.textSecondary }}>Version</ThemedText>
              <ThemedText>1.0.0</ThemedText>
            </View>
            <View style={[styles.aboutDivider, { backgroundColor: theme.border }]} />
            <View style={styles.aboutRow}>
              <ThemedText style={{ color: theme.textSecondary }}>Build</ThemedText>
              <ThemedText>2024.12</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
            AWS Challenge Learning App
          </ThemedText>
          <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
            Not affiliated with Amazon Web Services
          </ThemedText>
        </View>
      </ScreenScrollView>
    );
  }

  return (
    <ScreenScrollView>
      <View style={[styles.profileHeader, { backgroundColor: theme.backgroundDefault }]}>
        <View style={[styles.avatarContainer, { backgroundColor: AWSColors.primary }]}>
          <Feather name="user" size={40} color="#FFFFFF" />
        </View>
        <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
          {user.name}
        </ThemedText>
        <ThemedText style={[styles.profileSubtitle, { color: theme.textSecondary }]}>
          {user.email}
        </ThemedText>
      </View>

      <View style={styles.statsContainer}>
        <StatCard
          icon="check-circle"
          value={completedDays}
          label="Days Complete"
          color={AWSColors.success}
        />
        <StatCard
          icon="trending-up"
          value={progress.currentStreak}
          label="Day Streak"
          color={AWSColors.primary}
        />
        <StatCard
          icon="award"
          value={`${quizAverage}%`}
          label="Quiz Average"
          color={AWSColors.accent}
        />
      </View>

      <View style={styles.progressSection}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Overall Progress
        </ThemedText>
        <View style={[styles.progressCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.progressHeader}>
            <ThemedText style={{ color: theme.textSecondary }}>
              {completedDays} of 30 days
            </ThemedText>
            <ThemedText style={[styles.progressPercent, { color: AWSColors.primary }]}>
              {percentage}%
            </ThemedText>
          </View>
          <View style={[styles.progressBar, { backgroundColor: theme.backgroundTertiary }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: AWSColors.primary,
                  width: `${percentage}%`,
                },
              ]}
            />
          </View>
          <View style={styles.progressMilestones}>
            <View style={styles.milestone}>
              <Feather
                name="check-circle"
                size={16}
                color={completedDays >= 7 ? AWSColors.success : theme.textSecondary}
              />
              <ThemedText
                style={[
                  styles.milestoneText,
                  { color: completedDays >= 7 ? AWSColors.success : theme.textSecondary },
                ]}
              >
                Week 1
              </ThemedText>
            </View>
            <View style={styles.milestone}>
              <Feather
                name="check-circle"
                size={16}
                color={completedDays >= 14 ? AWSColors.success : theme.textSecondary}
              />
              <ThemedText
                style={[
                  styles.milestoneText,
                  { color: completedDays >= 14 ? AWSColors.success : theme.textSecondary },
                ]}
              >
                Week 2
              </ThemedText>
            </View>
            <View style={styles.milestone}>
              <Feather
                name="check-circle"
                size={16}
                color={completedDays >= 21 ? AWSColors.success : theme.textSecondary}
              />
              <ThemedText
                style={[
                  styles.milestoneText,
                  { color: completedDays >= 21 ? AWSColors.success : theme.textSecondary },
                ]}
              >
                Week 3
              </ThemedText>
            </View>
            <View style={styles.milestone}>
              <Feather
                name="check-circle"
                size={16}
                color={completedDays >= 30 ? AWSColors.success : theme.textSecondary}
              />
              <ThemedText
                style={[
                  styles.milestoneText,
                  { color: completedDays >= 30 ? AWSColors.success : theme.textSecondary },
                ]}
              >
                Complete
              </ThemedText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.settingsSection}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Settings
        </ThemedText>
        <View style={[styles.settingsCard, { backgroundColor: theme.backgroundDefault }]}>
          <SettingsRow
            icon="log-out"
            title="Log Out"
            subtitle="Sign out of your account"
            onPress={logout}
          />
          <View style={[styles.settingsDivider, { backgroundColor: theme.border }]} />
          <SettingsRow
            icon="bell"
            title="Daily Reminders"
            subtitle="Get notified to continue learning"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={handleNotificationToggle}
                trackColor={{ false: theme.backgroundTertiary, true: AWSColors.primary + "80" }}
                thumbColor={notificationsEnabled ? AWSColors.primary : theme.backgroundSecondary}
              />
            }
          />
          <View style={[styles.settingsDivider, { backgroundColor: theme.border }]} />
          <SettingsRow
            icon="shield"
            title="Privacy Policy"
            subtitle="View AWS privacy information"
            onPress={handlePrivacyPolicy}
          />
          <View style={[styles.settingsDivider, { backgroundColor: theme.border }]} />
          <SettingsRow
            icon="trash-2"
            title="Clear All Progress"
            subtitle="Reset your learning data"
            onPress={handleClearProgress}
            danger
          />
        </View>
      </View>

      <View style={styles.aboutSection}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          About
        </ThemedText>
        <View style={[styles.aboutCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.aboutRow}>
            <ThemedText style={{ color: theme.textSecondary }}>Version</ThemedText>
            <ThemedText>1.0.0</ThemedText>
          </View>
          <View style={[styles.aboutDivider, { backgroundColor: theme.border }]} />
          <View style={styles.aboutRow}>
            <ThemedText style={{ color: theme.textSecondary }}>Build</ThemedText>
            <ThemedText>2024.12</ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
          AWS Challenge Learning App
        </ThemedText>
        <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
          Not affiliated with Amazon Web Services
        </ThemedText>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  profileSubtitle: {
    marginTop: Spacing.xs,
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  statValue: {
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: 11,
    textAlign: "center",
  },
  progressSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  progressCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  progressPercent: {
    fontWeight: "600",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: Spacing.lg,
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressMilestones: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  milestone: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  milestoneText: {
    fontSize: 12,
  },
  settingsSection: {
    marginBottom: Spacing.lg,
  },
  settingsCard: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
  settingsIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  settingsContent: {
    flex: 1,
  },
  settingsTitle: {
    fontSize: 15,
    fontWeight: "500",
  },
  settingsSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  settingsDivider: {
    height: 1,
    marginLeft: Spacing.lg + 36 + Spacing.md,
  },
  aboutSection: {
    marginBottom: Spacing.lg,
  },
  aboutCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aboutDivider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  footer: {
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },
  footerText: {
    fontSize: 12,
    marginBottom: Spacing.xs,
  },
  authButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
    width: '100%',
    paddingHorizontal: Spacing.lg,
  },
  authButton: {
    flex: 1,
    height: 48,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
    fontSize: 16,
  },
});
