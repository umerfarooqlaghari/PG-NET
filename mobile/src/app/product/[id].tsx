import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Float, IconButton, PrimaryButton, ProductArt, Tap } from '@/components/ui';
import { money, PMAP, round2 } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = PMAP[id ?? ''] ?? PMAP.r9;
  const insets = useSafeAreaInsets();
  const { favs, toggleFav, addToCart, openAgent } = useApp();
  const [seller, setSeller] = useState(0);
  const [qty, setQty] = useState(1);
  const fav = !!favs[p.id];
  const close = () => (router.canGoBack() ? router.back() : router.replace('/shop'));

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.stage, { backgroundColor: p.tint, paddingTop: insets.top }]}>
          <View style={styles.halo} />
          <Float><ProductArt id={p.id} size={220} /></Float>
          <View style={[styles.topBtns, { top: insets.top + 8 }]}>
            <IconButton icon="back" label="Back" onPress={close} bg={colors.white} />
            <Tap onPress={() => toggleFav(p.id)} accessibilityLabel={fav ? 'Remove from saved' : 'Save'} style={styles.favBtn}>
              <Icon name="heart" size={20} color={fav ? '#E5484D' : colors.navy} fill={fav ? '#E5484D' : undefined} />
            </Tap>
          </View>
        </View>

        <View style={styles.body}>
          <View style={{ gap: 6 }}>
            <Txt size={12} weight={800} color={colors.tealDark} caps>{p.cat}</Txt>
            <Txt size={24} weight={800} lineHeight={29}>{p.name}</Txt>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name="star" size={14} color={colors.amberDark} />
              <Txt size={13} weight={700} color={colors.muted}>{p.rating} · {p.reviews} verified reviews</Txt>
            </View>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {p.specs.map((s) => (
              <View key={s} style={styles.spec}><Txt size={12} weight={700}>{s}</Txt></View>
            ))}
          </View>

          <View style={{ gap: 8 }}>
            <Txt size={15} weight={800}>Compare sellers</Txt>
            {p.sellers.map(([name, meta, price], k) => {
              const on = seller === k;
              return (
                <Tap key={name} onPress={() => setSeller(k)} accessibilityRole="radio" accessibilityState={{ selected: on }} style={[styles.seller, { borderColor: on ? colors.teal : colors.border }]}>
                  <View style={[styles.radio, { borderColor: on ? colors.teal : colors.dot }]}>
                    {on ? <View style={styles.radioDot} /> : null}
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Txt size={14} weight={800}>{name}</Txt>
                    <Txt size={12} color={colors.muted}>{meta}</Txt>
                  </View>
                  <Txt size={15} weight={800}>{money(price)}{k === 0 ? ' · best' : ''}</Txt>
                </Tap>
              );
            })}
          </View>

          <PrimaryButton label="Ask the agent about this" icon="agent" bg={colors.white} fg={colors.navy} height={50} style={{ borderWidth: 1.5, borderColor: colors.navy }} onPress={() => openAgent('product', undefined, p.id)} />
        </View>
      </ScrollView>

      <View style={[styles.bar, { paddingBottom: insets.bottom + 14 }]}>
        <View style={styles.stepper}>
          <Tap onPress={() => setQty((q) => Math.max(1, q - 1))} accessibilityLabel="Less" style={styles.stepBtn}><Icon name="minus" size={18} strokeWidth={2.6} /></Tap>
          <Txt size={16} weight={800} style={{ width: 22, textAlign: 'center' }}>{qty}</Txt>
          <Tap onPress={() => setQty((q) => q + 1)} accessibilityLabel="More" style={styles.stepBtn}><Icon name="plus" size={18} strokeWidth={2.6} /></Tap>
        </View>
        <PrimaryButton
          label={`Add to cart · ${money(round2(p.sellers[seller][2] * qty))}`}
          height={52}
          style={{ flex: 1 }}
          onPress={() => {
            addToCart(p.id, qty);
            close();
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { height: 340, alignItems: 'center', justifyContent: 'center' },
  halo: { position: 'absolute', width: 250, height: 250, borderRadius: 125, backgroundColor: 'rgba(255,255,255,0.6)' },
  topBtns: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  favBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  body: { marginTop: -24, backgroundColor: colors.white, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 20, paddingTop: 22, gap: 16 },
  spec: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: colors.surface },
  seller: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 16, borderWidth: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.teal },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.white },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 52, paddingHorizontal: 6, borderRadius: 16, backgroundColor: colors.surface },
  stepBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
});
