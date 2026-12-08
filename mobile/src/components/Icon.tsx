import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '@/theme';

// Line icons copied from the design (24×24 viewBox).
const ICONS = {
  pin: (
    <>
      <Path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <Circle cx="12" cy="10" r="2.5" />
    </>
  ),
  chevronDown: <Path d="m6 9 6 6 6-6" />,
  chevronRight: <Path d="m9 6 6 6-6 6" />,
  back: <Path d="M19 12H5M11 6l-6 6 6 6" />,
  warning: <Path d="M12 3 2 20h20zM12 10v4M12 17v.5" />,
  bell: <Path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" />,
  search: (
    <>
      <Circle cx="11" cy="11" r="7" />
      <Path d="m20 20-3.5-3.5" />
    </>
  ),
  sparkle: (
    <Path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM18 15l.7 1.8 1.8.7-1.8.7L18 20l-.7-1.8-1.8-.7 1.8-.7zM5 16l.5 1.2 1.2.5-1.2.5L5 19.4l-.5-1.2-1.2-.5 1.2-.5z" />
  ),
  truck: (
    <>
      <Path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" />
      <Circle cx="6" cy="18" r="2" />
      <Circle cx="17" cy="18" r="2" />
    </>
  ),
  trash: <Path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
  building: (
    <>
      <Rect x="4" y="3" width="16" height="18" rx="1.5" />
      <Path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
    </>
  ),
  roller: (
    <>
      <Rect x="4" y="3" width="13" height="5" rx="1.2" />
      <Path d="M17 5.5h3v5h-8.5v3" />
      <Rect x="10" y="13.5" width="3" height="7.5" rx="1" />
    </>
  ),
  helmet: <Path d="M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8.5V5h4v3.5" />,
  briefcase: (
    <>
      <Rect x="3" y="7" width="18" height="13" rx="2" />
      <Path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" />
    </>
  ),
  briefcasePlain: (
    <>
      <Rect x="3" y="7" width="18" height="13" rx="2" />
      <Path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </>
  ),
  bag: <Path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" />,
  gift: (
    <>
      <Rect x="3" y="8" width="18" height="4" rx="1" />
      <Path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z" />
    </>
  ),
  home: <Path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  activity: (
    <>
      <Rect x="4" y="3" width="16" height="18" rx="2" />
      <Path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  user: (
    <>
      <Circle cx="12" cy="8" r="4" />
      <Path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  star: <Path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  camera: (
    <>
      <Path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <Circle cx="12" cy="13" r="3.5" />
    </>
  ),
  calendar: (
    <>
      <Rect x="3" y="5" width="18" height="16" rx="2" />
      <Path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  check: <Path d="m5 12 5 5 9-10" />,
  chat: <Path d="M4 5h16v11H9l-5 4z" />,
  phone: (
    <Path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
  ),
  shield: <Path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" />,
  mic: (
    <>
      <Rect x="9" y="3" width="6" height="11" rx="3" />
      <Path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  cart: (
    <>
      <Path d="M3 4h2l2.4 11h10.2L20 7H6.2" />
      <Circle cx="9" cy="20" r="1.4" />
      <Circle cx="17" cy="20" r="1.4" />
    </>
  ),
  filters: (
    <>
      <Path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2" />
      <Circle cx="16" cy="6" r="2" />
      <Circle cx="10" cy="12" r="2" />
      <Circle cx="16" cy="18" r="2" />
    </>
  ),
  plus: <Path d="M12 5v14M5 12h14" />,
  box: <Path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" />,
  doc: <Path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />,
  bolt: <Path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  scale: <Path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />,
  percent: (
    <>
      <Path d="M19 5 5 19" />
      <Circle cx="7" cy="7" r="2.5" />
      <Circle cx="17" cy="17" r="2.5" />
    </>
  ),
  chart: <Path d="M4 20h16M6 16l4-5 3 3 5-7" />,
  key: (
    <>
      <Circle cx="8" cy="15" r="4" />
      <Path d="m11 12 9-9M17 6l3 3M15 8l2 2" />
    </>
  ),
  gauge: <Path d="M4 18a8 8 0 1 1 16 0M12 14l4-4" />,
  video: (
    <>
      <Rect x="3" y="6" width="13" height="12" rx="2" />
      <Path d="m16 10 5-3v10l-5-3" />
    </>
  ),
  tag: (
    <>
      <Path d="M3 12V4h8l10 10-8 8z" />
      <Circle cx="7.5" cy="8.5" r="1.5" />
    </>
  ),
  globe: (
    <>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
  language: <Path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 4-3 8-6 9M13 21l4-10 4 10M14.5 17h5" />,
  card: (
    <>
      <Rect x="3" y="6" width="18" height="14" rx="2" />
      <Path d="M3 10h18M7 15h3" />
    </>
  ),
};

export type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  /** Fill the shape instead of stroking it (stars, active tab icons). */
  filled?: boolean;
};

export function Icon({ name, size = 20, color = colors.navy, strokeWidth = 2, filled }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </Svg>
  );
}

/** Four-point "AI" sparkle used on buttons, always filled. */
export function AiSparkle({ size = 16, color = colors.amber }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 2l2.1 6.2L20 10l-5.9 1.8L12 18l-2.1-6.2L4 10l5.9-1.8z" />
      <Path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </Svg>
  );
}
