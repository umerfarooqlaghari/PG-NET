import { ReactNode, useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  PressableProps,
  ScrollView,
  ScrollViewProps,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ART } from '@/data/catalog';
import { card, colors, GUTTER } from '@/theme';
import { Icon, IconName } from './Icon';
import { Txt } from './Txt';

/** Pressable that shrinks slightly while pressed. */
export function Tap({ style, children, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return (
    <Pressable {...rest} style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.97 }], opacity: 0.92 }]}>
      {children}
    </Pressable>
  );
}

/** Scrolling tab page: white, top safe area, room for the floating tab bar. */
export function TabPage({ children, gap = 24, padded = false, ...rest }: ScrollViewProps & { children: ReactNode; gap?: number; padded?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.white }}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 130 + insets.bottom, gap, paddingHorizontal: padded ? GUTTER : 0 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      {...rest}
    >
      {children}
    </ScrollView>
  );
}

export function Card({ style, children }: { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  return <View style={[card, { borderRadius: 22 }, style]}>{children}</View>;
}

export function SectionHeader({ title, sub, action, onAction }: { title: string; sub?: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
      <View style={{ flexShrink: 1, gap: 2 }}>
        <Txt size={20} weight={800}>{title}</Txt>
        {sub ? <Txt size={13} color={colors.muted}>{sub}</Txt> : null}
      </View>
      {action ? (
        onAction ? (
          <Tap onPress={onAction} style={styles.sectionAction} accessibilityRole="button">
            <Txt size={13} weight={800} color={colors.tealDark}>{action}</Txt>
          </Tap>
        ) : (
          <Txt size={13} weight={700} color={colors.tealDark}>{action}</Txt>
        )
      ) : null}
    </View>
  );
}

export function IconTile({ name, size = 42, bg = colors.white, color = colors.navy, radius, iconSize, shadow }: { name: IconName; size?: number; bg?: string; color?: string; radius?: number; iconSize?: number; shadow?: boolean }) {
  return (
    <View
      style={[
        { width: size, height: size, borderRadius: radius ?? size / 3, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' },
        shadow && { shadowColor: colors.navy, shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
      ]}
    >
      <Icon name={name} size={iconSize ?? Math.round(size * 0.5)} color={color} />
    </View>
  );
}

export function Avatar({ initials, bg, fg, size = 44 }: { initials: string; bg: string; fg: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 3.1, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Txt size={Math.round(size * 0.31)} weight={800} color={fg}>{initials}</Txt>
    </View>
  );
}

/** Product illustration drawn from its SVG layers. */
export function ProductArt({ id, size = 100, override }: { id: string; size?: number; override?: string[] }) {
  const layers = ART[id] ?? [];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" pointerEvents="none">
      {layers.map(([d, fill], i) => (
        <Path key={i} d={d} fill={override?.[i] ?? fill} />
      ))}
    </Svg>
  );
}

export function Pill({ label, bg, fg, icon }: { label: string; bg: string; fg: string; icon?: IconName }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 9, backgroundColor: bg, alignSelf: 'flex-start' }}>
      {icon ? <Icon name={icon} size={12} color={fg} strokeWidth={2.4} /> : null}
      <Txt size={11} weight={800} color={fg}>{label}</Txt>
    </View>
  );
}

export function Rating({ value, bg = colors.amberLight }: { value: string; bg?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 9, backgroundColor: bg }}>
      <Icon name="star" size={12} color={colors.amberDark} />
      <Txt size={12} weight={800}>{value}</Txt>
    </View>
  );
}

