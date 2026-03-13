import React, { useRef, useEffect } from 'react';
import { Alert, NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert as RNAlert, Text, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AgentFlyout from './src/components/AgentFlyout';
import { useAppStore } from './src/store/appStore';

const Tab = createBottomTabNavigator();

export default function App() {
  const navRef = useRef<NavigationContainerRef<any>>(null);
  const currentScreen = useAppStore(s => s.currentScreen);
  const pendingAlert = useAppStore(s => s.pendingAlert);
  const setPendingAlert = useAppStore(s => s.setPendingAlert);

  useEffect(() => {
    if (navRef.current) {
      navRef.current.navigate(
        currentScreen.charAt(0).toUpperCase() + currentScreen.slice(1),
      );
    }
  }, [currentScreen]);

  useEffect(() => {
    if (pendingAlert) {
      RNAlert.alert(pendingAlert.title, pendingAlert.message);
      setPendingAlert(null);
    }
  }, [pendingAlert]);

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navRef}>
        <View style={{ flex: 1 }}>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: '#0f0f0f', borderTopColor: '#1e1e1e' },
              tabBarActiveTintColor: '#6c47ff',
              tabBarInactiveTintColor: '#555',
            }}>
            <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⌂</Text> }} />
            <Tab.Screen name="Explore" component={ExploreScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⊞</Text> }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>◉</Text> }} />
          </Tab.Navigator>
          <AgentFlyout />
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}