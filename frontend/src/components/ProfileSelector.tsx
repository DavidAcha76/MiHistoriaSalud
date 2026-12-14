import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Avatar, Chip, FormError, LoadingState, Muted, SecondaryButton, type PressState } from './ui';
import { nameOf, useProfiles } from '../context/ProfileContext';
import { useLayout } from '../hooks/useLayout';
import { Enter } from './Motion';
import { roleLabels } from '../utils/audit';
import { colors, fonts, shadows } from '../theme/colors';
import { shadow } from '../theme/effects';

export function ProfileSelector({ locked = false }: { locked?: boolean }) {
  const { profiles, selectedProfile, selectProfile, loading, error, refreshProfiles } = useProfiles();
  const { twoColumns } = useLayout();
  const [open, setOpen] = useState(false);
  if (loading && !selectedProfile) return <LoadingState label="Buscando tus perfiles…" />;
  if (error) return <View><FormError message={error} /><SecondaryButton title="Volver a cargar perfiles" onPress={() => { void refreshProfiles(); }} /></View>;
  if (!selectedProfile) return <Muted>No hay un perfil seleccionado. Abre Más → Perfiles para añadir uno.</Muted>;
  const canChange = !locked && profiles.length > 1;
  const shared = Boolean(selectedProfile.accessRole && selectedProfile.accessRole !== 'OWNER');
  const toggle = canChange ? <Pressable
    accessibilityRole="button" accessibilityLabel={open ? 'Cerrar selección de persona' : 'Cambiar de persona'}
    accessibilityState={{ expanded: open }} aria-expanded={open} onPress={() => setOpen(!open)}
    style={(state) => [styles.toggle, ((state as PressState).hovered || state.pressed) && styles.hover]}>
    <Text style={styles.toggleText}>{open ? 'Cerrar' : twoColumns ? 'Cambiar de persona' : 'Cambiar'}</Text>
    <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={colors.primary} />
  </Pressable> : null;
  return <View style={styles.box}>
    <View style={styles.row}>
      <View style={styles.identity}>
        <Avatar name={nameOf(selectedProfile)} size={twoColumns ? 44 : 38} />
        <View style={styles.copy}>
          <Text style={styles.caption}>Perfil de salud</Text>
          <Text style={styles.name}>{nameOf(selectedProfile)}</Text>
          {shared ? <Text style={styles.shared}>Compartido por {selectedProfile.ownerName || 'otra cuenta'} · {roleLabels[selectedProfile.accessRole || 'VIEWER']}</Text> : null}
        </View>
        {locked ? <MaterialCommunityIcons name="lock-outline" size={22} color={colors.muted} accessibilityLabel="Persona fija en este formulario" /> : null}
      </View>
      {toggle}
    </View>
    {canChange && open ? <Enter offset={-6} style={styles.options}>{profiles.map((profile) => <Chip key={profile.id} label={nameOf(profile)} selected={profile.id === selectedProfile.id} onPress={() => { void selectProfile(profile.id); setOpen(false); }} />)}</Enter> : null}
  </View>;
}

const styles = StyleSheet.create({
  box: { paddingVertical: 12, paddingHorizontal: 14, marginBottom: 18, borderRadius: 18, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderSoft, ...shadow(shadows.card) },
  row: { flexWrap: 'wrap', gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 10, flexBasis: 164, flexGrow: 1, flexShrink: 1, minWidth: 0 },
  copy: { flex: 1, minWidth: 0 },
  caption: { color: colors.muted, fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  name: { color: colors.text, fontFamily: fonts.bold, fontSize: 17, lineHeight: 24 },
  shared: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 15, lineHeight: 22 },
  toggle: { maxWidth: '100%', marginLeft: 'auto', minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, gap: 4, borderRadius: 12 },
  toggleText: { color: colors.primary, fontFamily: fonts.semibold, fontSize: 15, lineHeight: 22, flexShrink: 1 },
  hover: { backgroundColor: colors.primarySoft },
  options: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }
});