/** Square back / close button. */
export function IconButton({ icon, label, onPress, bg = colors.surface, color = colors.navy, size = 44 }: { icon: IconName; label: string; onPress: () => void; bg?: string; color?: string; size?: number }) {
  return (
    <Tap onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={{ width: size, height: size, borderRadius: 14, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={20} color={color} strokeWidth={2.4} />
    </Tap>
  );
}

export function PrimaryButton({ label, onPress, bg = colors.navy, fg = colors.white, icon, height = 54, style }: { label: string; onPress: () => void; bg?: string; fg?: string; icon?: IconName; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <Tap onPress={onPress} accessibilityRole="button" style={[{ height, borderRadius: 16, backgroundColor: bg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, style]}>
      {icon ? <Icon name={icon} size={18} color={fg} strokeWidth={2.2} /> : null}
      <Txt size={15} weight={800} color={fg}>{label}</Txt>
    </Tap>
  );
}

/* ---------- motion ---------- */

function useLoop(duration: number, delay = 0) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(Animated.timing(v, { toValue: 1, duration, delay, easing: Easing.linear, useNativeDriver: true }));
    anim.start();
    return () => anim.stop();
  }, [v, duration, delay]);
  return v;
}

/** Gentle up-and-down hover. */
export function Float({ children, delay = 0, distance = 8, duration = 4000, style }: { children: ReactNode; delay?: number; distance?: number; duration?: number; style?: StyleProp<ViewStyle> }) {
  const v = useLoop(duration, delay);
  const translateY = v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -distance, 0] });
  return <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>;
}

/** Ring that grows and fades, for live and SOS markers. */
export function PulseRing({ size, color, delay = 0, filled = false, style }: { size: number; color: string; delay?: number; filled?: boolean; style?: StyleProp<ViewStyle> }) {
  const v = useLoop(2200, delay);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: 'absolute', width: size, height: size, borderRadius: size / 2 },
        filled ? { backgroundColor: color } : { borderWidth: 2, borderColor: color },
        { opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.7, 0] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.8] }) }] },
        style,
      ]}
    />
  );
}

export function Spin({ children, duration = 28000, style }: { children: ReactNode; duration?: number; style?: StyleProp<ViewStyle> }) {
  const v = useLoop(duration);
  const rotate = v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return <Animated.View style={[style, { transform: [{ rotate }] }]}>{children}</Animated.View>;
}

/** Three blinking dots (typing / loading). */
export function Dots({ color = colors.muted, size = 7 }: { color?: string; size?: number }) {
  const v = useLoop(1200);
  return (
    <View style={{ flexDirection: 'row', gap: 5 }}>
      {[0, 1, 2].map((i) => (
        <Animated.View
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            opacity: v.interpolate({ inputRange: [0, i * 0.2, i * 0.2 + 0.2, i * 0.2 + 0.4, 1], outputRange: [0.25, 0.25, 1, 0.25, 0.25] }),
          }}
        />
      ))}
    </View>
  );
}

/** Voice wave bars. */
export function Wave({ colors: barColors = [colors.teal, colors.tealBright, colors.teal, colors.amber, colors.teal, colors.tealBright, colors.teal], height = 26 }: { colors?: string[]; height?: number }) {
  const v = useLoop(1000);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, height }}>
      {barColors.map((c, i) => {
        const o = (i * 0.13) % 1;
        return (
          <Animated.View
            key={i}
            style={{
              width: 4,
              height,
              borderRadius: 2,
              backgroundColor: c,
              transform: [{ scaleY: v.interpolate({ inputRange: [0, o, Math.min(1, o + 0.5), 1], outputRange: [0.5, 0.35, 1, 0.5] }) }],
            }}
          />
        );
      })}
    </View>
  );
}

/** Fade + rise on mount, for chat messages and list items. */
export function Appear({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 420, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [v, delay]);
  return (
    <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

/** Four-step job progress: booked → on the way → working → done. */
export function Progress({ step }: { step: number }) {
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i < step ? colors.teal : colors.borderStrong }} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {['Booked', 'On the way', 'Working', 'Done'].map((l, i) => (
          <Txt key={l} size={11} weight={700} color={i < step ? colors.tealDark : colors.muted}>{l}</Txt>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionAction: { height: 36, paddingHorizontal: 12, borderRadius: 11, backgroundColor: colors.surface, justifyContent: 'center' },
});
