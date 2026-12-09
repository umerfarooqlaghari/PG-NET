import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { Txt } from '@/components/Txt';
import { PrimaryButton, ProductArt, Tap } from '@/components/ui';
import { money, PMAP, round2 } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

export default function Cart() {
  const { cart, cartTotal, setQty, checkout, openAgent } = useApp();
  const ids = Object.keys(cart);

  return (
    <Sheet>
      <Txt size={24} weight={800}>Your cart</Txt>
      {ids.length === 0 ? (
        <View style={{ alignItems: 'center', gap: 10, paddingVertical: 24 }}>
          <Icon name="cart" size={40} color={colors.mutedLight} strokeWidth={1.6} />
          <Txt size={15} weight={700}>Nothing here yet</Txt>
          <Txt size={13} color={colors.muted} align="center">Add products, or ask the agent to build a kit.</Txt>
          <PrimaryButton label="Ask the agent" icon="agent" height={46} style={{ paddingHorizontal: 20, marginTop: 6 }} onPress={() => { router.back(); setTimeout(() => openAgent('shop'), 300); }} />
        </View>
      ) : (
        <>
          <ScrollView style={{ maxHeight: 380 }} contentContainerStyle={{ gap: 10 }}>
            {ids.map((id) => {
              const p = PMAP[id];
              return (
                <View key={id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, borderRadius: 18, backgroundColor: colors.surface }}>
                  <View style={{ width: 60, height: 60, borderRadius: 14, backgroundColor: p.tint }}><ProductArt id={id} size={60} /></View>
                  <View style={{ flex: 1, gap: 3 }}>
                    <Txt size={14} weight={800} numberOfLines={2}>{p.name}</Txt>
                    <Txt size={13} weight={700} color={colors.tealDark}>{money(round2(p.price * cart[id]))}</Txt>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 12 }}>
                    <Tap onPress={() => setQty(id, -1)} accessibilityLabel="Less" style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}><Icon name="minus" size={15} strokeWidth={2.6} /></Tap>
                    <Txt size={14} weight={800} style={{ minWidth: 16, textAlign: 'center' }}>{cart[id]}</Txt>
                    <Tap onPress={() => setQty(id, 1)} accessibilityLabel="More" style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" size={15} strokeWidth={2.6} /></Tap>
                  </View>
                </View>
              );
            })}
          </ScrollView>
          <View style={{ gap: 6 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Txt size={14} color={colors.muted}>Delivery</Txt>
              <Txt size={14} weight={700} color={colors.tealDark}>Free</Txt>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Txt size={18} weight={800}>Total</Txt>
              <Txt size={18} weight={800}>{money(cartTotal)}</Txt>
            </View>
          </View>
          <PrimaryButton label={`Place order · ${money(cartTotal)}`} onPress={() => { checkout(); router.back(); }} />
        </>
      )}
    </Sheet>
  );
}
