import React from "react";
import { StyleSheet, View, Pressable, Linking, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, AWSColors } from "@/constants/theme";

interface Resource {
  title: string;
  description: string;
  url: string;
  icon: keyof typeof Feather.glyphMap;
}

interface ResourceCategory {
  title: string;
  icon: keyof typeof Feather.glyphMap;
  resources: Resource[];
}

const resourceCategories: ResourceCategory[] = [
  {
    title: "AWS Documentation",
    icon: "file-text",
    resources: [
      {
        title: "AWS Documentation Home",
        description: "Official AWS service documentation and guides",
        url: "https://docs.aws.amazon.com/",
        icon: "book",
      },
      {
        title: "AWS Well-Architected",
        description: "Best practices for building reliable systems",
        url: "https://aws.amazon.com/architecture/well-architected/",
        icon: "layers",
      },
      {
        title: "AWS Whitepapers",
        description: "In-depth technical content from AWS experts",
        url: "https://aws.amazon.com/whitepapers/",
        icon: "file",
      },
    ],
  },
  {
    title: "Practice Labs",
    icon: "terminal",
    resources: [
      {
        title: "AWS Skill Builder",
        description: "Free digital courses and learning paths",
        url: "https://explore.skillbuilder.aws/",
        icon: "award",
      },
      {
        title: "AWS Workshops",
        description: "Hands-on workshops for various services",
        url: "https://workshops.aws/",
        icon: "code",
      },
      {
        title: "AWS Free Tier",
        description: "Explore AWS services at no cost",
        url: "https://aws.amazon.com/free/",
        icon: "gift",
      },
    ],
  },
  {
    title: "Community & Forums",
    icon: "users",
    resources: [
      {
        title: "AWS re:Post",
        description: "Community-driven Q&A service",
        url: "https://repost.aws/",
        icon: "message-circle",
      },
      {
        title: "AWS Blog",
        description: "Latest news and updates from AWS",
        url: "https://aws.amazon.com/blogs/aws/",
        icon: "rss",
      },
      {
        title: "AWS Events",
        description: "Webinars, summits, and re:Invent",
        url: "https://aws.amazon.com/events/",
        icon: "calendar",
      },
    ],
  },
  {
    title: "Certification Prep",
    icon: "award",
    resources: [
      {
        title: "AWS Certification",
        description: "Official certification overview and paths",
        url: "https://aws.amazon.com/certification/",
        icon: "check-circle",
      },
      {
        title: "Exam Prep Resources",
        description: "Study guides and practice exams",
        url: "https://aws.amazon.com/certification/certification-prep/",
        icon: "clipboard",
      },
      {
        title: "Cloud Practitioner Guide",
        description: "Foundational certification exam guide",
        url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
        icon: "cloud",
      },
    ],
  },
];

function ResourceCard({ resource }: { resource: Resource }) {
  const { theme } = useTheme();

  const handlePress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (Platform.OS === "web") {
      window.open(resource.url, "_blank");
    } else {
      await Linking.openURL(resource.url);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.resourceCard,
        {
          backgroundColor: theme.backgroundSecondary,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={[styles.resourceIcon, { backgroundColor: AWSColors.accent + "20" }]}>
        <Feather name={resource.icon} size={20} color={AWSColors.accent} />
      </View>
      <View style={styles.resourceContent}>
        <ThemedText type="h4">{resource.title}</ThemedText>
        <ThemedText style={[styles.resourceDescription, { color: theme.textSecondary }]}>
          {resource.description}
        </ThemedText>
      </View>
      <Feather name="external-link" size={18} color={theme.textSecondary} />
    </Pressable>
  );
}

function CategorySection({ category }: { category: ResourceCategory }) {
  const { theme } = useTheme();

  return (
    <View style={styles.categorySection}>
      <View style={styles.categoryHeader}>
        <View style={[styles.categoryIcon, { backgroundColor: AWSColors.primary + "20" }]}>
          <Feather name={category.icon} size={18} color={AWSColors.primary} />
        </View>
        <ThemedText
          type="h3"
          lightColor={AWSColors.secondary}
          darkColor="#FFFFFF"
        >
          {category.title}
        </ThemedText>
      </View>
      <View style={[styles.categoryContent, { backgroundColor: theme.backgroundDefault }]}>
        {category.resources.map((resource, index) => (
          <View key={index}>
            <ResourceCard resource={resource} />
            {index < category.resources.length - 1 && (
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

export default function ResourcesScreen() {
  const { theme } = useTheme();

  return (
    <ScreenScrollView>
      <View style={[styles.headerCard, { backgroundColor: theme.backgroundDefault }]}>
        <View style={[styles.headerIconContainer, { backgroundColor: AWSColors.accent + "20" }]}>
          <Feather name="book-open" size={28} color={AWSColors.accent} />
        </View>
        <ThemedText
          type="h2"
          style={styles.headerTitle}
          lightColor={AWSColors.secondary}
          darkColor="#FFFFFF"
        >
          Learning Resources
        </ThemedText>
        <ThemedText style={[styles.headerDescription, { color: theme.textSecondary }]}>
          Curated collection of official AWS documentation, tutorials, and community resources to support your learning journey.
        </ThemedText>
      </View>

      {resourceCategories.map((category, index) => (
        <CategorySection key={index} category={category} />
      ))}

      <View style={styles.footer}>
        <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
          All resources link to official AWS content
        </ThemedText>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    alignItems: "center",
  },
  headerIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  headerTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  headerDescription: {
    textAlign: "center",
    lineHeight: 22,
  },
  categorySection: {
    marginBottom: Spacing.lg,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },
  categoryContent: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  resourceCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
  resourceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  resourceContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
  resourceDescription: {
    fontSize: 13,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginLeft: Spacing.lg + 40 + Spacing.md,
  },
  footer: {
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },
  footerText: {
    fontSize: 12,
  },
});
