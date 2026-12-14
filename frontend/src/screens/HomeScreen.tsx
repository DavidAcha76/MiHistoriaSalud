import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText as Text } from '../components/AppText';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { apiRequest } from '../api/client';
import { AppTitle, Card, EmptyState, FormError, IconBadge, Grid, LoadingState, PrimaryButton, Screen, SecondaryButton, SectionTitle, type PressState } from '../components/ui';
import { ProfileSelector } from '../components/ProfileSelector';
import { useProfiles } from '../context/ProfileContext';
import { useAuth } from '../context/AuthContext';
import type { HealthEvent, PagedEvents } from '../types/domain';
import { colors, fonts, shadows } from '../theme/colors';
import { shadow } from '../theme/effects';
import { HealthIllustration } from '../components/HealthIllustration';
import { Enter } from '../components/Motion';
import { BrandLogo } from '../components/BrandLogo';
import { useLayout } from '../hooks/useLayout';
import { eventIcon, eventTone, eventTypeLabel, readableDate, todayLabel } from '../utils/presentation';

const shortcuts = [
  { icon: 'pill', tone: 'primary', label: 'Mis medicamentos', short: 'Medicamentos', hint: 'Horarios y tomas', route: 'Medicinas' },
  { icon: 'clipboard-text-outline', tone: 'accent', label: 'Mi historial', short: 'Mi historial', hint: 'Registros por fecha', route: 'Historial' },
  { icon: 'file-document-outline', tone: 'ai', label: 'Mis documentos', short: 'Documentos', hint: 'Recetas y exámenes', route: 'Documents' },
  { icon: 'stethoscope', tone: 'warning', label: 'Preparar mi consulta', short: 'Mi consulta', hint: 'Resumen para el médico', route: 'Summary' }
] as const;

