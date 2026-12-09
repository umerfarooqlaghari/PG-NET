import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { Txt } from '@/components/Txt';
import { IconTile, PrimaryButton, ProductArt, Tap } from '@/components/ui';
import { money, PMAP } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { card, colors } from '@/theme';

/** Shown when the user closes a chat after a request: related products and one related service. */
export default function Related() {
  const { related, cart, addToCart, openAgent } = useApp();
  if (!related) return null;

  return (
    <Sheet padded={false}>
      <View style={{ paddingHorizontal: 20, gap: 4 }}>
        <Txt size={22} weight={800}>Before you go</Txt>
        <Txt size={14} color={colors.muted} lineHeight={20}>Related to your request: {related.title}</Txt>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20, paddingBottom: 6 }}>
        {related.ids.map((id) => {
          const p = PMAP[id];
          const inCart = !!cart[id];
          return (
            <View key={id} style={[card, { width: 150, borderRadius: 20, padding: 8, gap: 8 }]}>
              <Tap onPress={() => { router.back(); setTimeout(() => router.push(`/product/${id}`), 300); }} accessibilityLabel={p.name} style={{ height: 92, borderRadius: 14, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}>
                <ProductArt id={id} size={80} />
              </Tap>
              <Txt size={13} weight={800} lineHeight={17} numberOfLines={2} style={{ paddingHorizontal: 4, minHeight: 34 }}>{p.name}</Txt>
              <View style={{ paddingHorizontal: 4, paddingBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Txt size={14} weight={800}>{money(p.price)}</Txt>
                <Tap onPress={() => addToCart(id)} style={{ height: 32, paddingHorizontal: 10, borderRadius: 10, justifyContent: 'center', backgroundColor: inCart ? colors.tealLight : colors.navy }}>
                  <Txt size={12} weight={800} color={inCart ? colors.tealDark : colors.white}>{inCart ? 'Added' : 'Add'}</Txt>
                </Tap>
              </View>
            </View>
          );
        })}
      </ScrollView>
      <Tap
        onPress={() => { router.back(); setTimeout(() => openAgent('home', related.text), 300); }}
        style={{ marginHorizontal: 20, borderRadius: 18, backgroundColor: colors.tealLight, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <IconTile name="agent" color={colors.tealDark} size={40} radius={13} iconSize={20} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={11} weight={800} color={colors.tealDark} caps>Related service</Txt>
          <Txt size={14} weight={800}>{related.service}</Txt>
        </View>
        <Icon name="chevRight" size={18} strokeWidth={2.4} />
      </Tap>
      <PrimaryButton label="Done" style={{ marginHorizontal: 20 }} onPress={() => router.back()} />
    </Sheet>
  );
}
