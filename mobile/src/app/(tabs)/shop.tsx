import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Float, ProductArt, TabPage, Tap } from '@/components/ui';
import { CATEGORIES, Category, money, PRODUCTS } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { card, colors, fonts, GUTTER } from '@/theme';

type Cat = 'All' | Category;

export default function Shop() {
  const params = useLocalSearchParams<{ cat?: string }>();
  const [cat, setCat] = useState<Cat>('All');
  const [query, setQuery] = useState('');
  const { cart, cartCount, addToCart, favs, toggleFav, openAgent } = useApp();
  const { width } = useWindowDimensions();
  const cardW = (width - GUTTER * 2 - 12) / 2;

  // Home's "Construction" / "Cleaning" tiles open this tab on a category.
  useEffect(() => {
    if (params.cat && CATEGORIES.some(([c]) => c === params.cat)) {
      setCat(params.cat as Cat);
      setQuery('');
    }
  }, [params.cat]);

  const q = query.trim().toLowerCase();
  const grid = PRODUCTS.filter((p) => (cat === 'All' || p.cat === cat) && (!q || `${p.name} ${p.cat}`.toLowerCase().includes(q)));
  const showHero = (cat === 'All' || cat === 'Robots') && !q;
  const showBulk = (cat === 'All' || cat === 'Construction' || cat === 'Hardware') && !q;

  return (
    <TabPage gap={16}>
      <View style={[styles.row, { paddingHorizontal: GUTTER }]}>
        <View style={{ gap: 2, flexShrink: 1 }}>
          <Txt size={30} weight={800}>Marketplace</Txt>
          <Txt size={13} weight={600} color={colors.muted}>Sellers compared · best value in Italy</Txt>
        </View>
        <Tap onPress={() => router.push('/cart')} accessibilityLabel={`Cart, ${cartCount} items`} style={styles.cartBtn}>
          <Icon name="cart" size={22} />
          {cartCount ? (
            <View style={styles.badge}><Txt size={11} weight={800}>{cartCount}</Txt></View>
          ) : null}
        </Tap>
      </View>

      <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', gap: 10 }}>
        <View style={styles.search}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Products, materials, equipment"
            placeholderTextColor={colors.mutedLight}
            accessibilityLabel="Search products"
            style={styles.searchInput}
          />
        </View>
        <Tap onPress={() => openAgent('shop')} accessibilityLabel="Ask the agent" style={styles.agentBtn}>
          <Icon name="agent" size={22} color={colors.tealBright} />
        </Tap>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: GUTTER }}>
        {CATEGORIES.map(([c, icon]) => {
          const on = cat === c;
          return (
            <Tap key={c} onPress={() => setCat(c)} accessibilityState={{ selected: on }} style={[styles.chip, on && { backgroundColor: colors.navy, borderColor: colors.navy }]}>
              <Icon name={icon} size={15} color={on ? colors.white : colors.navy} />
              <Txt size={13} weight={800} color={on ? colors.white : colors.navy}>{c}</Txt>
            </Tap>
          );
        })}
      </ScrollView>

      {showHero ? (
        <View style={styles.hero}>
          <View style={[styles.circle, { width: 220, height: 220, right: -60, top: -20, backgroundColor: colors.teal, opacity: 0.3 }]} />
          <View style={{ flex: 1, gap: 8 }}>
            <View style={styles.deal}><Txt size={11} weight={800}>−15% this week</Txt></View>
            <Txt size={21} weight={800} color={colors.white} lineHeight={25}>Aura R9 Robot Vacuum</Txt>
            <Txt size={13} color={colors.onNavy}>Lidar mapping, vacuums and mops</Txt>
            <Tap onPress={() => router.push('/product/r9')} style={styles.view}>
              <Txt size={13} weight={800}>View · €549</Txt>
            </Tap>
          </View>
          <Float>
            <ProductArt id="r9" size={130} override={['transparent', colors.white, '#E1E9EC', colors.teal, colors.navy, colors.amber]} />
          </Float>
        </View>
      ) : null}

      {showBulk ? (
        <View style={styles.bulk}>
          <View style={[styles.circle, { width: 160, height: 160, right: -50, top: -60, backgroundColor: colors.white, opacity: 0.35 }]} />
          <Txt size={11} weight={800} color={colors.amberDeep} caps>Sites and properties</Txt>
          <Txt size={20} weight={800} lineHeight={24}>Large or custom orders, delivered on site</Txt>
          <Txt size={13} color="#4A3408" lineHeight={18}>Quotes from several suppliers, compared on unit price and delivery date.</Txt>
          <Tap onPress={() => openAgent('shop', 'Bulk order for a construction site')} style={styles.bulkBtn}>
            <Icon name="agent" size={16} color={colors.amber} />
            <Txt size={13} weight={800} color={colors.white}>Request a bulk quote</Txt>
          </Tap>
        </View>
      ) : null}

      <View style={[styles.row, { paddingHorizontal: GUTTER }]}>
        <Txt size={20} weight={800}>{cat === 'All' ? 'Popular now' : cat}</Txt>
        <Txt size={12} weight={600} color={colors.muted}>Prices in EUR</Txt>
      </View>

      {grid.length === 0 ? (
        <View style={styles.empty}>
          <Txt size={14} color={colors.muted} align="center">Nothing matches. Ask the agent to find it for you.</Txt>
        </View>
      ) : null}

      <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {grid.map((p) => {
          const inCart = !!cart[p.id];
          const fav = !!favs[p.id];
          return (
            <View key={p.id} style={[card, styles.product, { width: cardW }]}>
              <View style={[styles.art, { backgroundColor: p.tint }]}>
                <Tap onPress={() => router.push(`/product/${p.id}`)} accessibilityLabel={p.name} style={styles.artTap}>
                  <ProductArt id={p.id} size={112} />
                </Tap>
                {p.badge ? <View style={styles.pbadge}><Txt size={11} weight={800} color={colors.white}>{p.badge}</Txt></View> : null}
                <Tap onPress={() => toggleFav(p.id)} accessibilityLabel={fav ? 'Remove from saved' : 'Save'} style={styles.fav}>
                  <Icon name="heart" size={16} color={fav ? '#E5484D' : colors.navy} fill={fav ? '#E5484D' : undefined} />
                </Tap>
              </View>
              <View style={{ paddingHorizontal: 6, paddingBottom: 4, gap: 6 }}>
                <Txt size={11} weight={800} color={colors.tealDark} caps>{p.cat}</Txt>
                <Tap onPress={() => router.push(`/product/${p.id}`)}>
                  <Txt size={14} weight={800} lineHeight={18} numberOfLines={2} style={{ minHeight: 36 }}>{p.name}</Txt>
                </Tap>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Icon name="star" size={12} color={colors.amberDark} />
                  <Txt size={12} weight={700} color={colors.muted}>{p.rating} · {p.sellers.length} sellers</Txt>
                </View>
                <View style={styles.row}>
                  <View>
                    <Txt size={16} weight={800}>{money(p.price)}</Txt>
                    {p.was ? <Txt size={11} color={colors.muted} style={{ textDecorationLine: 'line-through' }}>{money(p.was)}</Txt> : null}
                  </View>
                  <Tap onPress={() => addToCart(p.id)} accessibilityLabel="Add to cart" style={[styles.add, { backgroundColor: inCart ? colors.tealLight : colors.navy }]}>
                    <Icon name={inCart ? 'check' : 'plus'} size={18} color={inCart ? colors.tealDark : colors.white} strokeWidth={2.6} />
                  </Tap>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.trust}>
        <Icon name="shield" size={24} color={colors.tealDark} />
        <Txt size={13} weight={600} lineHeight={18} style={{ flex: 1 }}>Every product is tested, with data sheets and verified reviews.</Txt>
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  circle: { position: 'absolute', borderRadius: 999 },
  cartBtn: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 22, height: 22, paddingHorizontal: 5, borderRadius: 11, backgroundColor: colors.amber, borderWidth: 2, borderColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  search: { flex: 1, height: 50, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.borderStrong, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  searchInput: { flex: 1, height: '100%', fontFamily: fonts[500], fontSize: 15, color: colors.navy },
  agentBtn: { width: 50, height: 50, borderRadius: 16, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  chip: { height: 38, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1.5, borderColor: colors.borderStrong, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 6 },
  hero: { marginHorizontal: GUTTER, borderRadius: 26, backgroundColor: colors.navy, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 10, overflow: 'hidden', minHeight: 180 },
  deal: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 9, backgroundColor: colors.amber },
  view: { alignSelf: 'flex-start', marginTop: 4, height: 40, paddingHorizontal: 16, borderRadius: 12, backgroundColor: colors.teal, justifyContent: 'center' },
  bulk: { marginHorizontal: GUTTER, borderRadius: 26, backgroundColor: colors.amber, padding: 18, gap: 10, overflow: 'hidden' },
  bulkBtn: { alignSelf: 'flex-start', height: 42, paddingHorizontal: 16, borderRadius: 12, backgroundColor: colors.navy, flexDirection: 'row', alignItems: 'center', gap: 8 },
  empty: { marginHorizontal: GUTTER, padding: 24, borderRadius: 22, backgroundColor: colors.surface },
  product: { borderRadius: 22, padding: 8, gap: 8 },
  art: { height: 132, borderRadius: 16 },
  artTap: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  pbadge: { position: 'absolute', left: 8, top: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: colors.navy },
  fav: { position: 'absolute', right: 6, top: 6, width: 34, height: 34, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  add: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  trust: { marginHorizontal: GUTTER, padding: 14, borderRadius: 20, backgroundColor: colors.tealLight, flexDirection: 'row', alignItems: 'center', gap: 12 },
});
