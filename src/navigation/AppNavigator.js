import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import FormsScreen from '../screens/FormsScreen';
import BloodSugarScreen from '../screens/BloodSugarScreen';
import PhysicalActivityScreen from '../screens/PhysicalActivityScreen';
import NutritionFormScreen from '../screens/NutritionFormScreen';
import FoodAddScreen from '../screens/FoodAddScreen';
import DailyGoalsScreen from '../screens/DailyGoalsScreen';
import ContentListScreen from '../screens/ContentListScreen';
import EducationScreen from '../screens/EducationScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import SSScreen from '../screens/SSSScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SurveyScreen from '../screens/SurveyScreen';
import WhatsAppEmergencyScreen from '../screens/WhatsAppEmergencyScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F8FAFC' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Forms" component={FormsScreen} />
        <Stack.Screen name="BloodSugar" component={BloodSugarScreen} />
        <Stack.Screen name="PhysicalActivity" component={PhysicalActivityScreen} />
        <Stack.Screen name="NutritionForm" component={NutritionFormScreen} />
        <Stack.Screen name="FoodAdd" component={FoodAddScreen} />
        <Stack.Screen name="DailyGoals" component={DailyGoalsScreen} />
        <Stack.Screen name="ContentList" component={ContentListScreen} />
        <Stack.Screen name="Education" component={EducationScreen} />
        <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
        <Stack.Screen name="SSS" component={SSScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Survey" component={SurveyScreen} />
        <Stack.Screen name="WhatsAppEmergency" component={WhatsAppEmergencyScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
