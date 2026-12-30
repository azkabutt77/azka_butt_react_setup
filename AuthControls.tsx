import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

export const coral = '#FA5363';
export function FormButton({
  title,
  onPress,
  variant = 'primary',
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'facebook';
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [s.button, s[variant], pressed && s.pressed]}
    >
      <Text style={[s.label, variant === 'outline' && s.pink]}>{title}</Text>
    </Pressable>
  );
}
export function FormField(props: TextInputProps) {
  return (
    <TextInput
      style={s.input}
      autoCapitalize="none"
      autoCorrect={false}
      placeholderTextColor="#73747C"
      accessibilityLabel={props.placeholder}
      selectionColor={coral}
      {...props}
    />
  );
}
export function FormPage({
  title,
  back,
  children,
}: {
  title: string;
  back: () => void;
  children: ReactNode;
}) {
  return (
    <SafeAreaView style={s.page}>
      <View style={s.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to Welcome"
          onPress={back}
          style={s.back}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24">
            <Path
              d="M15 4L7 12L15 20"
              fill="none"
              stroke={coral}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      </View>
      <KeyboardAvoidingView
        style={s.page}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.scroll}
        >
          <Text accessibilityRole="header" style={s.title}>
            {title}
          </Text>
          <View style={s.form}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff' },
  header: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#E6E6EA',
  },
  back: {
    height: 48,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingBottom: 40,
  },
  title: {
    fontSize: 29,
    fontWeight: '700',
    color: coral,
    marginLeft: '5%',
    marginTop: 22,
    marginBottom: 50,
  },
  form: { alignItems: 'center', gap: 28 },
  input: {
    width: '81%',
    minHeight: 48,
    borderRadius: 26,
    borderWidth: 1.3,
    borderColor: '#C9C9CF',
    paddingHorizontal: 20,
    fontSize: 15,
    color: '#242432',
  },
  button: {
    alignSelf: 'center',
    width: '70%',
    minHeight: 45,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  primary: { backgroundColor: coral },
  outline: { backgroundColor: '#fff', borderColor: coral, borderWidth: 1 },
  facebook: { backgroundColor: '#3C599B' },
  pressed: { opacity: 0.7 },
  label: { color: 'white', fontSize: 17, fontWeight: '500' },
  pink: { color: coral },
});
