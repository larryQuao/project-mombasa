import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, FONTS, SIZES } from '../theme';

const Button = ({ title, onPress, type = 'primary', isLoading = false, style }) => {
    const bg = type === 'primary' ? COLORS.primary : type === 'outline' ? 'transparent' : COLORS.secondary;
    const textColor = type === 'outline' ? COLORS.textPrimary : COLORS.white;
    const border = type === 'outline' ? { borderWidth: 1, borderColor: COLORS.border } : {};

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={isLoading}
            style={[styles.container, { backgroundColor: bg }, border, style]}
        >
            {isLoading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <Text style={[FONTS.btn, { color: textColor }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 56,
        borderRadius: 16, // Rounded buttons per brief
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
});

export default Button;
