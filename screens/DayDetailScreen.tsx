import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  TextInput,
  Linking,
  Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp, useFocusEffect } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, AWSColors } from "@/constants/theme";
import { DashboardStackParamList } from "@/navigation/DashboardStackNavigator";
import { getDayContent, DayContent, QuizQuestion } from "@/data/curriculum";
import {
  getProgress,
  toggleDayCompletion,
  getNotes,
  saveNote,
  saveQuizScore,
  getQuizScores,
  toggleBookmark,
  getBookmarks,
} from "@/utils/storage";

type DayDetailScreenProps = {
  navigation: NativeStackNavigationProp<DashboardStackParamList, "DayDetail">;
  route: RouteProp<DashboardStackParamList, "DayDetail">;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function ConceptCard({
  title,
  content,
  isExpanded,
  onToggle,
}: {
  title: string;
  content: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onToggle}
      style={[styles.conceptCard, { backgroundColor: theme.backgroundSecondary }]}
    >
      <View style={styles.conceptHeader}>
        <View style={[styles.conceptIndicator, { backgroundColor: AWSColors.accent }]} />
        <ThemedText type="h4" style={styles.conceptTitle}>
          {title}
        </ThemedText>
        <Feather
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={theme.textSecondary}
        />
      </View>
      {isExpanded && (
        <ThemedText style={[styles.conceptContent, { color: theme.textSecondary }]}>
          {content}
        </ThemedText>
      )}
    </Pressable>
  );
}

