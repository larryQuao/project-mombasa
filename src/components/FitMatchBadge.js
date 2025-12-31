import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES } from '../theme';

const FitMatchBadge = ({ isMatch, vehicleName }) => {
    const color = isMatch ? COLORS.success : COLORS.error;
    const icon = isMatch ? 'checkmark-circle' : 'alert-circle';
    const text = isMatch
        ? `Fits your ${vehicleName}`
        : `Does NOT fit ${vehicleName}`;

    return (
        <View style={[styles.container, { backgroundColor: isMatch ? '#ECFDF5' : '#FEF2F2' }]}>
            <Ionicons name={icon} size={20} color={color} />
            <Text style={[styles.text, { color }]}>{text}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginTop: 8,
        alignSelf: 'flex-start',
    },
    text: {
        ...FONTS.body2,
        fontFamily: 'DMSans-Bold',
        marginLeft: 8,
    },
});

export default FitMatchBadge;
