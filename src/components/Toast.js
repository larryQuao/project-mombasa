import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SHADOWS } from '../theme';

const Toast = ({ visible, message, type = 'success', duration = 3000, onHide }) => {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(-100)).current;

    useEffect(() => {
        if (visible) {
            // Show animation
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.spring(translateY, {
                    toValue: 0,
                    friction: 8,
                    tension: 40,
                    useNativeDriver: true,
                }),
            ]).start();

            // Auto hide after duration
            const timer = setTimeout(() => {
                hideToast();
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [visible]);

    const hideToast = () => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: -100,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            if (onHide) onHide();
        });
    };

    const getToastConfig = () => {
        switch (type) {
            case 'success':
                return { icon: 'checkmark-circle', color: COLORS.success, bg: '#D1FAE5' };
            case 'error':
                return { icon: 'close-circle', color: COLORS.error, bg: '#FEE2E2' };
            case 'warning':
                return { icon: 'warning', color: '#F59E0B', bg: '#FEF3C7' };
            case 'info':
                return { icon: 'information-circle', color: COLORS.primary, bg: '#DBEAFE' };
            default:
                return { icon: 'checkmark-circle', color: COLORS.success, bg: '#D1FAE5' };
        }
    };

    const config = getToastConfig();

    if (!visible) return null;

    return (
        <Animated.View
            style={[
                styles.container,
                { opacity, transform: [{ translateY }], backgroundColor: config.bg }
            ]}
        >
            <Ionicons name={config.icon} size={24} color={config.color} />
            <Text style={[styles.message, { color: config.color }]}>{message}</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        zIndex: 9999,
        ...SHADOWS.medium,
    },
    message: {
        ...FONTS.body2,
        fontWeight: '600',
        marginLeft: 12,
        flex: 1,
    },
});

export default Toast;
