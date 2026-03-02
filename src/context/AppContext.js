import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  MOCK_ACTIVITIES,
  MOCK_BLOOD_SUGAR,
  MOCK_FOODS,
  MOCK_EXERCISES,
} from '../constants/mockData';
import { THEMES } from '../constants/theme';

const AppContext = createContext();

const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Egzersiz Hatırlatması', body: 'Bugün egzersiz yapmayı unutmayın!', time: '09:00', read: true },
  { id: '2', title: 'Kan Şekeri Ölçümü', body: 'Sabah ölçümünüzü yapmayı unutmayın.', time: '08:30', read: true },
  { id: '3', title: 'Yeni İçerik', body: 'Yeni egzersiz videoları yüklendi.', time: 'Dün 14:22', read: false },
];

export function AppProvider({ children }) {
  const [themeKey, setThemeKey] = useState('default');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName, setUserName] = useState('Samet KARAHAN');
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);
  const [bloodSugarRecords, setBloodSugarRecords] = useState(MOCK_BLOOD_SUGAR);
  const [nutritionEntries, setNutritionEntries] = useState([]);
  const [completedExercises, setCompletedExercises] = useState(MOCK_EXERCISES);
  const [totalCalories, setTotalCalories] = useState(80.5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [notificationSettings, setNotificationSettings] = useState({
    exerciseReminder: true,
    bloodSugarReminder: true,
    nutritionTips: false,
  });

  const addActivity = useCallback((activity) => {
    setActivities((prev) => [...prev, { ...activity, id: String(Date.now()) }]);
  }, []);

  const deleteActivity = useCallback((id) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const addBloodSugar = useCallback((record) => {
    setBloodSugarRecords((prev) => [{ ...record, id: String(Date.now()) }, ...prev]);
  }, []);

  const deleteBloodSugar = useCallback((id) => {
    setBloodSugarRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const addNutritionEntry = useCallback((entry, calories) => {
    setNutritionEntries((prev) => [...prev, entry]);
    setTotalCalories((prev) => Math.round((prev + calories) * 100) / 100);
  }, []);

  const getFoodById = useCallback((id) => {
    return MOCK_FOODS.find((f) => f.id === id);
  }, []);

  const setLoadingState = useCallback((val) => setLoading(val), []);
  const setErrorMessage = useCallback((msg) => setError(msg), []);

  const value = {
    theme: THEMES[themeKey] || THEMES.default,
    themeKey,
    setThemeKey,
    isLoggedIn,
    setIsLoggedIn,
    userName,
    setUserName,
    activities,
    bloodSugarRecords,
    nutritionEntries,
    completedExercises,
    totalCalories,
    loading,
    error,
    notifications,
    notificationSettings,
    setNotificationSettings,
    addActivity,
    deleteActivity,
    addBloodSugar,
    deleteBloodSugar,
    addNutritionEntry,
    getFoodById,
    setLoadingState,
    setErrorMessage,
    foods: MOCK_FOODS,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
