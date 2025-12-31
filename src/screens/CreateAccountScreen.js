import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, KeyboardAvoidingView, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import Button from '../components/Button';

const SocialButton = ({ icon, text, onPress, color = '#1877F2', iconColor = '#FFF' }) => (
    <TouchableOpacity
        style={[styles.socialBtn, { backgroundColor: color }]}
        onPress={onPress}
        activeOpacity={0.8}
    >
        <Ionicons name={icon} size={20} color={iconColor} style={{ marginRight: 10 }} />
        <Text style={[FONTS.btn, { color: '#FFF' }]}>{text}</Text>
    </TouchableOpacity>
);

const CreateAccountScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.title}>Create New Account</Text>

                    {/* Email Input */}
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter your email"
                            placeholderTextColor={COLORS.textSecondary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Password Input */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter your password"
                            placeholderTextColor={COLORS.textSecondary}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.helperText}>6 or more characters</Text>

                    {/* Phone Input */}
                    <Text style={styles.label}>Phone number</Text>
                    <View style={styles.phoneContainer}>
                        <TouchableOpacity style={styles.countryPicker}>
                            <Image
                                source={{ uri: 'https://flagcdn.com/w40/us.png' }} // Fallback/Placeholder flag
                                style={styles.flag}
                            />
                            <Text style={styles.countryCode}>+1</Text>
                            <Ionicons name="chevron-down" size={16} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.phoneInput}
                            value={phone}
                            onChangeText={setPhone}
                            placeholder="000 000 0000"
                            placeholderTextColor={COLORS.textSecondary}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* Terms Checkbox */}
                    <TouchableOpacity
                        style={styles.termsContainer}
                        onPress={() => setTermsAccepted(!termsAccepted)}
                    >
                        <View style={[styles.checkbox, termsAccepted && styles.checkboxActive]}>
                            {termsAccepted && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
                        </View>
                        <Text style={styles.termsText}>
                            By signing in, you agree to the <Text style={{ fontWeight: 'bold', textDecorationLine: 'underline' }}>Terms & Conditions</Text> and <Text style={{ fontWeight: 'bold', textDecorationLine: 'underline' }}>Privacy Policy.</Text>
                        </Text>
                    </TouchableOpacity>

                    {/* Continue Button */}
                    <Button
                        title="Continue"
                        onPress={() => navigation.navigate('OTPVerification', { phone })}
                        style={{ marginTop: 24, marginBottom: 40 }}
                    />

                    <View style={styles.divider}>
                        <Text style={styles.dividerText}>OR</Text>
                    </View>

                    {/* Social Buttons */}
                    <View style={{ gap: 12 }}>
                        <SocialButton
                            icon="logo-google"
                            text="Sign up with Google"
                            color="#4285F4"
                            onPress={() => console.log('Google Sign Up')}
                        />
                        <SocialButton
                            icon="logo-facebook"
                            text="Sign Up with Facebook"
                            color="#1877F2"
                            onPress={() => console.log('Facebook Sign Up')}
                        />
                        <SocialButton
                            icon="logo-apple"
                            text="Sign Up with Apple"
                            color="#000000"
                            onPress={() => console.log('Apple Sign Up')}
                        />
                    </View>

                    <TouchableOpacity style={styles.footerLink} onPress={() => console.log('Nav to Sign In')}>
                        <Text style={styles.footerText}>Already have an account? <Text style={{ fontWeight: 'bold', textDecorationLine: 'underline' }}>Sign In</Text></Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: { paddingHorizontal: 20, paddingTop: 10 },
    backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' },
    content: { padding: 20, paddingBottom: 40 },
    title: { ...FONTS.h1, color: COLORS.textPrimary, textAlign: 'center', marginBottom: 32 },

    label: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 8 },
    inputContainer: {
        flexDirection: 'row', alignItems: 'center',
        borderWidth: 1, borderColor: COLORS.border, borderRadius: 8,
        paddingHorizontal: 16, height: 50, marginBottom: 8,
        backgroundColor: '#FAFAFA'
    },
    input: { flex: 1, ...FONTS.body1, color: COLORS.textPrimary },
    helperText: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 20 },

    phoneContainer: { flexDirection: 'row', marginBottom: 20 },
    countryPicker: {
        flexDirection: 'row', alignItems: 'center',
        borderWidth: 1, borderColor: COLORS.border, borderRadius: 8,
        paddingHorizontal: 12, height: 50, marginRight: 12,
        backgroundColor: '#FAFAFA', width: 100, justifyContent: 'space-between'
    },
    flag: { width: 24, height: 16, borderRadius: 2 },
    countryCode: { ...FONTS.body1, color: COLORS.textPrimary },
    phoneInput: {
        flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8,
        paddingHorizontal: 16, height: 50, ...FONTS.body1, color: COLORS.textPrimary,
        backgroundColor: '#FAFAFA'
    },

    termsContainer: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
    checkbox: {
        width: 20, height: 20, borderRadius: 4, borderWidth: 1, borderColor: COLORS.primary,
        marginRight: 10, justifyContent: 'center', alignItems: 'center', marginTop: 2
    },
    checkboxActive: { backgroundColor: COLORS.primary },
    termsText: { flex: 1, ...FONTS.body3, color: COLORS.textSecondary, lineHeight: 20 },

    divider: { alignItems: 'center', marginBottom: 24 },
    dividerText: { ...FONTS.body2, color: COLORS.textSecondary },

    socialBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        height: 50, borderRadius: 8,
    },

    footerLink: { marginTop: 40, alignItems: 'center' },
    footerText: { ...FONTS.body2, color: COLORS.textSecondary },
});

export default CreateAccountScreen;
