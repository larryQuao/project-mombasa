import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import Button from '../components/Button';

const RoleCard = ({ icon, title, subtitle, selected, onSelect }) => (
    <TouchableOpacity
        style={[styles.card, selected && styles.cardSelected]}
        onPress={onSelect}
        activeOpacity={0.9}
    >
        <View style={[styles.iconBox, selected && styles.iconBoxSelected]}>
            <Ionicons name={icon} size={28} color={selected ? COLORS.primary : COLORS.textSecondary} />
        </View>
        <View style={styles.cardContent}>
            <Text style={[FONTS.h3, { color: COLORS.textPrimary }]}>{title}</Text>
            <Text style={[FONTS.body2, { color: COLORS.textSecondary }]}>{subtitle}</Text>
        </View>
        {selected && <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />}
    </TouchableOpacity>
);

const RoleSelectionScreen = ({ navigation }) => {
    const [role, setRole] = useState(null); // 'owner' | 'dealer'

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={[FONTS.h1, { color: COLORS.textPrimary, marginBottom: 8 }]}>Who are you?</Text>
                <Text style={[FONTS.body1, { color: COLORS.textSecondary, marginBottom: 40 }]}>
                    Choose your journey to get started with MotoHub.
                </Text>

                <RoleCard
                    icon="car-sport-outline"
                    title="Vehicle Owner"
                    subtitle="I want to find parts for my car"
                    selected={role === 'owner'}
                    onSelect={() => setRole('owner')}
                />

                <View style={{ height: 16 }} />

                <RoleCard
                    icon="storefront-outline"
                    title="Auto Dealer"
                    subtitle="I want to sell parts & manage inventory"
                    selected={role === 'dealer'}
                    onSelect={() => setRole('dealer')}
                />
            </View>

            <View style={styles.footer}>
                <Button
                    title="Continue"
                    type={role ? 'primary' : 'outline'}
                    style={!role && { opacity: 0.5, borderColor: COLORS.border }}
                    onPress={() => role && navigation.navigate('ProfileSetup', { role })}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    content: { flex: 1, padding: SIZES.padding, paddingTop: 40 },
    footer: { padding: SIZES.padding },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 8,
    },
    cardSelected: {
        backgroundColor: '#FFFBEB', // Light Amber
        borderColor: COLORS.primary,
        ...SHADOWS.light,
    },
    iconBox: {
        width: 48, height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.white,
        justifyContent: 'center', alignItems: 'center',
        marginRight: 16,
    },
    iconBoxSelected: { backgroundColor: '#FEF3C7' },
    cardContent: { flex: 1 },
});

export default RoleSelectionScreen;
