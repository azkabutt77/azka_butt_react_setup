import { useState } from 'react';
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Routes } from './App';
import { FormButton, FormField, FormPage, coral } from './AuthControls';
// Demo accounts are kept in memory while the app is open.
type Account = { name: string; email: string; phone: string; password: string };
const accounts: Account[] = [];

function normalizePhone(phone: string) {
  return phone.replace(/[\s()+-]/g, '');
}

function findAccount(login: string) {
  const id = login.trim().toLowerCase();
  return accounts.find(
    user => user.email === id || user.phone === normalizePhone(id),
  );
}

type Props<T extends keyof Routes> = NativeStackScreenProps<Routes, T>;

export function WelcomeScreen({ navigation }: Props<'Welcome'>) {
  return (
    <SafeAreaView style={s.page}>
      <ScrollView contentContainerStyle={s.welcome}>
        <Text accessibilityRole="header" style={s.greeting}>
          Say hello to your new app
        </Text>
        <FormButton
          title="Log In"
          onPress={() => navigation.navigate('SignIn')}
        />
        <FormButton
          title="Sign Up"
          variant="outline"
          onPress={() => navigation.navigate('SignUp')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

export function SignInScreen({ navigation, route }: Props<'SignIn'>) {
  const [login, setLogin] = useState(route.params?.email ?? '');
  const [password, setPassword] = useState('');
  function enter(name: string) {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main', params: { name } }],
    });
  }
  function submit() {
    Keyboard.dismiss();
    const account = findAccount(login);
    if (!account || account.password !== password) {
      Alert.alert(
        'Unable to sign in',
        'Check your details or sign up first. Accounts last until the app restarts.',
      );
      return;
    }
    enter(account.name);
  }
  function facebook() {
    Alert.alert(
      'Facebook demo',
      'Facebook is not connected. Explore the tabs as a guest?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue as guest', onPress: () => enter('Guest') },
      ],
    );
  }
  return (
    <FormPage title="Sign In" back={navigation.goBack}>
      <FormField
        placeholder="E-mail or phone number"
        value={login}
        onChangeText={setLogin}
      />
      <FormField
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={submit}
      />
      <FormButton title="Log In" onPress={submit} />
      <Text style={s.or}>OR</Text>
      <FormButton
        title="Login with Facebook"
        variant="facebook"
        onPress={facebook}
      />
    </FormPage>
  );
}

export function SignUpScreen({ navigation }: Props<'SignUp'>) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  function submit() {
    Keyboard.dismiss();
    const address = email.trim().toLowerCase();
    const number = normalizePhone(phone);
    if (!name.trim() || !password.trim() || !address || !number) {
      return Alert.alert('Missing details', 'Please fill in all four fields.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      return Alert.alert('Invalid email', 'Enter a valid email address.');
    }
    if (!/^\d{7,15}$/.test(number)) {
      return Alert.alert(
        'Invalid phone',
        'Enter a phone number with 7 to 15 digits.',
      );
    }
    if (findAccount(address) || findAccount(number)) {
      return Alert.alert(
        'Already registered',
        'Use your email or phone number to log in.',
      );
    }
    accounts.push({
      name: name.trim(),
      phone: number,
      email: address,
      password,
    });
    navigation.replace('SignIn', { email: address });
  }
  return (
    <FormPage title="Create new account" back={navigation.goBack}>
      <FormField
        placeholder="Full Name"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
      />
      <FormField
        placeholder="Phone Number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <FormField
        placeholder="E-mail Address"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <FormField
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={submit}
      />
      <View style={s.signup}>
        <FormButton title="Sign Up" onPress={submit} />
      </View>
    </FormPage>
  );
}
const s = StyleSheet.create({
  page: { flex: 1 },
  welcome: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    gap: 16,
    paddingBottom: 96,
    paddingTop: 30,
  },
  greeting: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '700',
    textAlign: 'center',
    color: coral,
    width: '80%',
    maxWidth: 325,
    marginBottom: 32,
  },
  or: { color: '#292933', fontSize: 14, fontWeight: '600', marginVertical: 12 },
  signup: { width: '100%', marginTop: 18 },
});
