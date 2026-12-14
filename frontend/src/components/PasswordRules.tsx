import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Enter } from './Motion';
import { colors, fonts } from '../theme/colors';

export function passwordRules(password: string, confirmPassword: string): Array<[string, boolean]> {
  return [
    ['Al menos 8 caracteres', password.length >= 8],
    ['Una letra mayúscula', /[A-Z]/.test(password)],
    ['Una letra minúscula', /[a-z]/.test(password)],
    ['Un número', /\d/.test(password)],
    ['Las dos contraseñas coinciden', Boolean(password) && password === confirmPassword]
  ];
}

export function PasswordRules({ password, confirmPassword }: { password: string; confirmPassword: string }) {
  return <View accessibilityLabel="Requisitos de la contraseña" style={styles.rules}>
    {passwordRules(password, confirmPassword).map(([label, met]) => <View key={label} accessibilityLabel={`${label}: ${met ? 'cumplido' : 'pendiente'}`} style={styles.rule}>
      {met ? <Enter offset={-4}><MaterialCommunityIcons name="check-circle" size={19} color={colors.success} /></Enter>
        : <MaterialCommunityIcons name="circle-outline" size={19} color={colors.muted} />}
      <Text style={[styles.ruleText, met && { color: colors.text }]}>{label}</Text>
    </View>)}
  </View>;
}

const styles = StyleSheet.create({
  rules: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -4, marginBottom: 16 },
  rule: { flexDirection: 'row', alignItems: 'center', flexBasis: 198, flexGrow: 1, flexShrink: 1, gap: 8 },
  ruleText: { flex: 1, color: colors.muted, fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 }
});
