import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS, FONTS, SIZES } from '../theme';

const OTPVerificationScreen = ({ navigation, route }) => {
    const { phoneNumber } = route.params || { phoneNumber: 'your number' };
    const [otp, setOtp] = useState('');

    const handleVerify = () => {
        // Implement OTP validation logic here
        navigation.navigate('RoleSelection');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Verify Account</Text>
                <Text style={styles.subtitle}>Enter the code sent to {phoneNumber}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter OTP"
                    keyboardType="number-pad"
                    value={otp}
                    onChangeText={setOtp}
                    maxLength={6}
                    placeholderTextColor={COLORS.textSecondary}
                    textAlign="center"
                />

                <TouchableOpacity style={styles.button} onPress={handleVerify}>
                    <Text style={styles.buttonText}>Verify</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => console.log('Resend OTP')}>
                    <Text style={styles.resendText}>Resend Code</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    content: { flex: 1, padding: SIZES.padding, justifyContent: 'center' },
    title: { ...FONTS.h1, color: COLORS.primary, marginBottom: 10, textAlign: 'center' },
    subtitle: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 40, textAlign: 'center' },
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 24,
        ...FONTS.h2,
        color: COLORS.textPrimary,
        letterSpacing: 5,
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: { ...FONTS.h3, color: COLORS.white },
    resendText: { ...FONTS.body3, color: COLORS.primary, textAlign: 'center' },
});

export default OTPVerificationScreen;
