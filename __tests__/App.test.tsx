import { Text } from 'react-native';
import { FormButton, FormField } from '../AuthControls';
jest.setTimeout(90000);
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import App from '../App';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

test('registers an account, signs in by phone and opens Home', async () => {
  let app!: ReactTestRenderer;
  await act(async () => {
    app = create(<App />);
  });
  const press = async (label: string) => {
    const buttons = app.root
      .findAllByType(FormButton)
      .filter(button => button.props.title === label);
    expect(buttons.length).toBeGreaterThan(0);
    await act(async () => {
      buttons[buttons.length - 1].props.onPress();
    });
  };
  const fill = async (placeholder: string, value: string) => {
    const fields = app.root
      .findAllByType(FormField)
      .filter(field => field.props.placeholder === placeholder);
    await act(async () => {
      fields[fields.length - 1].props.onChangeText(value);
    });
  };
  await press('Sign Up');
  await fill('Full Name', 'Demo User');
  await fill('Phone Number', '03001234567');
  await fill('E-mail Address', 'demo@example.org');
  await fill('Password', 'demo');
  await press('Sign Up');
  await fill('E-mail or phone number', '03001234567');
  await fill('Password', 'demo');
  await press('Log In');
  expect(app.root.findAllByType(Text).map(item => item.props.children)).toEqual(
    expect.arrayContaining([
      'Welcome to the Home screen!',
      'Home',
      'Profile',
      'Settings',
      'About',
    ]),
  );
  await act(async () => {
    app.unmount();
  });
});
