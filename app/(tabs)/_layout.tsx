import { Tabs } from 'expo-router';
import { Home, Radio } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1b4b',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontFamily: 'Inter-SemiBold',
        },
        tabBarStyle: {
          backgroundColor: '#1a1b4b',
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="radio"
        options={{
          title: 'Radio',
          tabBarIcon: ({ color, size }) => <Radio size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}