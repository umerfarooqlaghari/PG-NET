import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Href, router } from 'expo-router';
import { AiSparkle, Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Avatar, ScreenScroll, SectionHeader, Tap } from '@/components/ui';
import { colors, GUTTER, radius } from '@/theme';

const SERVICES: { label: string; icon: IconName; href: Href; highlight?: boolean }[] = [
  { label: 'Cleaning', icon: 'sparkle', href: '/request', highlight: true },
  { label: 'Moving', icon: 'truck', href: '/request' },
  { label: 'Waste', icon: 'trash', href: '/request' },
  { label: 'Facility', icon: 'building', href: '/request' },
  { label: 'Renovate', icon: 'roller', href: '/request' },
  { label: 'Build', icon: 'helmet', href: '/request' },
  { label: 'Consult', icon: 'briefcase', href: '/consult' },
  { label: 'Shop', icon: 'bag', href: '/shop' },
];

const PROS = [
  { initials: 'BS', name: 'Brillo Service', meta: 'Cleaning · 1.2 km', rating: '4.9', reviews: '412', price: '€28/h', bg: colors.navy, fg: colors.white },
  { initials: 'SC', name: 'Splendor Clean', meta: 'Facility · 2.4 km', rating: '4.8', reviews: '268', price: '€31/h', bg: colors.amber, fg: colors.navy },
];

export default function Home() {
  const { width } = useWindowDimensions();
  const tile = (width - GUTTER * 2 - 10 * 3) / 4;
  const proCard = Math.min(250, width * 0.66);

  return (
    <ScreenScroll gap={22}>
      {/* Location + SOS + notifications */}
      <View style={styles.row}>
        <Tap style={styles.location} accessibilityRole="button" accessibilityLabel="Change address">
          <View style={styles.pinTile}>
            <Icon name="pin" size={18} color={colors.tealDark} />
          </View>
          <View style={{ flexShrink: 1 }}>
            <Txt size={11} weight={600} color={colors.muted} caps style={{ letterSpacing: 0.5 }}>
              Milan · Italy
            </Txt>
            <View style={styles.inline}>
              <Txt size={15} weight={700} numberOfLines={1}>
                Via Roma 12
              </Txt>
              <Icon name="chevronDown" size={14} strokeWidth={2.4} />
            </View>
          </View>
        </Tap>
        <View style={[styles.inline, { gap: 8 }]}>
          <Tap style={styles.sos} onPress={() => router.push('/tracking')} accessibilityLabel="SOS emergency">
            <Icon name="warning" size={16} color={colors.white} strokeWidth={2.4} />
            <Txt size={13} weight={800} color={colors.white} style={{ letterSpacing: 0.8 }}>
              SOS
            </Txt>
          </Tap>
          <Tap style={styles.bell} accessibilityLabel="Notifications">
            <Icon name="bell" size={20} />
            <View style={styles.bellDot} />
          </Tap>
        </View>
      </View>

      <View style={{ gap: 4 }}>
        <Txt size={14} weight={500} color={colors.muted}>
          Good morning, Marco
        </Txt>
        <Txt size={32} weight={800} lineHeight={36}>
          What do you need?
        </Txt>
      </View>

      {/* AI search */}
      <Tap style={styles.search} onPress={() => router.push('/agent')} accessibilityLabel="Describe what you need">
        <Icon name="search" size={22} strokeWidth={2.2} />
        <Txt size={15} weight={600} color={colors.muted} numberOfLines={1} style={{ flex: 1 }}>
          Describe what you need
        </Txt>
        <View style={styles.askAi}>
          <AiSparkle />
          <Txt size={13} weight={700} color={colors.white}>
            Ask AI
          </Txt>
        </View>
      </Tap>

      {/* Services grid */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Services" action="See all" onAction={() => router.push('/request')} />
        <View style={styles.grid}>
          {SERVICES.map((s) => (
            <Tap
              key={s.label}
              onPress={() => router.push(s.href)}
              accessibilityRole="button"
              style={[
                styles.serviceTile,
                { width: tile, backgroundColor: s.highlight ? colors.tealLight : colors.surface },
              ]}
            >
              <Icon name={s.icon} size={26} strokeWidth={1.9} color={s.highlight ? colors.tealDark : colors.navy} />
              <Txt size={12} weight={700} numberOfLines={1}>
                {s.label}
              </Txt>
            </Tap>
          ))}
        </View>
      </View>

      {/* Promo */}
      <Tap style={styles.promo} onPress={() => router.navigate('/account')}>
        <View style={styles.promoCircle} />
        <View style={styles.promoGift}>
          <Icon name="gift" size={28} />
        </View>
        <Txt size={11} weight={800} color={colors.amber} caps style={{ letterSpacing: 1.1 }}>
          This week only
        </Txt>
        <Txt size={19} weight={800} color={colors.white} lineHeight={24} style={{ maxWidth: '62%' }}>
          Your 3rd cleaning is on us
        </Txt>
        <View style={styles.inline}>
          <Txt size={13} weight={700} color={colors.tealBright}>
            Claim offer
          </Txt>
          <Icon name="chevronRight" size={14} color={colors.tealBright} strokeWidth={2.6} />
        </View>
      </Tap>

      {/* Top rated */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Top rated near you" action="Map view" onAction={() => router.push('/quotes')} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -GUTTER }}
          contentContainerStyle={{ paddingHorizontal: GUTTER, gap: 12 }}
        >
          {PROS.map((p) => (
            <Tap key={p.name} style={[styles.proCard, { width: proCard }]} onPress={() => router.push('/quotes')}>
              <View style={[styles.inline, { gap: 12 }]}>
                <Avatar initials={p.initials} bg={p.bg} color={p.fg} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt size={15} weight={800} numberOfLines={1}>
                    {p.name}
                  </Txt>
                  <Txt size={12} weight={500} color={colors.muted}>
                    {p.meta}
                  </Txt>
                </View>
              </View>
              <View style={[styles.row, { gap: 6 }]}>
                <View style={[styles.inline, { gap: 4 }]}>
                  <Icon name="star" size={14} color={colors.amberDark} filled strokeWidth={0} />
                  <Txt size={13} weight={800}>
                    {p.rating}{' '}
                    <Txt size={13} weight={500} color={colors.muted}>
                      ({p.reviews})
                    </Txt>
                  </Txt>
                </View>
                <View style={styles.verified}>
                  <Txt size={12} weight={700} color={colors.tealDark}>
                    Verified
                  </Txt>
                </View>
                <Txt size={13} weight={800}>
                  {p.price}
                </Txt>
              </View>
            </Tap>
          ))}
        </ScrollView>
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  location: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, flexShrink: 1 },
  pinTile: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sos: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.red,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.amber,
    borderWidth: 2,
    borderColor: colors.white,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 60,
    paddingLeft: 18,
    paddingRight: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  askAi: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.navy,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  serviceTile: {
    height: 80,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  promo: {
    overflow: 'hidden',
    borderRadius: radius.xl,
    backgroundColor: colors.navy,
    paddingVertical: 18,
    paddingHorizontal: 20,
    gap: 6,
    minHeight: 120,
  },
  promoCircle: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.navySoft,
  },
  promoGift: {
    position: 'absolute',
    right: 22,
    top: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: 14,
    gap: 12,
  },
  verified: {
    backgroundColor: colors.tealLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
});
