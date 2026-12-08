import { ReactNode } from 'react';
import {
  Pressable,
  PressableProps,
  ScrollView,
  ScrollViewProps,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, GUTTER, radius, shadow } from '@/theme';
import { Icon, IconName } from './Icon';
import { Txt } from './Txt';

/** Pressable that dims slightly while pressed. */
export function Tap({ style, ...rest }: PressableProps & { style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable
      {...rest}
      style={({ pressed }) => [style, pressed && { opacity: 0.75 }]}
    />
  );
}

/** Goes back if possible, otherwise to the fallback route (deep links, web refresh). */
export function goBack(fallback: Parameters<typeof router.replace>[0] = '/') {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}

/** Closes every pushed screen and lands on the Home tab. */
export function goHome() {
  if (router.canDismiss()) router.dismissAll();
  router.navigate('/');
}

/**
 * Scrollable page body with the design's 20px gutter and the top safe-area inset.
 * Tab screens leave the bottom inset to the tab bar.
 */
export function ScreenScroll({
  children,
  gap = 16,
  bottomInset = false,
  contentStyle,
  ...rest
}: ScrollViewProps & {
  children: ReactNode;
  gap?: number;
  bottomInset?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      {...rest}
      contentContainerStyle={[
        {
          paddingTop: insets.top + 12,
          paddingHorizontal: GUTTER,
          paddingBottom: 24 + (bottomInset ? insets.bottom : 0),
          gap,
        },
        contentStyle,
      ]}
    >
      {children}
    </ScrollView>
  );
}

export function CircleButton({
  icon,
  onPress,
  label,
  bg = colors.surface,
  iconColor = colors.navy,
  floating,
  size = 44,
}: {
  icon: IconName;
  onPress?: () => void;
  label: string;
  bg?: string;
  iconColor?: string;
  floating?: boolean;
  size?: number;
}) {
  return (
    <Tap
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        floating && shadow,
      ]}
    >
      <Icon name={icon} color={iconColor} strokeWidth={2.2} />
    </Tap>
  );
}

export function PrimaryButton({
  children,
  onPress,
  height = 56,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  height?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Tap
      onPress={onPress}
      accessibilityRole="button"
      style={[
        {
          height,
          borderRadius: radius.lg,
          backgroundColor: colors.navy,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          paddingHorizontal: 16,
        },
        style,
      ]}
    >
      {children}
    </Tap>
  );
}

/** Horizontal chip row that bleeds to the screen edges like the design. */
export function ChipRow<T extends string>({
  items,
  value,
  onChange,
}: {
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginHorizontal: -GUTTER }}
      contentContainerStyle={{ paddingHorizontal: GUTTER, gap: 8 }}
    >
      {items.map((item) => {
        const on = item === value;
        return (
          <Tap
            key={item}
            onPress={() => onChange(item)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[styles.chip, on ? styles.chipOn : styles.chipOff]}
          >
            <Txt size={14} weight={700} color={on ? colors.white : colors.navy}>
              {item}
            </Txt>
          </Tap>
        );
      })}
    </ScrollView>
  );
}

/** iOS-style segmented control on a light grey track. */
export function Segmented<T extends string>({
  items,
  value,
  onChange,
}: {
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.segTrack}>
      {items.map((item) => {
        const on = item === value;
        return (
          <Tap
            key={item}
            onPress={() => onChange(item)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[styles.segItem, on && styles.segItemOn]}
          >
            <Txt size={14} weight={700} color={on ? colors.navy : colors.muted} numberOfLines={1}>
              {item}
            </Txt>
          </Tap>
        );
      })}
    </View>
  );
}

export function Avatar({
  initials,
  bg = colors.navy,
  color = colors.white,
  size = 48,
  round,
}: {
  initials: string;
  bg?: string;
  color?: string;
  size?: number;
  round?: boolean;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: round ? size / 2 : size * 0.3,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Txt size={size * 0.31} weight={800} color={color}>
        {initials}
      </Txt>
    </View>
  );
}

export function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Txt size={18} weight={800}>
        {title}
      </Txt>
      {action ? (
        <Tap onPress={onAction} hitSlop={10}>
          <Txt size={13} weight={700} color={colors.tealDark}>
            {action}
          </Txt>
        </Tap>
      ) : null}
    </View>
  );
}

export function IconTile({
  icon,
  bg = colors.surface,
  color = colors.navy,
  size = 36,
  iconSize = 18,
}: {
  icon: IconName;
  bg?: string;
  color?: string;
  size?: number;
  iconSize?: number;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 3,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={icon} size={iconSize} color={color} />
    </View>
  );
}

/** White sheet pinned to the bottom of the screen, used for action bars. */
export function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 14) + 4 }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: colors.navy, borderColor: colors.navy },
  chipOff: { backgroundColor: colors.white, borderColor: colors.border },
  segTrack: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  segItem: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segItemOn: {
    backgroundColor: colors.white,
    shadowColor: colors.navy,
    shadowOpacity: 0.12,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  bottomBar: {
    paddingTop: 14,
    paddingHorizontal: GUTTER,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
