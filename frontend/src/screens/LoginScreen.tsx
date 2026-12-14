import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, type TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AuthScreen } from '../components/AuthScreen';
import { Field, FormError, PrimaryButton, SecondaryButton, type PressState } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { colors, fonts } from '../theme/colors';

export function LoginScreen({ navigation }: any) {
  const { login } = useAuth();
  const passwordInput = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit() {
    if (loading) return;
    setError('');
    if (!email.trim() || !password) return setError('Escribe tu correo y tu contraseña para entrar.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Revisa tu correo. Debe tener un formato como nombre@correo.com.');
    setLoading(true);
    try { await login(email.trim(), password); }
    catch (e: any) { setError(e.message || 'No pudimos iniciar sesión. Inténtalo de nuevo.'); }
    finally { setLoading(false); }
  }

  const privacy = <View style={styles.privacy}>
    <MaterialCommunityIcons name="shield-lock-outline" size={19} color={colors.muted} />
    <Text style={styles.privacyText}>Tú decides con quién compartir tus datos.</Text>
  </View>;

  return <AuthScreen title="Inicia sesión" subtitle="Ingresa tus datos para acceder a tu cuenta." footer={privacy}>
    <Field label="Correo electrónico" icon="email-outline" autoComplete="email" textContentType="emailAddress"
      autoCorrect={false} autoCapitalize="none" keyboardType="email-address" value={email}
      onChangeText={(value) => { setEmail(value); setError(''); }} placeholder="nombre@correo.com" editable={!loading}
      returnKeyType="next" onSubmitEditing={() => passwordInput.current?.focus()} />
    <Field ref={passwordInput} label="Contraseña" icon="lock-outline" autoComplete="current-password" textContentType="password"
      secureTextEntry value={password} onChangeText={(value) => { setPassword(value); setError(''); }}
      placeholder="Escribe tu contraseña" returnKeyType="go" onSubmitEditing={submit} editable={!loading} />
    <Pressable accessibilityRole="button" accessibilityLabel="¿Olvidaste tu contraseña?"
      onPress={() => navigation.navigate('RecoverPassword')} disabled={loading} style={styles.forgot}>
      {(state) => <Text style={[styles.forgotText, ((state as PressState).hovered || state.pressed) && styles.underline]}>¿Olvidaste tu contraseña?</Text>}
    </Pressable>
    <FormError message={error} />
    <PrimaryButton title="Entrar a mi cuenta" endIcon="arrow-right" onPress={submit} loading={loading} />
    <View style={styles.dividerRow}>
      <View style={styles.divider} /><Text style={styles.newAccount}>¿Aún no tienes cuenta?</Text><View style={styles.divider} />
    </View>
    <SecondaryButton title="Crear mi cuenta" icon="account-plus-outline" onPress={() => navigation.navigate('Register')} disabled={loading} />
  </AuthScreen>;
}

const styles = StyleSheet.create({
  forgot: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-end', marginTop: -16, marginBottom: 8 },
  forgotText: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 22, color: colors.primary },
  underline: { textDecorationLine: 'underline' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginVertical: 16 },
  divider: { flex: 1, height: 1, backgroundColor: colors.borderSoft },
  newAccount: { flexShrink: 1, fontFamily: fonts.medium, color: colors.muted, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  privacy: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  privacyText: { flexShrink: 1, color: colors.muted, fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 }
});
