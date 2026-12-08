import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Circle, G, Path } from 'react-native-svg';
import { Icon } from '@/components/Icon';
import { MapBackground } from '@/components/MapBackground';
import { Txt } from '@/components/Txt';
import { Avatar, CircleButton, goBack, PrimaryButton, Tap } from '@/components/ui';
import { colors, GUTTER, shadow } from '@/theme';

const OFFERS = [
  { name: 'Brillo Service', initials: 'BS', tag: 'Best value', tagBg: colors.amber, rating: '4.9', eta: 'Starts Mon 08:00', price: '€227', unit: '€0.54/m²', av: colors.navy, avText: colors.white },
  { name: 'Splendor Clean', initials: 'SC', tag: 'Fastest', tagBg: colors.tealBright, rating: '4.8', eta: 'Can start today 15:00', price: '€248', unit: '€0.59/m²', av: colors.amber, avText: colors.navy },
  { name: 'CleanTech Pro', initials: 'CT', tag: 'Eco', tagBg: colors.border, rating: '4.9', eta: 'Starts Tue 07:30', price: '€269', unit: '€0.64/m²', av: colors.navySoft, avText: colors.white },
];

export default function Quotes() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [pick, setPick] = useState(0);
  const chosen = OFFERS[pick];
  const mapHeight = Math.max(240, height * 0.36) + insets.top;

  return (
    <View style={{ flex: 1, backgroundColor: colors.mapBg }}>
      <MapBackground height={mapHeight} viewHeight={320}>
        <Path d="M196 196C220 170 250 150 286 128" stroke={colors.navy} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" fill="none" />
        <Circle cx={196} cy={200} r={22} fill={colors.teal} opacity={0.18} />
        <Circle cx={196} cy={200} r={9} fill={colors.navy} stroke={colors.white} strokeWidth={3} />
        <G transform="translate(272 96)">
          <Path d="M14 36S0 24 0 14a14 14 0 0 1 28 0c0 10-14 22-14 22z" fill={colors.teal} />
          <Circle cx={14} cy={14} r={5} fill={colors.white} />
        </G>
        <G transform="translate(80 150)">
          <Path d="M12 30S0 20 0 12a12 12 0 0 1 24 0c0 8-12 18-12 18z" fill={colors.amber} />
          <Circle cx={12} cy={12} r={4} fill={colors.white} />
        </G>
        <G transform="translate(320 200)">
          <Path d="M12 30S0 20 0 12a12 12 0 0 1 24 0c0 8-12 18-12 18z" fill={colors.navySoft} />
          <Circle cx={12} cy={12} r={4} fill={colors.white} />
        </G>
      </MapBackground>

      <View style={[styles.floatRow, { top: insets.top + 12 }]}>
        <CircleButton icon="back" label="Back" bg={colors.white} floating onPress={() => goBack('/agent')} />
        <View style={[styles.badge, shadow]}>
          <Icon name="shield" size={16} color={colors.tealDark} strokeWidth={2.4} />
          <Txt size={13} weight={700}>
            No site visit needed
          </Txt>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ gap: 14, paddingBottom: 12 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ gap: 4 }}>
            <Txt size={22} weight={800}>
              3 best offers
            </Txt>
            <Txt size={13} color={colors.muted}>
              Office deep clean · 420 m² · Mon 14 Dec, 08:00
            </Txt>
          </View>

          <View style={{ gap: 8 }}>
            {OFFERS.map((o, i) => {
              const on = i === pick;
              return (
                <Tap
                  key={o.name}
                  onPress={() => setPick(i)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  style={[styles.offer, on ? styles.offerOn : styles.offerOff]}
                >
                  <Avatar initials={o.initials} bg={o.av} color={o.avText} size={46} />
                  <View style={{ flex: 1, gap: 3, minWidth: 0 }}>
                    <View style={[styles.inline, { flexWrap: 'wrap' }]}>
                      <Txt size={15} weight={800} numberOfLines={1}>
                        {o.name}
                      </Txt>
                      <View style={[styles.tag, { backgroundColor: o.tagBg }]}>
                        <Txt size={10} weight={800} caps style={{ letterSpacing: 0.6 }}>
                          {o.tag}
                        </Txt>
                      </View>
                    </View>
                    <Txt size={12} weight={500} color={colors.muted} numberOfLines={1}>
                      ★ {o.rating} · {o.eta}
                    </Txt>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 2 }}>
                    <Txt size={17} weight={800}>
                      {o.price}
                    </Txt>
                    <Txt size={11} weight={600} color={colors.muted}>
                      {o.unit}
                    </Txt>
                  </View>
                </Tap>
              );
            })}
          </View>
        </ScrollView>

        <View style={{ gap: 12, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
          <View style={[styles.inline, { gap: 10 }]}>
            <View style={styles.visa}>
              <Txt size={10} weight={800} color={colors.white}>
                VISA
              </Txt>
            </View>
            <Txt size={13} weight={700} style={{ flex: 1 }} numberOfLines={1}>
              •••• 4417 · charged after the job
            </Txt>
            <Tap style={styles.chatBtn} onPress={() => router.push('/agent')}>
              <Icon name="chat" size={16} strokeWidth={2.2} />
              <Txt size={13} weight={700}>
                Chat
              </Txt>
            </Tap>
          </View>
          <PrimaryButton onPress={() => router.push('/tracking')}>
            <Txt size={16} weight={800} color={colors.white}>
              Book {chosen.name.split(' ')[0]} · {chosen.price}
            </Txt>
          </PrimaryButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  floatRow: {
    position: 'absolute',
    left: GUTTER,
    right: GUTTER,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sheet: {
    flex: 1,
    marginTop: -36,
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
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  offer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 2,
  },
  offerOn: { borderColor: colors.navy, backgroundColor: colors.surface },
  offerOff: { borderColor: 'transparent', backgroundColor: colors.white },
  tag: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6 },
  visa: {
    width: 36,
    height: 26,
    borderRadius: 6,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBtn: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
