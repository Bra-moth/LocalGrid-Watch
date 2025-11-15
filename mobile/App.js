import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import ReportScreen from './src/screens/ReportScreen';
import EducationScreen from './src/screens/EducationScreen';
import ReportDetailScreen from './src/screens/ReportDetailScreen';

// Services
import { initializeFirebase } from './src/services/firebase';
import { requestPermissions } from './src/services/notifications';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

function AlertsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="AlertsList" 
        component={AlertsScreen}
        options={{ title: 'Load Reduction Alerts' }}
      />
      <Stack.Screen 
        name="AlertDetail" 
        component={ReportDetailScreen}
        options={{ title: 'Alert Details' }}
      />
    </Stack.Navigator>
  );
}

function ReportStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ReportForm" 
        component={ReportScreen}
        options={{ title: 'Report Issue' }}
      />
      <Stack.Screen 
        name="ReportDetail" 
        component={ReportDetailScreen}
        options={{ title: 'Report Details' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function initialize() {
      try {
        await initializeFirebase();
        await requestPermissions();
        setIsReady(true);
      } catch (error) {
        console.error('Initialization error:', error);
        setIsReady(true); // Continue anyway
      }
    }
    initialize();
  }, []);

  if (!isReady) {
    return null; // Could add a loading screen here
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Home') {
                iconName = 'home';
              } else if (route.name === 'Alerts') {
                iconName = 'notifications';
              } else if (route.name === 'Report') {
                iconName = 'report-problem';
              } else if (route.name === 'Education') {
                iconName = 'school';
              }

              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#1a237e',
            tabBarInactiveTintColor: 'gray',
            headerStyle: {
              backgroundColor: '#1a237e',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'LocalGrid Watch' }}
          />
          <Tab.Screen 
            name="Alerts" 
            component={AlertsStack}
            options={{ headerShown: false }}
          />
          <Tab.Screen 
            name="Report" 
            component={ReportStack}
            options={{ headerShown: false }}
          />
          <Tab.Screen 
            name="Education" 
            component={EducationScreen}
            options={{ title: 'Learn More' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

