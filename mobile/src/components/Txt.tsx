import { Text, TextProps, TextStyle } from 'react-native';
import { colors, fonts, FontWeight } from '@/theme';

type Props = TextProps & {
  size?: number;
  weight?: FontWeight;
  color?: string;
  /** Uppercase eyebrow label with letter spacing. */
  caps?: boolean;
  lineHeight?: number;
  align?: TextStyle['textAlign'];
};

/**
 * Text with the Plus Jakarta Sans family picked per weight.
 * Android ignores fontWeight on custom fonts, so each weight is its own family.
 */
export function Txt({
  size = 14,
  weight = 500,
  color = colors.navy,
  caps,
  lineHeight,
  align,
  style,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fonts[weight],
          fontSize: size,
          color,
          lineHeight,
          textAlign: align,
        },
        caps && { textTransform: 'uppercase', letterSpacing: size * 0.08 },
        size >= 22 && { letterSpacing: -size * 0.02 },
        style,
      ]}
    />
  );
}
