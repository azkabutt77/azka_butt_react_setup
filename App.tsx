import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { colors, FormButton, FormField } from './AuthControls';

type User = {
  fullName: string;
  email: string;
  password: string;
  birthDate?: string;
  phone?: string;
};

type Screen = 'signup' | 'login';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  const [screen, setScreen] = useState<Screen>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');

  const isSigningUp = screen === 'signup';

  function changeScreen(nextScreen: Screen, nextEmail = '') {
    Keyboard.dismiss();
    setFullName('');
    setEmail(nextEmail);
    setPassword('');
    setBirthDate('');
    setPhone('');
    setScreen(nextScreen);
  }

  function register() {
    const name = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!name || !normalizedEmail || !password.trim()) {
      Alert.alert(
        'Missing details',
        'Enter your full name, email and password.',
      );
      return;
    }

    if (!emailPattern.test(normalizedEmail)) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return;
    }

    const emailTaken = users.some(user => user.email === normalizedEmail);
    if (emailTaken) {
      Alert.alert('Email already registered', 'Use this email to log in.');
      return;
    }

    const newUser: User = {
      fullName: name,
      email: normalizedEmail,
      password,
      birthDate: birthDate.trim() || undefined,
      phone: phone.trim() || undefined,
    };

    // Keep earlier accounts when adding a new one.
    setUsers(previousUsers => [...previousUsers, newUser]);
    changeScreen('login', normalizedEmail);
  }

  function logIn() {
    Keyboard.dismiss();
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.some(
      user => user.email === normalizedEmail && user.password === password,
    );

    if (found) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  }

  function showPasswordHelp() {
    Keyboard.dismiss();
    Alert.alert(
      'Forgot Password?',
      'Password recovery is unavailable for local accounts. Log in with the password you registered with.',
    );
  }

  function showSocialLoginHelp(provider: string) {
    Keyboard.dismiss();
    Alert.alert(
      provider + ' sign-in',
      'Use your registered email and password to log in to this app.',
    );
  }

  const submitForm = isSigningUp ? register : logIn;

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.screen}
        >
          <ScrollView
            key={screen}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.content}>
              <View style={styles.top}>
                {isSigningUp ? (
                  <FormButton
                    label="←"
                    accessibilityLabel="Back to login"
                    onPress={() => changeScreen('login')}
                    variant="back"
                  />
                ) : (
                  <View style={styles.brand}>
                    <View style={styles.brandMark}>
                      <Text style={styles.brandCheck}>✓</Text>
                    </View>
                    <Text style={styles.brandName}>Task Manager</Text>
                  </View>
                )}
              </View>

              <View style={styles.heading}>
                <Text accessibilityRole="header" style={styles.title}>
                  {isSigningUp ? 'Sign up' : 'Sign in to your\nAccount'}
                </Text>
                <Text style={styles.subtitle}>
                  {isSigningUp
                    ? 'Create an account to continue!'
                    : 'Enter your email and password to log in'}
                </Text>
              </View>

              <View style={styles.form}>
                {isSigningUp && (
                  <FormField
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChangeText={setFullName}
                    autoCapitalize="words"
                    autoComplete="name"
                  />
                )}
                <FormField
                  label="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
                {isSigningUp && (
                  <>
                    <FormField
                      label="Date of Birth (optional)"
                      placeholder="DD/MM/YYYY"
                      value={birthDate}
                      onChangeText={setBirthDate}
                      icon="calendar"
                    />
                    <FormField
                      label="Phone Number (optional)"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      autoComplete="tel"
                      icon="phone"
                    />
                  </>
                )}
                <FormField
                  label={isSigningUp ? 'Set Password' : 'Password'}
                  placeholder={
                    isSigningUp ? 'Enter a password' : 'Enter your password'
                  }
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                  autoComplete={
                    isSigningUp ? 'new-password' : 'current-password'
                  }
                  secureTextEntry
                  onSubmitEditing={submitForm}
                />
                {!isSigningUp && (
                  <View style={styles.forgotPassword}>
                    <FormButton
                      label="Forgot Password?"
                      variant="link"
                      onPress={showPasswordHelp}
                    />
                  </View>
                )}
                <FormButton
                  label={isSigningUp ? 'Register' : 'Log In'}
                  onPress={submitForm}
                />
                {!isSigningUp && (
                  <>
                    <View style={styles.divider}>
                      <View style={styles.dividerLine} />
                      <Text style={styles.footerText}>Or</Text>
                      <View style={styles.dividerLine} />
                    </View>
                    <FormButton
                      label="Continue with Google"
                      variant="outline"
                      icon={<Text style={styles.googleMark}>G</Text>}
                      onPress={() => showSocialLoginHelp('Google')}
                    />
                    <FormButton
                      label="Continue with Facebook"
                      variant="outline"
                      icon={
                        <View style={styles.facebookMark}>
                          <Text style={styles.facebookLetter}>f</Text>
                        </View>
                      }
                      onPress={() => showSocialLoginHelp('Facebook')}
                    />
                  </>
                )}
              </View>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  {isSigningUp
                    ? 'Already have an account?'
                    : 'Don’t have an account?'}
                </Text>
                <FormButton
                  label={isSigningUp ? 'Login' : 'Sign Up'}
                  variant="link"
                  onPress={() => changeScreen(isSigningUp ? 'login' : 'signup')}
                />
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.background, flex: 1 },
  screen: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content: {
    alignSelf: 'center',
    flexGrow: 1,
    maxWidth: 450,
    paddingBottom: 14,
    paddingHorizontal: 24,
    paddingTop: 14,
    width: '100%',
  },
  top: { alignItems: 'flex-start', marginBottom: 20, minHeight: 44 },
  brand: { alignItems: 'center', flexDirection: 'row', gap: 7, minHeight: 44 },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.blue,
    borderRadius: 6,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  brandCheck: { color: colors.background, fontSize: 14, fontWeight: '700' },
  brandName: { color: colors.text, fontSize: 15, fontWeight: '700' },
  heading: { gap: 8, marginBottom: 29 },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.7,
  },
  subtitle: { color: colors.secondary, fontSize: 13 },
  form: { gap: 13 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: -3, marginTop: -7 },
  divider: { alignItems: 'center', flexDirection: 'row', gap: 16 },
  dividerLine: {
    backgroundColor: colors.border,
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  googleMark: { color: '#4285F4', fontSize: 17, fontWeight: '700' },
  facebookMark: {
    alignItems: 'center',
    backgroundColor: '#1877F2',
    borderRadius: 9,
    height: 17,
    justifyContent: 'center',
    width: 17,
  },
  facebookLetter: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '700',
    includeFontPadding: false,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 'auto',
    paddingTop: 19,
  },
  footerText: { color: colors.secondary, fontSize: 13, paddingVertical: 3 },
});

export default App;