export function HomeScreen({ navigation }: any) {
  const { selectedProfile, loading: profilesLoading, canEdit } = useProfiles();
  const { user } = useAuth();
  const { sidebarMode, contentWidth, largeText, twoColumns } = useLayout();
  const [recent, setRecent] = useState<HealthEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  useFocusEffect(useCallback(() => {
    let active = true;
    setRecent([]); setError('');
    if (!selectedProfile) { setLoading(false); return; }
    setLoading(true);
    apiRequest<PagedEvents>(`/profiles/${selectedProfile.id}/events?pageSize=3`).then((data) => {
      if (active) setRecent(data.items);
    }).catch(() => { if (active) setError('No pudimos cargar tus últimos registros. Revisa tu conexión e inténtalo de nuevo.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [selectedProfile?.id, reload]));

  const split = !largeText && contentWidth >= 860;
  const showArt = !largeText && contentWidth >= 320;
  const notices = <Pressable accessibilityRole="button" accessibilityLabel="Ver avisos y recordatorios" onPress={() => navigation.navigate('Notifications')} style={(state) => [styles.notice, (state as PressState).hovered && styles.noticeHovered]}><MaterialCommunityIcons name="bell-outline" size={22} color={colors.primary} /><Text style={styles.noticeText}>Avisos</Text></Pressable>;

  const hero = <Card tone="hero" style={[styles.hero, twoColumns && styles.heroWide]}>
    <View style={styles.heroRow}>
      <View style={styles.heroCopy}>
        <Text accessibilityRole="header" style={[styles.welcomeTitle, twoColumns && styles.welcomeWide]}>Tu salud al día</Text>
        <Text style={styles.welcomeText}>Guarda una consulta, un síntoma o un resultado.</Text>
      </View>
      {showArt && !twoColumns ? <HealthIllustration name="heart" width={88} /> : null}
    </View>
    <View style={twoColumns ? styles.heroActionWide : undefined}>
      <PrimaryButton title="+ Añadir un registro de salud" onPress={() => navigation.navigate('EventForm')} disabled={!selectedProfile || !canEdit} />
    </View>
    {!canEdit ? <Text style={styles.readOnly}>Tu permiso sobre este perfil es solo de consulta.</Text> : null}
    {twoColumns ? <View aria-hidden style={styles.heroArt}>
      <View style={styles.outerRing} /><View style={styles.innerRing} />
      <Enter delay={90}><HealthIllustration name="heart" width={208} /></Enter>
    </View> : null}
  </Card>;

  const quickActions = <>
    <SectionTitle>Accesos rápidos</SectionTitle>
    <Grid gap={12} columns={largeText || contentWidth < 310 ? 1 : 2}>
      {shortcuts.map(({ icon, tone, label, short, hint, route }) => (
        <Pressable key={route} accessibilityRole="button" accessibilityLabel={`${label}. ${hint}`}
          onPress={() => navigation.navigate(route)}
          style={(state) => [styles.shortcut, twoColumns && styles.shortcutWide,
            (state as PressState).hovered && styles.shortcutHover, state.pressed && styles.shortcutPressed]}>
          <View style={styles.shortcutTop}>
            <IconBadge icon={icon} tone={tone} size={twoColumns ? 44 : 38} />
            <MaterialCommunityIcons name="arrow-top-right" size={19} color={colors.muted} />
          </View>
          <Text style={[styles.shortcutLabel, twoColumns && styles.shortcutLabelWide]}>{twoColumns || largeText ? label : short}</Text>
          {twoColumns || largeText ? <Text style={styles.hint}>{hint}</Text> : null}
        </Pressable>
      ))}
    </Grid>
  </>;

  const recentRecords = <>
    <SectionTitle>Últimos registros</SectionTitle>
    {loading || profilesLoading ? <LoadingState /> : error ? <><FormError message={error} /><SecondaryButton title="Volver a intentar" onPress={() => setReload((value) => value + 1)} /></> : recent.length ? <>
      {recent.map((event) => <Pressable key={event.id} accessibilityRole="button" accessibilityLabel={`Ver ${event.title}, ${readableDate(event.eventDate)}`} onPress={() => navigation.navigate('EventDetail', { eventId: event.id })} style={(state) => {
        const { pressed, hovered } = state as PressState;
        return [styles.event, hovered && styles.eventHovered, pressed && { opacity: .82 }];
      }}>
        <IconBadge icon={eventIcon(event.eventType)} tone={eventTone(event.eventType)} size={48} />
        <View style={{ flex: 1, minWidth: 0 }}><Text style={styles.eventTitle}>{event.title}</Text><Text style={styles.eventMeta}>{readableDate(event.eventDate)} · {eventTypeLabel(event.eventType)}</Text></View>
        <MaterialCommunityIcons name="chevron-right" size={26} color={colors.primary} />
      </Pressable>)}
      <SecondaryButton title="Ver todo mi historial" icon="timeline-text-outline" onPress={() => navigation.navigate('Historial')} />
    </> : selectedProfile ? <EmptyState icon="notebook-plus-outline" title="Aquí comienza tu historia" text="Cuando añadas tu primer registro, podrás encontrarlo aquí. Puedes empezar con una consulta reciente." /> : null}
  </>;

  return <Screen>
    {!sidebarMode ? <View style={styles.topRow}><BrandLogo withName size={40} tagline={false} />{notices}</View> : null}
    <View style={sidebarMode ? styles.titleRow : undefined}>
      <View style={{ flex: 1, minWidth: 0 }}><AppTitle eyebrow={todayLabel()} title={`Hola, ${user?.fullName?.split(' ')[0] || 'bienvenido'}`} /></View>
      {sidebarMode ? notices : null}
    </View>
    <ProfileSelector />
    {hero}
    {split ? <View style={styles.split}>
      <View style={styles.section}>{quickActions}</View>
      <View style={styles.section}>{recentRecords}</View>
    </View> : <>{quickActions}{recentRecords}</>}
  </Screen>;
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
  notice: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.borderSoft, backgroundColor: colors.surface },
  noticeHovered: { borderColor: colors.primary, backgroundColor: colors.surfaceHover },
  noticeText: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  hero: { padding: 18, paddingBottom: 12, marginBottom: 0, borderRadius: 22, overflow: 'hidden' },
  heroWide: { paddingHorizontal: 28, paddingRight: '36%', paddingTop: 24, paddingBottom: 16 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  heroCopy: { flex: 1, gap: 6 },
  heroArt: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '36%', pointerEvents: 'none', alignItems: 'center', justifyContent: 'center' },
  innerRing: { position: 'absolute', width: 240, height: 240, borderRadius: 120, borderWidth: 1, borderColor: '#75EAD728' },
  outerRing: { position: 'absolute', width: 326, height: 326, borderRadius: 163, borderWidth: 1, borderColor: '#75EAD718' },
  welcomeTitle: { fontFamily: fonts.bold, fontSize: 23, lineHeight: 31, letterSpacing: -0.6, color: colors.text },
  welcomeWide: { fontSize: 28, lineHeight: 36 },
  welcomeText: { fontSize: 16, lineHeight: 24, color: '#D3E7EB' },
  heroActionWide: { alignSelf: 'flex-start' },
  readOnly: { color: colors.text, fontSize: 16, lineHeight: 24 },
  split: { flexDirection: 'row', alignItems: 'flex-start', gap: 28 },
  section: { flex: 1, minWidth: 0 },
  shortcut: { flexGrow: 1, backgroundColor: colors.surface, borderRadius: 18, borderColor: colors.borderSoft, borderWidth: 1, padding: 14, marginBottom: 12, ...shadow(shadows.card) },
  shortcutWide: { padding: 16 },
  shortcutTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  shortcutLabel: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 23 },
  shortcutLabelWide: { fontSize: 18, lineHeight: 26 },
  shortcutHover: { borderColor: colors.primaryDark, backgroundColor: colors.surfaceHover, transform: [{ translateY: -2 }] },
  shortcutPressed: { opacity: .85 },
  hint: { fontSize: 15, lineHeight: 22, color: colors.muted, marginTop: 3 },
  event: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, marginBottom: 12, borderRadius: 20, borderWidth: 1, borderColor: colors.borderSoft, backgroundColor: colors.surface, ...shadow(shadows.card) },
  eventHovered: { borderColor: colors.border, backgroundColor: colors.surfaceHover },
  eventTitle: { color: colors.text, fontSize: 18, lineHeight: 27, fontFamily: fonts.bold },
  eventMeta: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 2 }
});
