import React, { useEffect, useState, useCallback } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, AWSColors } from "@/constants/theme";
import { DashboardStackParamList } from "@/navigation/DashboardStackNavigator";
import { curriculum, weeks, getDayContent } from "@/data/curriculum";
import { getProgress, ProgressData } from "@/utils/storage";

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<DashboardStackParamList, "Dashboard">;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function ProgressCard({ progress }: { progress: ProgressData }) {
  const { theme } = useTheme();
  const completedCount = progress.completedDays.length;
  const totalDays = 30;
  const percentage = Math.round((completedCount / totalDays) * 100);

  return (
    <View
      style={[
        styles.progressCard,
        { backgroundColor: theme.backgroundDefault },
      ]}
    >
      <View style={styles.progressHeader}>
        <View style={styles.progressCircle}>
          <View
            style={[
              styles.progressCircleInner,
              { borderColor: AWSColors.primary },
            ]}
          >
            <ThemedText style={styles.progressCount}>
              {completedCount}
            </ThemedText>
            <ThemedText
              style={[styles.progressTotal, { color: theme.textSecondary }]}
            >
              / {totalDays}
            </ThemedText>
          </View>
        </View>
        <View style={styles.progressInfo}>
          <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
            {percentage}% Complete
          </ThemedText>
          <View style={styles.streakContainer}>
            <Feather name="trending-up" size={16} color={AWSColors.primary} />
            <ThemedText
              style={[styles.streakText, { color: theme.textSecondary }]}
            >
              {progress.currentStreak} day streak
            </ThemedText>
          </View>
        </View>
      </View>
      <View
        style={[
          styles.progressBar,
          { backgroundColor: theme.backgroundTertiary },
        ]}
      >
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
    </View>
  );
}

function WeekAccordion({
  week,
  completedDays,
  onDayPress,
}: {
  week: { id: number; title: string; days: number[] };
  completedDays: number[];
  onDayPress: (dayId: number) => void;
}) {
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(week.id === 1);
  const rotation = useSharedValue(week.id === 1 ? 180 : 0);
  const height = useSharedValue(week.id === 1 ? 1 : 0);

  const weekCompletedCount = week.days.filter((d) =>
    completedDays.includes(d),
  ).length;
  const weekProgress = (weekCompletedCount / week.days.length) * 100;

  const toggleAccordion = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsExpanded(!isExpanded);
    rotation.value = withSpring(isExpanded ? 0 : 180, { damping: 15 });
    height.value = withTiming(isExpanded ? 0 : 1, { duration: 300 });
  };

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: height.value,
    maxHeight: height.value === 0 ? 0 : undefined,
  }));

  return (
    <View
      style={[
        styles.accordionContainer,
        { backgroundColor: theme.backgroundDefault },
      ]}
    >
      <Pressable
        onPress={toggleAccordion}
        style={({ pressed }) => [
          styles.accordionHeader,
          { opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <View style={styles.accordionHeaderLeft}>
          <ThemedText type="h4" style={{ color: AWSColors.secondary }}>
            {week.title}
          </ThemedText>
          <View style={styles.weekProgressRow}>
            <ThemedText
              style={[styles.weekProgressText, { color: theme.textSecondary }]}
            >
              {weekCompletedCount}/{week.days.length} completed
            </ThemedText>
            <View
              style={[
                styles.miniProgressBar,
                { backgroundColor: theme.backgroundTertiary },
              ]}
            >
              <View
                style={[
                  styles.miniProgressFill,
                  {
                    backgroundColor: AWSColors.success,
                    width: `${weekProgress}%`,
                  },
                ]}
              />
            </View>
          </View>
        </View>
        <Animated.View style={chevronStyle}>
          <Feather name="chevron-down" size={24} color={theme.textSecondary} />
        </Animated.View>
      </Pressable>

      <Animated.View style={[styles.accordionContent, contentStyle]}>
        {isExpanded &&
          week.days.map((dayId) => {
            const dayContent = getDayContent(dayId);
            const isCompleted = completedDays.includes(dayId);

            return (
              <DayCard
                key={dayId}
                dayId={dayId}
                title={dayContent?.title || ""}
                isCompleted={isCompleted}
                onPress={() => onDayPress(dayId)}
              />
            );
          })}
      </Animated.View>
    </View>
  );
}

function DayCard({
  dayId,
  title,
  isCompleted,
  onPress,
}: {
  dayId: number;
  title: string;
  isCompleted: boolean;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  return (
    <AnimatedPressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.dayCard,
        { backgroundColor: theme.backgroundSecondary },
        animatedStyle,
      ]}
    >
      <View style={styles.dayCardLeft}>
        <View
          style={[
            styles.dayNumber,
            {
              backgroundColor: isCompleted
                ? AWSColors.success
                : AWSColors.accent,
            },
          ]}
        >
          {isCompleted ? (
            <Feather name="check" size={14} color="#FFFFFF" />
          ) : (
            <ThemedText style={styles.dayNumberText}>{dayId}</ThemedText>
          )}
        </View>
        <ThemedText style={styles.dayTitle} numberOfLines={1}>
          {title}
        </ThemedText>
      </View>
      <Feather name="chevron-right" size={20} color={theme.textSecondary} />
    </AnimatedPressable>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const [progress, setProgress] = useState<ProgressData>({
    completedDays: [],
    currentStreak: 0,
    lastCompletedDate: null,
  });

  const loadProgress = useCallback(async () => {
    const data = await getProgress();
    setProgress(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [loadProgress]),
  );

  const handleDayPress = (dayId: number) => {
    navigation.navigate("DayDetail", { dayId });
  };

  return (
    <ScreenScrollView>
      <ProgressCard progress={progress} />

      {weeks.map((week) => (
        <WeekAccordion
          key={week.id}
          week={week}
          completedDays={progress.completedDays}
          onDayPress={handleDayPress}
        />
      ))}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  progressCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  progressCircle: {
    marginRight: Spacing.lg,
  },
  progressCircleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  progressCount: {
    fontSize: 28,
    fontWeight: "700",
    color: AWSColors.primary,
  },
  progressTotal: {
    fontSize: 14,
    marginTop: -4,
  },
  progressInfo: {
    flex: 1,
  },
  streakContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  streakText: {
    marginLeft: Spacing.xs,
    fontSize: 14,
  },
  progressBar: {
    height: 8,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  accordionContainer: {
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  accordionHeaderLeft: {
    flex: 1,
    marginRight: Spacing.md,
  },
  weekProgressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  weekProgressText: {
    fontSize: 13,
    marginRight: Spacing.sm,
  },
  miniProgressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  miniProgressFill: {
    height: "100%",
    borderRadius: 2,
  },
  accordionContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  dayCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    minHeight: Spacing.dayCardHeight,
  },
  dayCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dayNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  dayNumberText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  dayTitle: {
    flex: 1,
    fontSize: 15,
  },
});