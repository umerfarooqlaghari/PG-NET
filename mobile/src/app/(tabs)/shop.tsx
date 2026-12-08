import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { ChipRow, ScreenScroll, Tap } from '@/components/ui';
import { colors, fonts } from '@/theme';

const CATS = ['Cleaning', 'Construction', 'Building services', 'Hardware', 'Robots'] as const;

const SELLERS = [
  { name: 'ProClean Supply', meta: 'Arrives Thu · ★ 4.9', price: '€2,890', best: true },
  { name: 'EdilMarket', meta: 'Arrives Mon · ★ 4.7', price: '€3,040' },
  { name: 'TecnoFacility', meta: 'Arrives Fri · ★ 4.8', price: '€3,185' },
];

export default function Shop() {
  const [cat, setCat] = useState<(typeof CATS)[number]>('Cleaning');
  const [cart, setCart] = useState(2);

  return (
    <ScreenScroll gap={16}>
      <View style={styles.between}>
        <Txt size={30} weight={800}>
          Shop
        </Txt>
        <Tap style={styles.cart} accessibilityLabel={`Cart, ${cart} items`}>
          <Icon name="cart" size={20} />
          <View style={styles.cartBadge}>
            <Txt size={11} weight={800}>
              {cart}
            </Txt>
          </View>
        </Tap>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={styles.search}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            placeholder="Products, materials, equipment"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Search products"
            style={styles.searchInput}
          />
        </View>
        <Tap style={styles.filter} accessibilityLabel="Filters">
          <Icon name="filters" size={20} color={colors.white} />
        </Tap>
      </View>

      <ChipRow items={CATS} value={cat} onChange={setCat} />

      <View style={[styles.between, { alignItems: 'baseline' }]}>
        <Txt size={18} weight={800}>
          Best value in Italy
        </Txt>
        <Txt size={12} weight={600} color={colors.muted}>
          Prices in EUR
        </Txt>
      </View>

      <View style={styles.product}>
        <View style={styles.photo}>
          <Txt size={12} weight={700} color={colors.muted}>
            Product photo
          </Txt>
          <View style={styles.aiPick}>
            <Txt size={11} weight={800} style={{ letterSpacing: 0.4 }}>
              AI PICK · SAVE €295
            </Txt>
          </View>
        </View>
        <View style={{ paddingTop: 14, paddingHorizontal: 16, paddingBottom: 6, gap: 2 }}>
          <Txt size={16} weight={800}>
            Scrubber-dryer, 50 L tank
          </Txt>
          <Txt size={12} weight={500} color={colors.muted}>
            Compared across 3 sellers · delivered on site
          </Txt>
        </View>
        <View style={{ paddingHorizontal: 8, paddingTop: 4, paddingBottom: 10 }}>
          {SELLERS.map((s, i) => (
            <View
              key={s.name}
              style={[
                styles.seller,
                s.best && { backgroundColor: colors.tealLight, borderRadius: 14 },
                i === 2 && { borderTopWidth: 1, borderTopColor: colors.border },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Txt size={14} weight={s.best ? 800 : 700}>
                  {s.name}
                </Txt>
                <Txt size={12} weight={s.best ? 600 : 500} color={s.best ? colors.tealDark : colors.muted}>
                  {s.meta}
                </Txt>
              </View>
              <Txt size={s.best ? 16 : 15} weight={s.best ? 800 : 700} color={s.best ? colors.navy : colors.navySoft}>
                {s.price}
              </Txt>
              {s.best ? (
                <Tap
                  style={styles.add}
                  onPress={() => setCart((c) => c + 1)}
                  accessibilityLabel={`Add ${s.name} offer to cart`}
                >
                  <Icon name="plus" size={18} color={colors.white} strokeWidth={2.6} />
                </Tap>
              ) : (
                <View style={{ width: 36 }} />
              )}
            </View>
          ))}
        </View>
      </View>

      <Tap style={styles.bulk} onPress={() => router.push('/agent')}>
        <View style={styles.bulkIcon}>
          <Icon name="box" size={22} color={colors.white} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={15} weight={800} color={colors.white}>
            Ordering for a site?
          </Txt>
          <Txt size={12} weight={500} color={colors.dot}>
            Bulk or custom orders, delivered on site
          </Txt>
        </View>
        <Icon name="chevronRight" size={18} color={colors.white} strokeWidth={2.4} />
      </Tap>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cart: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: colors.amber,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
  },
  searchInput: { flex: 1, minWidth: 0, fontFamily: fonts[500], fontSize: 15, color: colors.navy, paddingVertical: 0 },
  filter: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  product: { borderWidth: 1, borderColor: colors.border, borderRadius: 22, overflow: 'hidden' },
  photo: { height: 140, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  aiPick: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: colors.amber,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  seller: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 8 },
  add: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.navy,
  },
  bulkIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.navySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
