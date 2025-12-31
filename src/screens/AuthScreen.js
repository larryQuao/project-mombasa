import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS, FONTS, SIZES } from '../theme';

const AuthScreen = ({ navigation }) => {
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleContinue = () => {
        // Implement validation here if needed
        navigation.navigate('OTPVerification', { phoneNumber });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome to MotoHub</Text>
                <Text style={styles.subtitle}>Enter your mobile number to continue</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.countryCode}>+1</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Mobile Number"
                        keyboardType="phone-pad"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        placeholderTextColor={COLORS.textSecondary}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleContinue}>
                    <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    By continuing, you agree to our Terms & Conditions and Privacy Policy.
                </Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    content: { flex: 1, padding: SIZES.padding, justifyContent: 'center' },
    title: { ...FONTS.h1, color: COLORS.primary, marginBottom: 10, textAlign: 'center' },
    subtitle: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 40, textAlign: 'center' },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 24,
    },
    countryCode: { ...FONTS.h3, color: COLORS.textPrimary, marginRight: 10 },
    input: { flex: 1, ...FONTS.h3, color: COLORS.textPrimary },
    button: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: { ...FONTS.h3, color: COLORS.white },
    footerText: { ...FONTS.body4, color: COLORS.textSecondary, textAlign: 'center' },
});

export default AuthScreen;
