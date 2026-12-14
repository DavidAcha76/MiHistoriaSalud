import React, { useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme/colors';
import { gradient, shadow } from '../theme/effects';
import { HealthIllustration } from './HealthIllustration';
import { BrandLogo } from './BrandLogo';
import { Enter, useMotionValue } from './Motion';
import type { PressState } from './ui';

const pageWidth = 36;
const slides = [
  {
    art: 'heart',
    title: 'Tu salud,', accent: 'en un solo lugar.',
    description: 'Organiza tus consultas, medicamentos y documentos de salud en Clinia.'
  },
  {
    art: 'medicine',
    title: 'Tus medicinas,', accent: 'a tiempo.',
    description: 'Consulta tus horarios y anota cada toma de tus medicamentos.'
  },
  {
    art: 'records',
    title: 'Tu historial,', accent: 'siempre a mano.',
    description: 'Guarda tus recetas y resultados para la próxima consulta.'
  }
] as const;

function Showcase() {
  const { width, height } = useLayout();
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const angle = useMotionValue(index, -1, 1600);
  const marker = useMotionValue(index);
  const size = Math.round(Math.min(492, width * 0.31, Math.max(250, height * 0.48)));
  const fontSize = Math.round(Math.min(56, width * 0.038, Math.max(36, height * 0.061)));

  return <ScrollView style={styles.panel} contentContainerStyle={styles.panelContent}>
    <View style={[styles.logo, { marginLeft: width * 0.036 }]}>
      <BrandLogo size={52} withName tagline={false} />
    </View>
    <View style={styles.showcase}>
      <View aria-hidden style={[styles.stage, { width: size, height: size * 0.75 }]}>
        {[1.08, 1.38, 1.68].map((scale, i) => {
          const start = [68, -98, 40][i];
          const rotate = angle.interpolate({ inputRange: [0, 1], outputRange: [`${start}deg`, `${start + (i === 1 ? -20 : 24)}deg`] });
          return <Animated.View key={scale} style={[styles.orbit, {
            width: size * scale, height: size * scale, borderRadius: size,
            borderColor: `rgba(139, 238, 233, ${0.14 - i * 0.044})`, transform: [{ rotate }]
          }]}>
            <View style={styles.light} />
          </Animated.View>;
        })}
        <Enter key={index} style={StyleSheet.absoluteFill} offset={18}>
          <HealthIllustration name={slide.art} width={size} />
        </Enter>
      </View>
      <Enter key={index} accessibilityLiveRegion="polite" style={[styles.caption, { marginTop: height < 760 ? 24 : 42 }]}>
        <Text style={[styles.headline, { fontSize, lineHeight: Math.round(fontSize * 1.14) }]}>
          {slide.title}{'\n'}<Text style={styles.accent}>{slide.accent}</Text>
        </Text>
        <Text style={styles.description}>{slide.description}</Text>
      </Enter>
      <View style={styles.pages}>
        <Animated.View aria-hidden style={[styles.current, { transform: [{ translateX: Animated.multiply(marker, pageWidth) }] }]} />
        {slides.map((item, i) => (
          <Pressable key={item.title} accessibilityRole="button"
            accessibilityLabel={`Ver presentación ${i + 1} de ${slides.length}. ${item.title} ${item.accent}`}
            accessibilityState={{ selected: index === i }}
            onPress={() => setIndex(i)} style={styles.pageButton}>
            {(state) => <View style={[styles.dot, (state as PressState).hovered && styles.dotHovered, index === i && styles.hidden]} />}
          </Pressable>
        ))}
      </View>
    </View>
  </ScrollView>;
}

type AuthProps = React.PropsWithChildren<{ title: string; subtitle: string; footer?: React.ReactNode }>;

export function AuthScreen({ title, subtitle, footer, children }: AuthProps) {
  const navigation = useNavigation();
  const { width, height, largeText } = useLayout();
  const wide = width >= 900 && !largeText;
  const back = navigation.canGoBack();
  const showArt = !wide && !back && !largeText && height >= 600;

  return <SafeAreaView style={styles.root}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.columns}>
      {wide ? <Showcase /> : null}
      <ScrollView style={styles.formPane} contentContainerStyle={[styles.formContent, !wide && styles.narrowContent, (height < 740 || back) && styles.shortContent]}
        keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <View style={styles.form}>
          {!wide || back ? <View style={[styles.top, (height < 740 || back) && styles.shortTop]}>
            {back ? <Pressable accessibilityRole="button" accessibilityLabel="Volver a la pantalla anterior"
              onPress={() => navigation.goBack()} style={styles.back}>
              <MaterialCommunityIcons name="arrow-left" size={21} color={colors.primary} />
              <Text style={styles.backLabel}>Volver</Text>
            </Pressable> : null}
            {!wide ? <BrandLogo withName size={back ? 36 : 44} tagline={false} /> : null}
            {showArt ? <Enter aria-hidden>
              <HealthIllustration name="heart" width={width < 360 || height < 740 ? 96 : 132} />
            </Enter> : null}
          </View> : null}
          <Enter style={[styles.heading, wide && styles.wideHeading]}>
            <Text accessibilityRole="header" style={[styles.title, wide && styles.wideTitle]}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </Enter>
          <Enter delay={65}>{children}</Enter>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  columns: { flex: 1, flexDirection: 'row' },
  panel: {
    flex: 1, backgroundColor: '#0C2938', borderRightWidth: 1, borderColor: '#1C3A4D',
    ...gradient(Platform.OS === 'web'
      ? 'radial-gradient(ellipse at 48% 39%, rgba(21, 181, 188, 0.30), transparent 53%), radial-gradient(ellipse at 0% 4%, #12474B, transparent 60%), linear-gradient(155deg, #0D3342, #102C46 56%, #0B2033)'
      : 'linear-gradient(155deg, #104447 0%, #103C50 40%, #0B2033 100%)')
  },
  panelContent: { flexGrow: 1, overflow: 'hidden', paddingTop: 28, paddingBottom: 32 },
  logo: { alignSelf: 'flex-start' },
  showcase: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, paddingTop: 36 },
  stage: { alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' },
  orbit: { position: 'absolute', borderWidth: 1, alignItems: 'center' },
  light: { position: 'absolute', top: -3, width: 6, height: 6, borderRadius: 3, backgroundColor: '#9BF8E7', ...shadow('0px 0px 12px 2px rgba(101, 244, 226, 0.55)') },
  caption: { alignItems: 'center', width: '100%', gap: 18 },
  headline: { fontFamily: fonts.bold, color: colors.text, textAlign: 'center', letterSpacing: -1.6 },
  accent: { color: colors.primary },
  description: { maxWidth: 420, textAlign: 'center', fontFamily: fonts.medium, color: '#C1D7E4', fontSize: 18, lineHeight: 28 },
  pages: { flexDirection: 'row', marginTop: 18 },
  pageButton: { width: pageWidth, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#597C90' },
  dotHovered: { backgroundColor: colors.accent },
  current: { position: 'absolute', left: 3, top: 20, width: pageWidth - 6, height: 8, borderRadius: 4, backgroundColor: colors.primary, pointerEvents: 'none' },
  hidden: { opacity: 0 },
  formPane: { flex: 1 },
  formContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40, paddingVertical: 36 },
  narrowContent: { paddingHorizontal: 24, paddingVertical: 22, ...gradient('linear-gradient(165deg, rgba(34, 167, 163, 0.15) 0%, rgba(34, 167, 163, 0) 42%)') },
  shortContent: { paddingVertical: 14 },
  shortTop: { marginBottom: 12 },
  form: { width: '100%', maxWidth: 440 },
  top: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingRight: 12 },
  backLabel: { color: colors.primary, fontFamily: fonts.semibold, fontSize: 16 },
  heading: { marginBottom: 24, gap: 8 },
  wideHeading: { marginBottom: 32, gap: 10 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 32, letterSpacing: -0.9, lineHeight: 40 },
  wideTitle: { fontSize: 40, lineHeight: 50, letterSpacing: -1.2 },
  subtitle: { color: colors.muted, fontFamily: fonts.regular, fontSize: 17, lineHeight: 26 },
  footer: { marginTop: 30 }
});
