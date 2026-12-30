import {
  createBottomTabNavigator,
  type BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { coral, FormButton } from './AuthControls';
import type { Routes } from './App';

const icons = {
  Home: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
  Profile: 'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21V19C4 11 20 11 20 19V21Z',
  Settings:
    'M3 6H7M11 6H21M3 12H14M18 12H21M3 18H7M11 18H21 M11 6a2 2 0 1 1 -4 0a2 2 0 1 1 4 0 M18 12a2 2 0 1 1 -4 0a2 2 0 1 1 4 0 M11 18a2 2 0 1 1 -4 0a2 2 0 1 1 4 0',
  About: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M12 11V17 M12 7V7.3',
};
type Tabs = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
};
const Tab = createBottomTabNavigator<Tabs>();
function Icon({
  name,
  color,
  size,
}: {
  name: keyof Tabs;
  color: string;
  size: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={icons[name]}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
function screenOptions({ route }: { route: { name: keyof Tabs } }) {
  return {
    title: route.name,
    headerShown: false,
    tabBarActiveTintColor: coral,
    tabBarInactiveTintColor: '#757182',
    tabBarStyle: s.bar,
    tabBarLabelStyle: s.label,
    tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
      <Icon name={route.name} color={color} size={focused ? 26 : 23} />
    ),
  };
}

export default function MainTabs({
  navigation,
  route,
}: NativeStackScreenProps<Routes, 'Main'>) {
  const messages = {
    Home: 'Welcome to the Home screen!',
    Profile: 'Welcome to your profile, ' + route.params.name + '.',
    Settings: 'Manage your session here.',
    About: 'Azka Butt · Mobile Application Development',
  };
  function logout() {
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  }
  function renderPage({ route: tab }: BottomTabScreenProps<Tabs>) {
    const name = tab.name;
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={s.screen}>
        <View style={s.badge}>
          <Icon name={name} size={46} color={coral} />
        </View>
        <Text accessibilityRole="header" style={s.title}>
          {name}
        </Text>
        <Text style={s.message}>{messages[name]}</Text>
        {name === 'Settings' && <FormButton title="Log Out" onPress={logout} />}
      </SafeAreaView>
    );
  }
  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Home">{renderPage}</Tab.Screen>
      <Tab.Screen name="Profile">{renderPage}</Tab.Screen>
      <Tab.Screen name="Settings">{renderPage}</Tab.Screen>
      <Tab.Screen name="About">{renderPage}</Tab.Screen>
    </Tab.Navigator>
  );
}
const s = StyleSheet.create({
  bar: { backgroundColor: '#FFFFFF', borderTopColor: '#F5E1E4' },
  label: { fontSize: 12, fontWeight: '600' },
  screen: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  badge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFEEF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: '#242432', fontSize: 32, fontWeight: '700', marginTop: 22 },
  message: {
    textAlign: 'center',
    fontSize: 17,
    color: '#626776',
    marginTop: 10,
    marginBottom: 30,
  },
});
