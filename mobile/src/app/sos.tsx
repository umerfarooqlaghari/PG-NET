import { useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { Txt } from '@/components/Txt';
import { IconTile, PulseRing, Tap } from '@/components/ui';
import type { AgentContext } from '@/data/catalog';
import { SOS_TYPES } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

export default function Sos() {
  const { openAgent } = useApp();
  const { width } = useWindowDimensions();
  const half = (width - 40 - 10) / 2;
  const go = (ctx: AgentContext, text: string) => {
    router.back();
    setTimeout(() => openAgent(ctx, text), 300);
  };

  return (
    <Sheet>
      <View style={{ gap: 4 }}>
        <Txt size={24} weight={800}>Emergency help, 24/7</Txt>
        <Txt size={14} color={colors.muted}>The nearest available team is sent at once.</Txt>
      </View>
      <Tap onPress={() => go('sos', 'Emergency at Via Roma 12, I need help now')} accessibilityRole="button" style={{ height: 84, borderRadius: 24, backgroundColor: colors.redDark, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18, overflow: 'hidden' }}>
        <View style={{ width: 52, height: 52, alignItems: 'center', justifyContent: 'center' }}>
          <PulseRing size={52} color={colors.white} filled />
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="bell" size={24} color={colors.redDark} strokeWidth={2.4} />
          </View>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={18} weight={800} color={colors.white}>SOS · Request help now</Txt>
          <Txt size={13} color="#FFE1E1">Via Roma 12, Milan</Txt>
        </View>
      </Tap>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {SOS_TYPES.map((s) => (
          <Tap key={s.label} onPress={() => go('sos', s.text)} style={{ width: half, borderRadius: 20, backgroundColor: colors.redLight, padding: 14, gap: 10 }}>
            <IconTile name={s.icon} bg={colors.white} color={colors.redDark} size={40} radius={13} iconSize={20} />
            <View style={{ gap: 2 }}>
              <Txt size={14} weight={800}>{s.label}</Txt>
              <Txt size={12} color={colors.muted}>{s.sub}</Txt>
            </View>
          </Tap>
        ))}
      </View>
    </Sheet>
  );
}
