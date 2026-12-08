import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { MapBackground } from '@/components/MapBackground';
import { Txt } from '@/components/Txt';
import { Avatar, CircleButton, goHome, Tap } from '@/components/ui';
import { colors, fonts, GUTTER } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Pulsing ring drawn inside the map SVG so it stays on the van at any scale. */
function MapPulse() {
  // Animated SVG props leak a `collapsable` attribute on web, so web gets a static halo.
  if (Platform.OS === 'web') return <Circle r={26} opacity={0.25} fill={colors.teal} />;
  return <NativeMapPulse />;
}

function NativeMapPulse() {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(v, { toValue: 1, duration: 1800, easing: Easing.out(Easing.ease), useNativeDriver: false }),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <AnimatedCircle
      r={v.interpolate({ inputRange: [0, 1], outputRange: [16, 42] })}
      opacity={v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] })}
      fill={colors.teal}
    />
  );
}

const STEPS = [
  { title: 'Booked & paid on hold', time: '07:41', state: 'done' },
  { title: 'On the way', time: 'Live', state: 'live' },
  { title: 'Check-in on site', sub: 'The crew logs start time in the app', state: 'todo' },
  { title: 'Check-out & photo report', sub: 'Due within 3 h, or we follow up for you', state: 'todo' },
] as const;

export default function Tracking() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const mapHeight = Math.max(280, height * 0.47) + insets.top;

  return (
    <View style={{ flex: 1, backgroundColor: colors.mapBg }}>
      <MapBackground height={mapHeight} viewHeight={440}>
        <Path d="M108 300 120 150 270 168 276 300" stroke={colors.navy} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Path d="M108 300 116 200" stroke={colors.teal} strokeWidth={5} strokeLinecap="round" fill="none" />
        <G transform="translate(276 300)">
          <Circle r={12} fill={colors.navy} stroke={colors.white} strokeWidth={4} />
        </G>
        <G transform="translate(116 200)">
          <MapPulse />
          <Rect x={-18} y={-14} width={36} height={28} rx={9} fill={colors.white} stroke={colors.navy} strokeWidth={2} />
          <Path d="M-10 -4h12v9h-12zM2 0h5l3 3v2h-8" fill="none" stroke={colors.navy} strokeWidth={1.8} strokeLinejoin="round" />
        </G>
        <G transform="translate(230 322)">
          <Rect width={96} height={32} rx={12} fill={colors.navy} />
          <SvgText x={48} y={21} fontSize={12} fontFamily={fonts[700]} fill={colors.white} textAnchor="middle">
            Via Roma 12
          </SvgText>
        </G>
      </MapBackground>

      <View style={{ position: 'absolute', top: insets.top + 12, left: GUTTER }}>
        <CircleButton icon="back" label="Back to home" bg={colors.white} floating onPress={goHome} />
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <ScrollView
          contentContainerStyle={{ gap: 16, paddingBottom: Math.max(insets.bottom, 16) + 12 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.between}>
            <View style={{ gap: 2, flexShrink: 1 }}>
              <Txt size={12} weight={800} color={colors.tealDark} caps>
                Crew on the way
              </Txt>
              <Txt size={26} weight={800}>
                Arriving in 12 min
              </Txt>
            </View>
            <Txt size={13} weight={700} color={colors.muted} style={{ paddingBottom: 4 }}>
              ETA 07:59
            </Txt>
          </View>

          <View style={styles.crew}>
            <Avatar initials="BS" />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt size={15} weight={800}>
                Brillo Service
              </Txt>
              <Txt size={12} weight={500} color={colors.muted} numberOfLines={1}>
                Team of 3 · White van FG 482 KL
              </Txt>
            </View>
            <CircleButton icon="chat" label="Chat with Brillo Service" bg={colors.white} onPress={() => router.push('/agent')} />
            <CircleButton icon="phone" label="Call Brillo Service" bg={colors.teal} />
          </View>

          <View>
            {STEPS.map((s, i) => {
              const last = i === STEPS.length - 1;
              return (
                <View key={s.title} style={{ flexDirection: 'row', gap: 14 }}>
                  <View style={{ alignItems: 'center' }}>
                    {s.state === 'done' ? (
                      <View style={[styles.node, { backgroundColor: colors.navy }]}>
                        <Icon name="check" size={12} color={colors.white} strokeWidth={3.4} />
                      </View>
                    ) : s.state === 'live' ? (
                      <View style={[styles.node, { backgroundColor: colors.teal, borderWidth: 5, borderColor: colors.tealLight }]} />
                    ) : (
                      <View style={[styles.node, { borderWidth: 2, borderColor: colors.dot, backgroundColor: colors.white }]} />
                    )}
                    {!last && (
                      <View style={{ width: 2, flex: 1, backgroundColor: s.state === 'done' ? colors.navy : colors.border }} />
                    )}
                  </View>
                  <View style={{ flex: 1, paddingBottom: last ? 0 : 14 }}>
                    {'time' in s ? (
                      <View style={styles.between}>
                        <Txt size={14} weight={s.state === 'live' ? 800 : 700}>
                          {s.title}
                        </Txt>
                        <Txt size={12} weight={s.state === 'live' ? 700 : 600} color={s.state === 'live' ? colors.tealDark : colors.muted}>
                          {s.time}
                        </Txt>
                      </View>
                    ) : (
                      <View style={{ gap: 2 }}>
                        <Txt size={14} weight={700} color={colors.muted}>
                          {s.title}
                        </Txt>
                        <Txt size={12} color={colors.muted}>
                          {s.sub}
                        </Txt>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          <Tap onPress={goHome} style={{ alignSelf: 'center', padding: 8 }}>
            <Txt size={13} weight={700} color={colors.tealDark}>
              Back to home
            </Txt>
          </Tap>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    marginTop: -44,
    backgroundColor: colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 10,
    paddingHorizontal: GUTTER,
    shadowColor: colors.navy,
    shadowOpacity: 0.1,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: -8 },
    elevation: 12,
  },
  handle: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.dot, marginBottom: 14 },
  between: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 },
  crew: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  node: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
