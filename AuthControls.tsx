import { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

export const colors = {
  background: '#FFFFFF',
  text: '#171A20',
  secondary: '#626872',
  placeholder: '#737B88',
  border: '#E8EBF0',
  blue: '#2665E7',
  link: '#205AC4',
};

type FormFieldProps = TextInputProps & {
  label: string;
  icon?: 'calendar' | 'phone';
};

export function FormField({
  label,
  icon,
  secureTextEntry,
  ...inputProps
}: FormFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputFrame, isFocused && styles.focused]}>
        {icon === 'phone' && (
          <View style={styles.phonePrefix} accessible={false}>
            <Text style={styles.phoneSymbol}>☎</Text>
          </View>
        )}
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          onBlur={event => {
            setIsFocused(false);
            inputProps.onBlur?.(event);
          }}
          onFocus={event => {
            setIsFocused(true);
            inputProps.onFocus?.(event);
          }}
          placeholderTextColor={colors.placeholder}
          secureTextEntry={secureTextEntry && !isVisible}
          style={styles.input}
        />
        {icon === 'calendar' && (
          <View style={styles.calendar} accessible={false}>
            <View style={styles.calendarLine} />
          </View>
        )}
        {secureTextEntry && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isVisible ? 'Hide password' : 'Show password'}
            onPress={() => setIsVisible(visible => !visible)}
            style={styles.passwordToggle}
          >
            <View style={styles.eye}>
              <View style={styles.pupil} />
              {!isVisible && <View style={styles.eyeSlash} />}
            </View>
          </Pressable>
        )}
      </View>
    </View>
  );
}

type FormButtonProps = {
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'link' | 'back';
  icon?: ReactNode;
};

export function FormButton({
  label,
  accessibilityLabel = label,
  onPress,
  variant = 'primary',
  icon,
}: FormButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        buttonStyles[variant],
        pressed && styles.pressed,
      ]}
    >
      {icon}
      <Text style={buttonTextStyles[variant]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: { gap: 5 },
  label: { color: colors.secondary, fontSize: 12, fontWeight: '500' },
  inputFrame: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 46,
  },
  focused: { borderColor: colors.blue },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    minWidth: 0,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  phonePrefix: {
    alignItems: 'center',
    alignSelf: 'stretch',
    borderColor: colors.border,
    borderRightWidth: 1,
    justifyContent: 'center',
    width: 43,
  },
  phoneSymbol: { color: colors.link, fontSize: 16 },
  calendar: {
    borderColor: colors.placeholder,
    borderRadius: 2,
    borderWidth: 1.3,
    height: 12,
    marginRight: 15,
    width: 13,
  },
  calendarLine: {
    borderColor: colors.placeholder,
    borderTopWidth: 1.3,
    marginTop: 3,
  },
  passwordToggle: {
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'center',
    width: 44,
  },
  eye: {
    alignItems: 'center',
    borderColor: colors.placeholder,
    borderRadius: 7,
    borderWidth: 1.3,
    height: 9,
    justifyContent: 'center',
    width: 15,
  },
  pupil: {
    backgroundColor: colors.placeholder,
    borderRadius: 2,
    height: 4,
    width: 4,
  },
  eyeSlash: {
    backgroundColor: colors.placeholder,
    height: 1.4,
    position: 'absolute',
    transform: [{ rotate: '44deg' }],
    width: 19,
  },
  button: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    justifyContent: 'center',
  },
  pressed: { opacity: 0.65 },
});

const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.blue,
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  outline: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 45,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  link: { minHeight: 36, paddingHorizontal: 3 },
  back: { justifyContent: 'flex-start', minHeight: 44, minWidth: 44 },
});

const buttonTextStyles = StyleSheet.create({
  primary: { color: colors.background, fontSize: 14, fontWeight: '600' },
  outline: { color: colors.text, fontSize: 14, fontWeight: '600' },
  link: { color: colors.link, fontSize: 13, fontWeight: '600' },
  back: { color: colors.text, fontSize: 24, lineHeight: 29 },
});
