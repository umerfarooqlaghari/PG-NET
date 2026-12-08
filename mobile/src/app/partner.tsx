import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AiSparkle, Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CircleButton, goBack, ScreenScroll, Tap } from '@/components/ui';
import { colors, fonts } from '@/theme';

export default function Partner() {
  const [online, setOnline] = useState(true);
  const [price, setPrice] = useState('€0.54');
  const [sent, setSent] = useState(false);
  const [left, setLeft] = useState(4 * 60 + 52); // reply countdown
  const [onSite, setOnSite] = useState(60 + 42); // minutes on site

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    const id2 = setInterval(() => setOnSite((m) => m + 1), 60000);
    return () => {
      clearInterval(id);
      clearInterval(id2);
    };
  }, []);

  const countdown = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const siteTime = `${String(Math.floor(onSite / 60)).padStart(2, '0')}:${String(onSite % 60).padStart(2, '0')}`;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.navy }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />
      <ScreenScroll gap={16} bottomInset style={{ backgroundColor: colors.navy }}>
        <View style={styles.between}>
          <View style={[styles.inline, { gap: 12, flexShrink: 1 }]}>
            <CircleButton
              icon="back"
              label="Back to customer app"
              bg={colors.navySoft}
              iconColor={colors.white}
              onPress={() => goBack('/account')}
            />
            <View style={{ flexShrink: 1 }}>
              <Txt size={12} weight={700} color={colors.dot} caps style={{ letterSpacing: 0.7 }}>
                Partner
              </Txt>
              <Txt size={18} weight={800} color={colors.white} numberOfLines={1}>
                Brillo Service
              </Txt>
            </View>
          </View>
          <Tap
            onPress={() => setOnline((o) => !o)}
            accessibilityRole="switch"
            accessibilityState={{ checked: online }}
            style={[styles.status, { backgroundColor: online ? colors.teal : colors.navySoft }]}
          >
            <View style={[styles.statusDot, { backgroundColor: online ? colors.navy : colors.mutedLight }]} />
            <Txt size={14} weight={800} color={online ? colors.navy : colors.dot}>
              {online ? 'Online' : 'Offline'}
            </Txt>
          </Tap>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Stat label="This week" value="€3,420" sub="14 jobs · ★ 4.9" subColor={colors.tealBright} />
          <Stat label="Pro plan" value="4%" sub="commission · tier 3" subColor={colors.amber} />
        </View>

        {/* Incoming AI request */}
        <View style={styles.request}>
          <View style={styles.between}>
            <View style={styles.inline}>
              <AiSparkle size={14} color={colors.tealDark} />
              <Txt size={12} weight={800} color={colors.tealDark} caps>
                New request from AI
              </Txt>
            </View>
            <Txt size={12} weight={700} color={colors.muted}>
              Reply in {countdown}
            </Txt>
          </View>
          <View style={{ gap: 4 }}>
            <Txt size={18} weight={800}>
              Office deep clean · 420 m²
            </Txt>
            <Txt size={13} weight={500} color={colors.muted}>
              Via Roma 12 · 1.2 km · Mon 08:00 · then weekly
            </Txt>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {['Photo 1', 'Photo 2'].map((p) => (
              <View key={p} style={[styles.photo, { backgroundColor: colors.tealLight }]}>
                <Txt size={11} weight={700} color={colors.tealDark}>
                  {p}
                </Txt>
              </View>
            ))}
            <View style={[styles.photo, { backgroundColor: colors.surface }]}>
              <Txt size={12} weight={700} color={colors.muted}>
                +4
              </Txt>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-end' }}>
            <View style={{ flex: 1, gap: 6 }}>
              <Txt size={12} weight={700} color={colors.muted}>
                Your price per m²
              </Txt>
              <TextInput
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
                accessibilityLabel="Your price per m²"
                style={styles.priceInput}
              />
            </View>
            <Tap
              style={[styles.send, sent && { backgroundColor: colors.teal }]}
              onPress={() => setSent(true)}
            >
              {sent && <Icon name="check" size={16} color={colors.navy} strokeWidth={3} />}
              <Txt size={15} weight={800} color={sent ? colors.navy : colors.white}>
                {sent ? 'Sent' : 'Send price'}
              </Txt>
            </Tap>
          </View>
        </View>

        {/* On-site job */}
        <View style={styles.onSite}>
          <View style={styles.between}>
            <View style={{ gap: 2, flexShrink: 1 }}>
              <Txt size={12} weight={700} color={colors.tealBright}>
                On site now · checked in 06:15
              </Txt>
              <Txt size={16} weight={800} color={colors.white}>
                Warehouse floors, Sesto
              </Txt>
            </View>
            <Txt size={22} weight={800} color={colors.white} style={{ letterSpacing: 0.4 }}>
              {siteTime}
            </Txt>
          </View>
          <Tap style={styles.checkout}>
            <Txt size={15} weight={800}>
              Check out & upload report
            </Txt>
          </Tap>
          <Txt size={12} color={colors.dot} lineHeight={17}>
            Upload the site report within 3 hours of check-out, or our team will follow up.
          </Txt>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {['Licence', 'Insurance', 'Safety cert.'].map((d) => (
            <View key={d} style={styles.docChip}>
              <Icon name="check" size={14} color={colors.teal} strokeWidth={3} />
              <Txt size={12} weight={700} color={colors.dot}>
                {d}
              </Txt>
            </View>
          ))}
        </View>
      </ScreenScroll>
    </KeyboardAvoidingView>
  );
}

function Stat({ label, value, sub, subColor }: { label: string; value: string; sub: string; subColor: string }) {
  return (
    <View style={styles.stat}>
      <Txt size={12} weight={600} color={colors.dot}>
        {label}
      </Txt>
      <Txt size={26} weight={800} color={colors.white}>
        {value}
      </Txt>
      <Txt size={12} weight={700} color={subColor}>
        {sub}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  status: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  stat: { flex: 1, borderRadius: 20, backgroundColor: colors.navySoft, paddingVertical: 14, paddingHorizontal: 16, gap: 4 },
  request: { borderRadius: 24, backgroundColor: colors.white, padding: 16, gap: 14 },
  photo: { flex: 1, height: 64, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  priceInput: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    fontFamily: fonts[800],
    fontSize: 17,
    color: colors.navy,
  },
  send: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.navy,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onSite: { borderRadius: 24, backgroundColor: colors.navySoft, padding: 16, gap: 12 },
  checkout: {
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docChip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.navySoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
