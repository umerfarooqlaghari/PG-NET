// Building blocks for the PG NET screens, matching the Clean UI design (Lexend, white, teal pills).
import { ReactNode } from 'react';
import { Pressable, PressableProps, ScrollView, StyleProp, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { onEnter, onText } from './index';

export const C = {
  navy: '#0F2A3D', navySoft: '#1D4357', teal: '#0EA5A4', tealBtn: '#087C7B', tealDark: '#08706F', tealLight: '#E3F2F1', tealTint: '#F2FAF9', tealBright: '#7FE3DF',
  amber: '#FFB547', amberLight: '#FFF1DB', amberText: '#8A5A00', star: '#E89A1C', blueLight: '#E6EEF7', red: '#C9302C', redLight: '#FDECEC',
  muted: '#5B6F7C', faint: '#93A4AE', line: '#EDF1F3', border: '#E1E9EC', surface: '#F4F6F8', white: '#FFFFFF',
};
export const F = { 300: 'Lexend_300Light', 400: 'Lexend_400Regular', 500: 'Lexend_500Medium', 600: 'Lexend_600SemiBold', 700: 'Lexend_700Bold' } as const;
export const has = (cls: string | undefined, word: string) => !!cls && cls.split(' ').indexOf(word) >= 0;
export const shadow: ViewStyle = { shadowColor: C.navy, shadowOpacity: 0.07, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 2 };

type TProps = { children?: ReactNode; s?: number; w?: keyof typeof F; c?: string; lh?: number; style?: StyleProp<TextStyle>; n?: number; center?: boolean; strike?: boolean };
/** Text. s = size, w = weight, c = colour, n = max lines. */
export function T({ children, s = 14, w = 400, c = C.navy, lh, style, n, center, strike }: TProps) {
  return (
    <Text numberOfLines={n} style={[{ fontFamily: F[w], fontSize: s, color: c, lineHeight: lh, letterSpacing: s >= 22 ? -s * 0.02 : 0, textAlign: center ? 'center' : undefined, textDecorationLine: strike ? 'line-through' : 'none' }, style]}>
      {children}
    </Text>
  );
}
export const H1 = (p: TProps) => <T s={26} w={600} lh={31} {...p} />;
export const H2 = (p: TProps) => <T s={20} w={600} lh={25} {...p} />;
export const H3 = (p: TProps) => <T s={15} w={600} {...p} />;
export const Mut = (p: TProps) => <T c={C.muted} {...p} />;

export function Ic({ d, size = 20, color = C.navy, fill = 'none', sw = 1.8 }: { d: string; size?: number; color?: string; fill?: string; sw?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" pointerEvents="none">
      <Path d={d} fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Product illustration from six path layers (a0..a5 / f0..f5). */
export function Art({ x, size }: { x: any; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" pointerEvents="none">
      {[0, 1, 2, 3, 4, 5].map((k) => (x['a' + k] ? <Path key={k} d={x['a' + k]} fill={x['f' + k]} /> : null))}
    </Svg>
  );
}

type TapProps = PressableProps & { style?: StyleProp<ViewStyle>; children?: ReactNode; label?: string };
/** Pressable with a light press-down scale. */
export function Tap({ style, children, label, ...rest }: TapProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} hitSlop={4} {...rest} style={({ pressed }) => [style as ViewStyle, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}>
      {children}
    </Pressable>
  );
}

export const Row = ({ style, children, gap = 0 }: { style?: StyleProp<ViewStyle>; children?: ReactNode; gap?: number }) => <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>;
export const Col = ({ style, children, gap = 0 }: { style?: StyleProp<ViewStyle>; children?: ReactNode; gap?: number }) => <View style={[{ gap }, style]}>{children}</View>;
export const Card = ({ style, children, onPress }: { style?: StyleProp<ViewStyle>; children?: ReactNode; onPress?: () => void }) => {
  const st: StyleProp<ViewStyle> = [{ backgroundColor: C.white, borderWidth: 1, borderColor: C.line, borderRadius: 20, ...shadow }, style];
  return onPress ? <Tap onPress={onPress} style={st}>{children}</Tap> : <View style={st}>{children}</View>;
};
export const Soft = ({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) => <View style={[{ backgroundColor: C.surface, borderRadius: 16 }, style]}>{children}</View>;
export const Hr = () => <View style={{ height: 1, backgroundColor: C.line, marginVertical: 8 }} />;
export const Px = ({ children, style, gap = 0 }: { children?: ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) => <View style={[{ paddingHorizontal: 20, gap }, style]}>{children}</View>;

/** Icon circle. */
export function Icc({ d, bg, fg, size = 44, icon = 20, children, radius }: { d?: string; bg: string; fg?: string; size?: number; icon?: number; children?: ReactNode; radius?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius ?? size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      {d ? <Ic d={d} size={icon} color={fg} /> : children}
    </View>
  );
}
/** Round grey icon button. */
export function Rb({ d, onPress, label, badge, bg = C.surface, color = C.navy, fill }: { d: string; onPress?: () => void; label: string; badge?: string; bg?: string; color?: string; fill?: string }) {
  return (
    <Tap onPress={onPress} label={label} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Ic d={d} size={18} color={color} fill={fill} />
      {badge ? <View style={{ position: 'absolute', top: -3, right: -3, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: C.tealBtn, borderWidth: 2, borderColor: C.white, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}><T s={10} w={600} c={C.white}>{badge}</T></View> : null}
    </Tap>
  );
}

type BtnKind = 'primary' | 'ghost' | 'tint' | 'navy' | 'danger';
/** Pill button. cls may carry 'off' or 'danger' from the view model. */
export function Btn({ label, onPress, kind = 'primary', cls, sm, icon, style, sub, color }: { label: string; onPress?: () => void; kind?: BtnKind; cls?: string; sm?: boolean; icon?: string; style?: StyleProp<ViewStyle>; sub?: string; color?: string }) {
  const off = has(cls, 'off'); const k: BtnKind = has(cls, 'danger') ? 'danger' : kind;
  const bg = { primary: off ? '#B4C6CC' : C.tealBtn, ghost: C.white, tint: C.tealLight, navy: C.navy, danger: off ? '#E6B3B1' : C.red }[k];
  const fg = color ?? (k === 'ghost' ? C.navy : k === 'tint' ? C.tealDark : C.white);
  return (
    <Tap onPress={onPress} label={label} style={[{ height: sm ? 40 : 52, borderRadius: sm ? 20 : 26, backgroundColor: bg, paddingHorizontal: sm ? 16 : 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: k === 'ghost' ? 1.5 : 0, borderColor: '#DCE5E9' }, style]}>
      {icon ? <Ic d={icon} size={16} color={fg} /> : null}
      <View style={{ alignItems: 'center' }}>
        <T s={sm ? 13 : 15} w={600} c={fg}>{label}</T>
        {sub ? <T s={11} c={fg} style={{ opacity: 0.85 }}>{sub}</T> : null}
      </View>
    </Tap>
  );
}

export function Chip({ label, cls, onPress, icon, style }: { label: string; cls?: string; onPress?: () => void; icon?: string; style?: StyleProp<ViewStyle> }) {
  const on = has(cls, 'on');
  return (
    <Tap onPress={onPress} label={label} style={[{ height: 36, paddingHorizontal: 15, borderRadius: 18, borderWidth: 1.5, borderColor: on ? C.navy : C.border, backgroundColor: on ? C.navy : C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }, style]}>
      {icon ? <Ic d={icon} size={15} color={on ? C.white : C.navy} /> : null}
      <T s={13} w={500} c={on ? C.white : C.navy}>{label}</T>
    </Tap>
  );
}
export function Tool({ label, cls, onPress, icon }: { label: string; cls?: string; onPress?: () => void; icon: string }) {
  const on = has(cls, 'on');
  return (
    <Tap onPress={onPress} label={label} style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, borderWidth: 1.5, borderColor: on ? C.teal : C.border, backgroundColor: on ? C.tealTint : C.white, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Ic d={icon} size={15} color={on ? C.tealDark : C.navy} /><T s={13} w={500} c={on ? C.tealDark : C.navy}>{label}</T>
    </Tap>
  );
}
export function FChip({ label, onPress, close }: { label: string; onPress?: () => void; close: string }) {
  return (
    <Tap onPress={onPress} label={'Remove ' + label} style={{ height: 32, paddingLeft: 13, paddingRight: 10, borderRadius: 16, backgroundColor: C.tealLight, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <T s={12} w={500} c={C.tealDark}>{label}</T><Ic d={close} size={14} color={C.tealDark} />
    </Tap>
  );
}
export function Pill({ label, bg, fg, icon }: { label: string; bg: string; fg: string; icon?: string }) {
  return (
    <View style={{ height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: bg, flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' }}>
      {icon ? <Ic d={icon} size={12} color={fg} /> : null}<T s={11} w={600} c={fg}>{label}</T>
    </View>
  );
}

/** Radio-style option card. */
export function Opt({ cls, onPress, children, radio = true, style }: { cls?: string; onPress?: () => void; children?: ReactNode; radio?: boolean; style?: StyleProp<ViewStyle> }) {
  const on = has(cls, 'on');
  return (
    <Tap onPress={onPress} accessibilityState={{ selected: on }} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1.5, borderColor: on ? C.teal : C.border, backgroundColor: on ? C.tealTint : C.white }, style]}>
      {children}
      {radio ? <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: on ? 6 : 2, borderColor: on ? C.teal : '#B8C9CF' }} /> : null}
    </Tap>
  );
}
/** Checkbox row. */
export function Check({ cls, onPress, children, check }: { cls?: string; onPress?: () => void; children?: ReactNode; check: string }) {
  const on = has(cls, 'on');
  return (
    <Tap onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ width: 22, height: 22, borderRadius: 7, borderWidth: 2, borderColor: on ? C.teal : '#B8C9CF', backgroundColor: on ? C.teal : 'transparent', alignItems: 'center', justifyContent: 'center' }}>{on ? <Ic d={check} size={14} color={C.white} sw={2.4} /> : null}</View>
      <View style={{ flex: 1 }}>{children}</View>
    </Tap>
  );
}
/** Switch row. */
export function Toggle({ cls, onPress, title, sub }: { cls?: string; onPress?: () => void; title: string; sub?: string }) {
  const on = has(cls, 'on');
  return (
    <Tap onPress={onPress} accessibilityRole="switch" accessibilityState={{ checked: on }} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, gap: 12 }}>
      <View style={{ flex: 1 }}><T s={14} w={500}>{title}</T>{sub ? <Mut s={11}>{sub}</Mut> : null}</View>
      <View style={{ width: 46, height: 28, borderRadius: 14, backgroundColor: on ? C.teal : '#D5DEE2', padding: 3 }}><View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: C.white, transform: [{ translateX: on ? 18 : 0 }] }} /></View>
    </Tap>
  );
}
export function Day({ x }: { x: any }) {
  const on = has(x.cls, 'on');
  return (
    <Tap onPress={x.go} label={x.d + ' ' + x.n} style={{ width: 52, height: 66, borderRadius: 18, borderWidth: 1.5, borderColor: on ? C.navy : C.border, backgroundColor: on ? C.navy : C.white, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
      <T s={11} c={on ? '#9FB3BF' : C.muted}>{x.d}</T><T s={18} w={600} c={on ? C.white : C.navy}>{x.n}</T>
    </Tap>
  );
}
export function Slots({ items, cols = 4 }: { items: any[]; cols?: number }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {items.map((x) => {
        const on = has(x.cls, 'on'); const full = has(x.cls, 'full');
        return (
          <Tap key={x.label} onPress={x.go} label={x.label} style={{ width: `${100 / cols - 2.5}%`, height: 44, borderRadius: 14, borderWidth: 1.5, borderColor: on ? C.teal : full ? '#F0F3F5' : C.border, backgroundColor: on ? C.teal : full ? '#F7F9FA' : C.white, alignItems: 'center', justifyContent: 'center' }}>
            <T s={14} w={500} c={on ? C.white : full ? '#B8C9CF' : C.navy} strike={full}>{x.label}</T>
          </Tap>
        );
      })}
    </View>
  );
}
export function Seg({ items }: { items: any[] }) {
  return (
    <View style={{ flexDirection: 'row', padding: 4, borderRadius: 24, backgroundColor: '#F0F3F5', gap: 2 }}>
      {items.map((x) => {
        const on = has(x.cls, 'on');
        return <Tap key={x.label} onPress={x.go} label={x.label} style={[{ flex: 1, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' }, on && { backgroundColor: C.white, ...shadow }]}><T s={13} w={500} c={on ? C.navy : C.muted}>{x.label}</T></Tap>;
      })}
    </View>
  );
}
export function Steps({ items }: { items: any[] }) {
  return (
    <Row style={{ paddingHorizontal: 20, paddingTop: 4 }} gap={4}>
      {items.map((x) => {
        const on = has(x.cls, 'on'); const done = has(x.cls, 'done');
        return (
          <View key={x.label} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: on ? C.navy : done ? C.tealLight : '#D5DEE2', backgroundColor: on ? C.navy : done ? C.tealLight : C.white, alignItems: 'center', justifyContent: 'center' }}><T s={12} w={600} c={on ? C.white : done ? C.tealDark : C.faint}>{x.n}</T></View>
            <T s={11} w={on ? 500 : 400} c={on ? C.navy : done ? C.tealDark : C.faint}>{x.label}</T>
          </View>
        );
      })}
    </Row>
  );
}
export function Timeline({ items }: { items: any[] }) {
  return (
    <View>
      {items.map((x, k) => {
        const on = has(x.cls, 'on'); const done = has(x.cls, 'done'); const last = k === items.length - 1;
        return (
          <Row key={x.label + k} gap={14} style={{ alignItems: 'flex-start', paddingBottom: last ? 0 : 20 }}>
            {!last ? <View style={{ position: 'absolute', left: 7, top: 16, bottom: 0, width: 2, backgroundColor: done ? C.teal : '#E8EEF1' }} /> : null}
            <View style={{ width: 16, height: 16, borderRadius: 8, marginTop: 2, borderWidth: 2, borderColor: on || done ? C.teal : '#D5DEE2', backgroundColor: done ? C.teal : C.white }} />
            <T s={14} w={on || done ? 500 : 400} c={on || done ? C.navy : C.faint}>{x.label}</T>
          </Row>
        );
      })}
    </View>
  );
}
export function Note({ kind, icon, children, onPress }: { kind: 'ok' | 'warn' | 'info' | 'bad'; icon: string; children?: ReactNode; onPress?: () => void }) {
  const t = { ok: [C.tealLight, C.tealDark], warn: [C.amberLight, C.amberText], info: [C.blueLight, C.navySoft], bad: [C.redLight, '#A42622'] }[kind];
  const body = (
    <>
      <View style={{ marginTop: 1 }}><Ic d={icon} size={16} color={t[1]} /></View>
      <View style={{ flex: 1 }}>{typeof children === 'string' ? <T s={13} lh={19} c={t[1]}>{children}</T> : children}</View>
    </>
  );
  const st: ViewStyle = { flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: t[0] };
  return onPress ? <Tap onPress={onPress} style={st}>{body}</Tap> : <View style={st}>{body}</View>;
}
export const noteKind = (cls: string): 'ok' | 'warn' | 'info' | 'bad' => (has(cls, 'warn') ? 'warn' : has(cls, 'bad') ? 'bad' : has(cls, 'info') ? 'info' : 'ok');

export function Lrow({ l, v, big, wrap }: { l: string; v: string; big?: boolean; wrap?: boolean }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 5, alignItems: wrap ? 'flex-start' : 'center' }} gap={12}>
      <T s={big ? 16 : 14} w={big ? 600 : 400} c={big ? C.navy : C.muted}>{l}</T>
      <T s={big ? 16 : 14} w={big ? 600 : 500} style={{ flexShrink: 1, textAlign: 'right' }}>{v}</T>
    </Row>
  );
}
export function Sec({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <Row style={{ justifyContent: 'space-between', marginTop: 28, marginBottom: 12, marginHorizontal: 20 }}>
      <T s={17} w={600}>{title}</T>
      {action ? <Tap onPress={onPress}><T s={13} w={500} c={C.tealBtn}>{action}</T></Tap> : null}
    </Row>
  );
}
export function HScroll({ children, gap = 8, style }: { children?: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} style={style} contentContainerStyle={{ paddingHorizontal: 20, gap, alignItems: 'center' }}>{children}</ScrollView>;
}

