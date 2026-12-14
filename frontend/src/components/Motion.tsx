import { useFocusEffect } from '@react-navigation/native';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Modal, Platform, type ModalProps, type ViewProps } from 'react-native';

const ReducedMotion = createContext(true);
export const useReducedMotion = () => useContext(ReducedMotion);

export function MotionProvider({ children }: React.PropsWithChildren) {
  // Hasta conocer la preferencia del dispositivo, el contenido se muestra sin animar.
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let pending = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (value) => {
      pending = false;
      setReduced(value);
    });
    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (pending) setReduced(value);
    }).catch(() => {});
    return () => {
      pending = false;
      subscription?.remove();
    };
  }, []);

  return <ReducedMotion.Provider value={reduced}>{children}</ReducedMotion.Provider>;
}

function transition(value: Animated.Value, toValue: number, duration: number, delay = 0) {
  return Animated.timing(value, {
    toValue, duration, delay, easing: Easing.out(Easing.cubic),
    useNativeDriver: Platform.OS !== 'web', isInteraction: false
  });
}

/** Solo para opacidad y transformaciones, que se pueden ejecutar en el hilo nativo. */
export function useMotionValue(target: number, initial = target, duration = 220, delay = 0) {
  const reduced = useReducedMotion();
  const [value] = useState(() => new Animated.Value(reduced ? target : initial));
  useEffect(() => {
    if (reduced) {
      value.setValue(target);
      return;
    }
    const animation = transition(value, target, duration, delay);
    animation.start();
    return () => animation.stop();
  }, [value, target, duration, delay, reduced]);
  return value;
}

export function Enter({ style, delay, offset = 10, ...props }: ViewProps & { delay?: number; offset?: number }) {
  const progress = useMotionValue(1, 0, 300, delay);
  return <Animated.View {...props} style={[style, {
    opacity: progress,
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [offset, 0] }) }]
  }]} />;
}

/** Se anima el contenido de la pantalla entrante sobre un fondo opaco. */
export function ScreenContent({ children }: React.PropsWithChildren) {
  const reduced = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(reduced ? 1 : 0));
  useFocusEffect(useCallback(() => {
    if (reduced) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = transition(progress, 1, 220);
    animation.start();
    return () => animation.stop();
  }, [progress, reduced]));

  return <Animated.View style={{
    flex: 1,
    opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }),
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }]
  }}>{children}</Animated.View>;
}

export function AppModal(props: ModalProps) {
  const reduced = useReducedMotion();
  return <Modal transparent animationType={reduced ? 'none' : 'fade'} {...props} />;
}
