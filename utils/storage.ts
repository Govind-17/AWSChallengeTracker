import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  PROGRESS: "@aws_challenge_progress",
  NOTES: "@aws_challenge_notes",
  QUIZ_SCORES: "@aws_challenge_quiz_scores",
  BOOKMARKS: "@aws_challenge_bookmarks",
};

export interface ProgressData {
  completedDays: number[];
  currentStreak: number;
  lastCompletedDate: string | null;
}

export interface NotesData {
  [dayId: number]: {
    content: string;
    lastSaved: string;
  };
}

export interface QuizScoreData {
  [dayId: number]: {
    score: number;
    total: number;
    completedAt: string;
  };
}

export interface BookmarksData {
  bookmarkedDays: number[];
}

const defaultProgress: ProgressData = {
  completedDays: [],
  currentStreak: 0,
  lastCompletedDate: null,
};

const defaultNotes: NotesData = {};
const defaultQuizScores: QuizScoreData = {};
const defaultBookmarks: BookmarksData = { bookmarkedDays: [] };

export const getProgress = async (): Promise<ProgressData> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.PROGRESS);
    return data ? JSON.parse(data) : defaultProgress;
  } catch (error) {
    console.error("Error getting progress:", error);
    return defaultProgress;
  }
};

export const saveProgress = async (progress: ProgressData): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error("Error saving progress:", error);
  }
};

export const toggleDayCompletion = async (dayId: number): Promise<ProgressData> => {
  const progress = await getProgress();
  const isCompleted = progress.completedDays.includes(dayId);
  
  if (isCompleted) {
    progress.completedDays = progress.completedDays.filter((id) => id !== dayId);
  } else {
    progress.completedDays.push(dayId);
    progress.completedDays.sort((a, b) => a - b);
    
    const today = new Date().toDateString();
    const lastDate = progress.lastCompletedDate;
    
    if (lastDate) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastDate === yesterday.toDateString()) {
        progress.currentStreak += 1;
      } else if (lastDate !== today) {
        progress.currentStreak = 1;
      }
    } else {
      progress.currentStreak = 1;
    }
    
    progress.lastCompletedDate = today;
  }
  
  await saveProgress(progress);
  return progress;
};

export const getNotes = async (): Promise<NotesData> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
    return data ? JSON.parse(data) : defaultNotes;
  } catch (error) {
    console.error("Error getting notes:", error);
    return defaultNotes;
  }
};

export const saveNote = async (dayId: number, content: string): Promise<void> => {
  try {
    const notes = await getNotes();
    notes[dayId] = {
      content,
      lastSaved: new Date().toISOString(),
    };
    await AsyncStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving note:", error);
  }
};

export const getQuizScores = async (): Promise<QuizScoreData> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.QUIZ_SCORES);
    return data ? JSON.parse(data) : defaultQuizScores;
  } catch (error) {
    console.error("Error getting quiz scores:", error);
    return defaultQuizScores;
  }
};

export const saveQuizScore = async (
  dayId: number,
  score: number,
  total: number
): Promise<void> => {
  try {
    const scores = await getQuizScores();
    scores[dayId] = {
      score,
      total,
      completedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(scores));
  } catch (error) {
    console.error("Error saving quiz score:", error);
  }
};

export const getBookmarks = async (): Promise<BookmarksData> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    return data ? JSON.parse(data) : defaultBookmarks;
  } catch (error) {
    console.error("Error getting bookmarks:", error);
    return defaultBookmarks;
  }
};

export const toggleBookmark = async (dayId: number): Promise<BookmarksData> => {
  try {
    const bookmarks = await getBookmarks();
    const isBookmarked = bookmarks.bookmarkedDays.includes(dayId);
    
    if (isBookmarked) {
      bookmarks.bookmarkedDays = bookmarks.bookmarkedDays.filter((id) => id !== dayId);
    } else {
      bookmarks.bookmarkedDays.push(dayId);
    }
    
    await AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    return bookmarks;
  } catch (error) {
    console.error("Error toggling bookmark:", error);
    return defaultBookmarks;
  }
};

export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.PROGRESS,
      STORAGE_KEYS.NOTES,
      STORAGE_KEYS.QUIZ_SCORES,
      STORAGE_KEYS.BOOKMARKS,
    ]);
  } catch (error) {
    console.error("Error clearing data:", error);
  }
};

export const calculateQuizAverage = async (): Promise<number> => {
  const scores = await getQuizScores();
  const scoreEntries = Object.values(scores);
  
  if (scoreEntries.length === 0) return 0;
  
  const totalPercentage = scoreEntries.reduce((acc, entry) => {
    return acc + (entry.score / entry.total) * 100;
  }, 0);
  
  return Math.round(totalPercentage / scoreEntries.length);
};
