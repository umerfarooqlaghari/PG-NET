import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';

/** Bottom sheet for transparent-modal routes: dim backdrop that closes, panel that slides up. */
export function Sheet({ children, padded = true }: { children: ReactNode; padded?: boolean }) {
  const insets = useSafeAreaInsets();
  const y = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.timing(y, { toValue: 0, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [y]);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/home'));

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable onPress={close} accessibilityLabel="Close" style={StyleSheet.absoluteFill}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15,42,61,0.55)' }} />
      </Pressable>
      <Animated.View
        style={[
          styles.panel,
          { paddingBottom: insets.bottom + 24, paddingHorizontal: padded ? 20 : 0 },
          { transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: [0, 700] }) }] },
        ]}
      >
        <View style={styles.handle} />
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { maxHeight: '88%', backgroundColor: colors.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 12, gap: 16 },
  handle: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: colors.borderStrong },
});
