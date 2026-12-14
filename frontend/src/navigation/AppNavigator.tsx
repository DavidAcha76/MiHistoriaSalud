import React, { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { colors, fonts } from '../theme/colors';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { TimelineScreen } from '../screens/TimelineScreen';
import { AIScreen } from '../screens/AIScreen';
import { AICenterScreen } from '../screens/AICenterScreen';
import { AIHistoryScreen } from '../screens/AIHistoryScreen';
import { MoreScreen } from '../screens/MoreScreen';
import { DocumentsScreen } from '../screens/DocumentsScreen';
import { ProfilesScreen } from '../screens/ProfilesScreen';
import { EventFormScreen } from '../screens/EventFormScreen';
import { EventDetailScreen } from '../screens/EventDetailScreen';
import { DocumentUploadScreen } from '../screens/DocumentUploadScreen';
import { ProfileFormScreen } from '../screens/ProfileFormScreen';
import { SummaryScreen } from '../screens/SummaryScreen';
import { PlanScreen } from '../screens/PlanScreen';
import { ChatScreen } from '../screens/ChatScreen';
import { ShareScreen } from '../screens/ShareScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { MedicationScheduleScreen } from '../screens/MedicationScheduleScreen';
import { MedicationFormScreen } from '../screens/MedicationFormScreen';
import { AuthorizationsScreen } from '../screens/AuthorizationsScreen';
import { AuditScreen } from '../screens/AuditScreen';
import { RecoverPasswordScreen } from '../screens/RecoverPasswordScreen';
import { ResetPasswordScreen } from '../screens/ResetPasswordScreen';
import { takeResetToken } from '../utils/resetLink';
import { useReducedMotion } from '../components/Motion';
import { AppTabBar } from '../components/AppTabBar';
import { BrandLogo } from '../components/BrandLogo';
import { InTabsContext, useLayout } from '../hooks/useLayout';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const AIStack = createNativeStackNavigator();
const navigationTheme = { ...DarkTheme, colors: { ...DarkTheme.colors, primary: colors.primary, background: colors.background, card: colors.backgroundDeep, text: colors.text, border: colors.borderSoft, notification: colors.danger } };

function AINavigator() {
  const reduced = useReducedMotion();
  return <AIStack.Navigator screenOptions={{ animation: reduced ? 'none' : 'default', headerShadowVisible: false, headerStyle: { backgroundColor: colors.backgroundDeep }, headerTintColor: colors.primary, headerTitleStyle: { color: colors.text, fontFamily: fonts.bold }, contentStyle: { backgroundColor: colors.background }, headerBackButtonDisplayMode: 'minimal' }}>
    <AIStack.Screen name="AICenter" component={AICenterScreen} options={{ headerShown: false }} />
    <AIStack.Screen name="AIAnalysis" component={AIScreen} options={{ title: 'Revisar registros' }} />
    <AIStack.Screen name="Chat" component={ChatScreen} options={{ title: 'Asistente de IA' }} />
    <AIStack.Screen name="AIHistory" component={AIHistoryScreen} options={{ title: 'Mis revisiones' }} />
  </AIStack.Navigator>;
}

function MainTabs() {
  const { sidebarMode } = useLayout();
  return <InTabsContext.Provider value><Tabs.Navigator tabBar={(props) => <AppTabBar {...props} />} screenOptions={{
    headerShown: false,
    tabBarPosition: sidebarMode ? 'left' : 'bottom'
  }}>
    <Tabs.Screen name="Inicio" component={HomeScreen} />
    <Tabs.Screen name="Medicinas" component={MedicationScheduleScreen} />
    <Tabs.Screen name="Historial" component={TimelineScreen} />
    <Tabs.Screen name="IA" component={AINavigator} />
    <Tabs.Screen name="Más" component={MoreScreen} />
  </Tabs.Navigator></InTabsContext.Provider>;
}

export function AppNavigator() {
  const reduced = useReducedMotion();
  const { user, loading } = useAuth();
  // RF-03: un enlace de recuperación abre directamente la pantalla para crear la contraseña nueva.
  const [resetToken] = useState(() => takeResetToken());
  if (loading) return <View accessibilityRole="progressbar" accessibilityLabel="Abriendo Clinia" style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28, backgroundColor: colors.background }}><BrandLogo size={72} /><ActivityIndicator size="large" color={colors.primary} /></View>;
  return <NavigationContainer theme={navigationTheme}><Stack.Navigator initialRouteName={!user && resetToken ? 'ResetPassword' : undefined} screenOptions={({ navigation }) => ({ animation: reduced ? 'none' : 'default', headerShown: Boolean(user), headerShadowVisible: false, headerStyle: { backgroundColor: colors.backgroundDeep }, headerTintColor: colors.primary, headerTitleStyle: { color: colors.text, fontFamily: fonts.bold, fontSize: 18 }, contentStyle: { backgroundColor: colors.background }, headerBackVisible: false, headerLeft: ({ canGoBack }) => canGoBack ? <Pressable accessibilityRole="button" accessibilityLabel="Volver a la pantalla anterior" onPress={() => navigation.goBack()} style={{ minHeight: 48, paddingRight: 14, flexDirection: 'row', alignItems: 'center' }}><MaterialCommunityIcons name="chevron-left" size={26} color={colors.primary} /><Text style={{ color: colors.primary, fontFamily: fonts.bold, fontSize: 16 }}>Volver</Text></Pressable> : null })}>
    {user ? <>
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="EventForm" component={EventFormScreen} options={{ title: 'Registrar evento' }} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: 'Detalle' }} />
      <Stack.Screen name="Documents" component={DocumentsScreen} options={{ title: 'Documentos clínicos' }} />
      <Stack.Screen name="DocumentUpload" component={DocumentUploadScreen} options={{ title: 'Documento' }} />
      <Stack.Screen name="Profiles" component={ProfilesScreen} options={{ title: 'Perfiles' }} />
      <Stack.Screen name="ProfileForm" component={ProfileFormScreen} options={{ title: 'Perfil' }} />
      <Stack.Screen name="Summary" component={SummaryScreen} options={{ title: 'Resumen para consulta' }} />
      <Stack.Screen name="Share" component={ShareScreen} options={{ title: 'Compartir para consulta' }} />
      <Stack.Screen name="Plan" component={PlanScreen} options={{ title: 'Plan y uso de IA' }} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'Avisos' }} />
      <Stack.Screen name="MedicationSchedule" component={MedicationScheduleScreen} options={{ title: 'Medicamentos y tomas' }} />
      <Stack.Screen name="MedicationForm" component={MedicationFormScreen} options={{ title: 'Registrar medicamento' }} />
      <Stack.Screen name="Authorizations" component={AuthorizationsScreen} options={{ title: 'Personas autorizadas' }} />
      <Stack.Screen name="Audit" component={AuditScreen} options={{ title: 'Actividad y trazabilidad' }} />
    </> : <>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Crear cuenta' }} />
      <Stack.Screen name="RecoverPassword" component={RecoverPasswordScreen} options={{ title: 'Recuperar acceso' }} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} initialParams={resetToken ? { token: resetToken } : undefined} options={{ title: 'Nueva contraseña' }} />
    </>}
  </Stack.Navigator></NavigationContainer>;
}