function QuizSection({
  questions,
  dayId,
  onComplete,
}: {
  questions: QuizQuestion[];
  dayId: number;
  onComplete: (score: number, total: number) => void;
}) {
  const { theme } = useTheme();
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers({ ...answers, [questionId]: optionIndex });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < questions.length) {
      return;
    }
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSubmitted(true);
    setShowResults(true);
    
    const score = questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    
    await saveQuizScore(dayId, score, questions.length);
    onComplete(score, questions.length);
  };

  const score = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <View style={styles.quizSection}>
      <View style={styles.sectionHeader}>
        <Feather name="check-circle" size={20} color={AWSColors.accent} />
        <ThemedText type="h3" style={styles.sectionTitle}>
          Test Your Knowledge
        </ThemedText>
      </View>

      {showResults && (
        <View
          style={[
            styles.resultBanner,
            {
              backgroundColor:
                score === questions.length
                  ? AWSColors.success + "20"
                  : score >= questions.length / 2
                  ? AWSColors.primary + "20"
                  : AWSColors.error + "20",
            },
          ]}
        >
          <Feather
            name={score === questions.length ? "award" : "bar-chart-2"}
            size={20}
            color={
              score === questions.length
                ? AWSColors.success
                : score >= questions.length / 2
                ? AWSColors.primary
                : AWSColors.error
            }
          />
          <ThemedText style={styles.resultText}>
            You scored {score} out of {questions.length}!
          </ThemedText>
        </View>
      )}

      {questions.map((question, qIndex) => (
        <View
          key={question.id}
          style={[styles.questionCard, { backgroundColor: theme.backgroundSecondary }]}
        >
          <ThemedText style={styles.questionText}>
            {qIndex + 1}. {question.question}
          </ThemedText>
          
          {question.options.map((option, oIndex) => {
            const isSelected = answers[question.id] === oIndex;
            const isCorrect = question.correctIndex === oIndex;
            const showCorrectness = submitted && isSelected;
            
            let optionStyle = { backgroundColor: theme.backgroundDefault };
            if (submitted) {
              if (isCorrect) {
                optionStyle = { backgroundColor: AWSColors.success + "20" };
              } else if (isSelected && !isCorrect) {
                optionStyle = { backgroundColor: AWSColors.error + "20" };
              }
            } else if (isSelected) {
              optionStyle = { backgroundColor: AWSColors.accent + "20" };
            }

            return (
              <Pressable
                key={oIndex}
                onPress={() => handleSelectAnswer(question.id, oIndex)}
                style={[styles.optionButton, optionStyle]}
                disabled={submitted}
              >
                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: isSelected ? AWSColors.accent : theme.border,
                    },
                  ]}
                >
                  {isSelected && (
                    <View
                      style={[
                        styles.radioInner,
                        {
                          backgroundColor: submitted
                            ? isCorrect
                              ? AWSColors.success
                              : AWSColors.error
                            : AWSColors.accent,
                        },
                      ]}
                    />
                  )}
                </View>
                <ThemedText style={styles.optionText}>{option}</ThemedText>
                {submitted && isCorrect && (
                  <Feather name="check" size={18} color={AWSColors.success} />
                )}
              </Pressable>
            );
          })}
          
          {submitted && (
            <View style={[styles.explanationBox, { backgroundColor: theme.backgroundDefault }]}>
              <Feather name="info" size={16} color={AWSColors.accent} />
              <ThemedText style={[styles.explanationText, { color: theme.textSecondary }]}>
                {question.explanation}
              </ThemedText>
            </View>
          )}
        </View>
      ))}

      {!submitted && (
        <Pressable
          onPress={handleSubmit}
          disabled={Object.keys(answers).length < questions.length}
          style={({ pressed }) => [
            styles.submitButton,
            {
              backgroundColor:
                Object.keys(answers).length < questions.length
                  ? theme.backgroundTertiary
                  : AWSColors.primary,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <ThemedText style={styles.submitButtonText}>Submit Answers</ThemedText>
        </Pressable>
      )}
    </View>
  );
}

function NotesSection({
  dayId,
  initialNote,
  onSave,
}: {
  dayId: number;
  initialNote: string;
  onSave: (note: string) => void;
}) {
  const { theme, isDark } = useTheme();
  const [note, setNote] = useState(initialNote);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  const handleNoteChange = (text: string) => {
    setNote(text);
    setIsSaving(true);

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      await saveNote(dayId, text);
      setIsSaving(false);
      setLastSaved(new Date());
      onSave(text);
    }, 500);
  };

  const formatLastSaved = () => {
    if (!lastSaved) return "";
    return `Saved ${lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  };

  return (
    <View style={styles.notesSection}>
      <View style={styles.sectionHeader}>
        <Feather name="edit-3" size={20} color={AWSColors.accent} />
        <ThemedText type="h3" style={styles.sectionTitle}>
          My Notes
        </ThemedText>
      </View>
      
      <View style={[styles.notesCard, { backgroundColor: theme.backgroundSecondary }]}>
        <TextInput
          style={[
            styles.notesInput,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
            },
          ]}
          value={note}
          onChangeText={handleNoteChange}
          placeholder="Write your notes here..."
          placeholderTextColor={theme.textSecondary}
          multiline
          textAlignVertical="top"
        />
        <View style={styles.notesFooter}>
          <ThemedText style={[styles.charCount, { color: theme.textSecondary }]}>
            {note.length} characters
          </ThemedText>
          <ThemedText style={[styles.savedStatus, { color: theme.textSecondary }]}>
            {isSaving ? "Saving..." : formatLastSaved()}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

export default function DayDetailScreen({ navigation, route }: DayDetailScreenProps) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { dayId } = route.params;
  
  const [dayContent, setDayContent] = useState<DayContent | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [expandedConcepts, setExpandedConcepts] = useState<{ [key: number]: boolean }>({});
  const [note, setNote] = useState("");
  const [quizScore, setQuizScore] = useState<{ score: number; total: number } | null>(null);

  const fabScale = useSharedValue(1);
  const fabAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fabScale.value }],
  }));

  useEffect(() => {
    const content = getDayContent(dayId);
    if (content) {
      setDayContent(content);
      navigation.setOptions({
        title: `Day ${dayId}`,
        headerRight: () => (
          <Pressable
            onPress={handleBookmarkToggle}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <Feather
              name={isBookmarked ? "bookmark" : "bookmark"}
              size={24}
              color={isBookmarked ? AWSColors.primary : theme.text}
            />
          </Pressable>
        ),
      });
    }
  }, [dayId, isBookmarked]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [dayId])
  );

  const loadData = async () => {
    const progress = await getProgress();
    setIsCompleted(progress.completedDays.includes(dayId));
    
    const notes = await getNotes();
    if (notes[dayId]) {
      setNote(notes[dayId].content);
    }
    
    const bookmarks = await getBookmarks();
    setIsBookmarked(bookmarks.bookmarkedDays.includes(dayId));
    
    const scores = await getQuizScores();
    if (scores[dayId]) {
      setQuizScore({ score: scores[dayId].score, total: scores[dayId].total });
    }
  };

  const handleBookmarkToggle = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const bookmarks = await toggleBookmark(dayId);
    setIsBookmarked(bookmarks.bookmarkedDays.includes(dayId));
  };

  const handleCompleteToggle = async () => {
    Haptics.notificationAsync(
      isCompleted
        ? Haptics.NotificationFeedbackType.Warning
        : Haptics.NotificationFeedbackType.Success
    );
    fabScale.value = withSpring(0.9, { damping: 10 }, () => {
      fabScale.value = withSpring(1, { damping: 10 });
    });
    
    const progress = await toggleDayCompletion(dayId);
    setIsCompleted(progress.completedDays.includes(dayId));
  };

  const handleResourcePress = async (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS === "web") {
      window.open(url, "_blank");
    } else {
      await Linking.openURL(url);
    }
  };

  const toggleConcept = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedConcepts({
      ...expandedConcepts,
      [index]: !expandedConcepts[index],
    });
  };

  const handleQuizComplete = (score: number, total: number) => {
    setQuizScore({ score, total });
  };

  if (!dayContent) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScreenKeyboardAwareScrollView
        contentContainerStyle={{ paddingBottom: tabBarHeight + Spacing.fabSize + Spacing["3xl"] }}
      >
        <View style={[styles.headerCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.dayBadge}>
            <ThemedText style={styles.dayBadgeText}>Day {dayId}</ThemedText>
          </View>
          <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
            {dayContent.title}
          </ThemedText>
          <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
            {dayContent.description}
          </ThemedText>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="target" size={20} color={AWSColors.accent} />
            <ThemedText type="h3" style={styles.sectionTitle}>
              Learning Objectives
            </ThemedText>
          </View>
          {dayContent.objectives.map((objective, index) => (
            <View key={index} style={styles.objectiveItem}>
              <Feather name="check-circle" size={18} color={AWSColors.success} />
              <ThemedText style={styles.objectiveText}>{objective}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="book-open" size={20} color={AWSColors.accent} />
            <ThemedText type="h3" style={styles.sectionTitle}>
              Key Concepts
            </ThemedText>
          </View>
          {dayContent.concepts.map((concept, index) => (
            <ConceptCard
              key={index}
              title={concept.title}
              content={concept.content}
              isExpanded={expandedConcepts[index] || false}
              onToggle={() => toggleConcept(index)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="external-link" size={20} color={AWSColors.accent} />
            <ThemedText type="h3" style={styles.sectionTitle}>
              Resources
            </ThemedText>
          </View>
          <View style={styles.resourcesContainer}>
            {dayContent.resources.map((resource, index) => (
              <Pressable
                key={index}
                onPress={() => handleResourcePress(resource.url)}
                style={({ pressed }) => [
                  styles.resourceChip,
                  { 
                    backgroundColor: theme.backgroundSecondary,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <ThemedText style={[styles.resourceText, { color: AWSColors.accent }]}>
                  {resource.title}
                </ThemedText>
                <Feather name="external-link" size={14} color={AWSColors.accent} />
              </Pressable>
            ))}
          </View>
        </View>

        {dayContent.quiz.length > 0 && (
          <QuizSection
            questions={dayContent.quiz}
            dayId={dayId}
            onComplete={handleQuizComplete}
          />
        )}

        <NotesSection
          dayId={dayId}
          initialNote={note}
          onSave={(newNote) => setNote(newNote)}
        />
      </ScreenKeyboardAwareScrollView>

      <AnimatedPressable
        onPress={handleCompleteToggle}
        style={[
          styles.fab,
          {
            backgroundColor: isCompleted ? AWSColors.success : AWSColors.primary,
            bottom: tabBarHeight + Spacing.lg,
          },
          fabAnimatedStyle,
        ]}
      >
        <Feather
          name={isCompleted ? "check" : "check"}
          size={28}
          color="#FFFFFF"
        />
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  dayBadge: {
    backgroundColor: AWSColors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
    marginBottom: Spacing.md,
  },
  dayBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  description: {
    marginTop: Spacing.sm,
    lineHeight: 22,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    marginLeft: Spacing.sm,
  },
  objectiveItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  objectiveText: {
    marginLeft: Spacing.sm,
    flex: 1,
    lineHeight: 22,
  },
  conceptCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  conceptHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  conceptIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: Spacing.md,
  },
  conceptTitle: {
    flex: 1,
  },
  conceptContent: {
    marginTop: Spacing.md,
    lineHeight: 22,
  },
  resourcesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  resourceChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  resourceText: {
    fontSize: 14,
    fontWeight: "500",
  },
  quizSection: {
    marginBottom: Spacing.xl,
  },
  resultBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  resultText: {
    fontSize: 16,
    fontWeight: "600",
  },
  questionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  questionText: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: Spacing.md,
    lineHeight: 22,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.sm,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
  },
  explanationBox: {
    flexDirection: "row",
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  explanationText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },
  submitButton: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  notesSection: {
    marginBottom: Spacing.xl,
  },
  notesCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
  },
  notesInput: {
    minHeight: 150,
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    fontSize: 15,
    lineHeight: 22,
  },
  notesFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  charCount: {
    fontSize: 12,
  },
  savedStatus: {
    fontSize: 12,
  },
  fab: {
    position: "absolute",
    right: Spacing.xl,
    width: Spacing.fabSize,
    height: Spacing.fabSize,
    borderRadius: Spacing.fabSize / 2,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
});
