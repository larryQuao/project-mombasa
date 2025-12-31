import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES } from '../theme';

const ProfileSetupScreen = ({ navigation, route }) => {
    // Expecting role to be passed from RoleSelectionScreen
    const { role } = route.params || { role: 'owner' };

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleContinue = () => {
        if (role === 'owner') {
            navigation.navigate('Success', { userRole: role });
        } else {
            // If dealer, go to category setup
            navigation.navigate('CategorySetup', { userRole: role });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Complete Profile</Text>
                <Text style={styles.subtitle}>Tell us a bit about yourself ({role === 'owner' ? 'Car Owner' : 'Parts Dealer'})</Text>

                <View style={styles.form}>
                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="John Doe"
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor={COLORS.textSecondary}
                    />

                    <Text style={styles.label}>Email Address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="john@example.com"
                        value={email}
                        onChangeText={setEmail}
                        placeholderTextColor={COLORS.textSecondary}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleContinue}>
                    <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    content: { padding: SIZES.padding },
    title: { ...FONTS.h1, color: COLORS.primary, marginBottom: 10 },
    subtitle: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 30 },
    form: { marginBottom: 30 },
    label: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 8 },
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 20,
        ...FONTS.body3,
        color: COLORS.textPrimary,
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: { ...FONTS.h3, color: COLORS.white },
});

export default ProfileSetupScreen;