/** Labelled text field; h is the view-model handler that expects { target: { value } }. */
export function Field({ label, value, h, icon, placeholder, err, right, keyboardType, secure, onSubmit, multiline, rows = 3, autoCapitalize, style }: { label?: string; value: any; h: (e: any) => void; icon?: string; placeholder?: string; err?: string; right?: ReactNode; keyboardType?: TextInputProps['keyboardType']; secure?: boolean; onSubmit?: (e: any) => void; multiline?: boolean; rows?: number; autoCapitalize?: TextInputProps['autoCapitalize']; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      {label ? <T s={13} w={500} style={{ marginBottom: 8 }}>{label}</T> : null}
      <View style={{ flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center', gap: 10, minHeight: multiline ? rows * 22 + 28 : 52, paddingHorizontal: 16, paddingVertical: multiline ? 12 : 0, borderRadius: 16, backgroundColor: err ? '#FFF8F8' : C.surface, borderWidth: 1.5, borderColor: err ? C.red : 'transparent' }}>
        {icon ? <Ic d={icon} size={16} color={C.muted} /> : null}
        <TextInput value={String(value ?? '')} onChangeText={onText(h)} placeholder={placeholder} placeholderTextColor={C.faint} keyboardType={keyboardType} secureTextEntry={secure} onSubmitEditing={onSubmit ? onEnter(onSubmit) : undefined} multiline={multiline} autoCapitalize={autoCapitalize} returnKeyType={onSubmit ? 'send' : 'done'} style={{ flex: 1, fontFamily: F[400], fontSize: 15, color: C.navy, minHeight: multiline ? rows * 22 : 50, textAlignVertical: multiline ? 'top' : 'center' }} />
        {right}
      </View>
      {err ? <T s={12} c={C.red} style={{ marginTop: 6 }}>{err}</T> : null}
    </View>
  );
}

export function Empty({ icon, title, body, children, bg = C.surface, fg = C.muted }: { icon: string; title: string; body?: string; children?: ReactNode; bg?: string; fg?: string }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 44, paddingHorizontal: 36, gap: 10 }}>
      <Icc d={icon} bg={bg} fg={fg} size={56} icon={24} />
      <H3 center>{title}</H3>
      {body ? <Mut s={13} lh={19} center>{body}</Mut> : null}
      {children ? <Row gap={8} style={{ marginTop: 6 }}>{children}</Row> : null}
    </View>
  );
}
export const Stars = ({ v }: { v: any }) => <T s={12} c={C.muted}><T s={12} c={C.star}>★ </T>{v}</T>;
