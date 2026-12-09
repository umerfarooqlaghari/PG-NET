import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { Appear } from './ui';

/** Confirmation banner at the top of the screen, above every route. */
export function Toast() {
  const { toast } = useApp();
  const insets = useSafeAreaInsets();
  if (!toast) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 20, right: 20, top: insets.top + 8 }}>
      <Appear key={toast}>
        <View
          accessibilityRole="alert"
          style={{ backgroundColor: colors.navy, borderRadius: 18, paddingVertical: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 10, shadowColor: colors.navy, shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 10 }}
        >
          <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={15} color={colors.navy} strokeWidth={3} />
          </View>
          <Txt size={14} weight={700} color={colors.white} style={{ flex: 1 }}>{toast}</Txt>
        </View>
      </Appear>
    </View>
  );
}
