import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '@/theme';

/**
 * Stylised city map drawn with SVG (blocks, streets, a park).
 * It fills its box with "slice" so it scales to any phone width.
 * `children` are SVG elements drawn in the same 390-wide coordinate space.
 */
export function MapBackground({
  height,
  viewHeight,
  children,
}: {
  height: number;
  viewHeight: number;
  children?: ReactNode;
}) {
  return (
    <View style={{ height, backgroundColor: colors.mapBg, overflow: 'hidden' }}>
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 390 ${viewHeight}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <Path
          d="M0 0h110v120H0zM140 0h120v90H140zM290 0h100v150H290zM0 150h80v130H0zM110 130h130v120H110zM270 180h120v110H270zM0 310h150v130H0zM180 290h80v150H180zM290 320h100v120H290z"
          fill="#DDE5EC"
        />
        <Path d="M290 320h100v120H290z" fill="#D3EFEC" />
        <Path
          d="M-10 125 400 165M125 -10 95 450M265 -10 278 450M-10 295 400 300M0 40 400 15"
          stroke="#FFFFFF"
          strokeWidth={12}
          fill="none"
        />
        <Path d="M50 -10 30 450M335 -10 360 450" stroke="#FFFFFF" strokeWidth={6} fill="none" />
        {children}
      </Svg>
    </View>
  );
}

/** Expanding teal ring used for "live" markers. */
export function PulseRing({ size = 52, color = colors.teal }: { size?: number; color?: string }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(v, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] }),
          transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.6] }) }],
        },
      ]}
    />
  );
}

/** Small pulsing dot (agent status). */
export function PulseDot({ color = colors.teal }: { color?: string }) {
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 0.3, duration: 700, useNativeDriver: true }),
        Animated.timing(v, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <Animated.View
      style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color, opacity: v }}
    />
  );
}

/** Ring spinner (step in progress). */
export function Spinner({ size = 26 }: { size?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(v, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 3,
        borderColor: colors.tealLight,
        borderTopColor: colors.teal,
        transform: [{ rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }],
      }}
    />
  );
}
