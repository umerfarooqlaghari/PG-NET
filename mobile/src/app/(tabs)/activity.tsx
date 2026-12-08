import { Redirect } from 'expo-router';

// The Activity tab press is intercepted in the tabs layout and pushes /tracking.
// This route only exists so the tab can be declared; a deep link lands on tracking too.
export default function Activity() {
  return <Redirect href="/tracking" />;
}
