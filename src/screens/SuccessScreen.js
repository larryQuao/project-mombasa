import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS } from '../theme';

const SuccessScreen = ({ navigation, route }) => {
    const { userRole } = route.params || { userRole: 'owner' };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (userRole === 'owner') {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'OwnerApp' }],
                });
            } else {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'DealerApp' }],
                });
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigation, userRole]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Ionicons name="checkmark-circle" size={100} color={COLORS.success} />
                <Text style={styles.title}>All Set!</Text>
                <Text style={styles.subtitle}>You are ready to start.</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { ...FONTS.h1, color: COLORS.primary, marginTop: 24, marginBottom: 8 },
    subtitle: { ...FONTS.body3, color: COLORS.textSecondary },
});

export default SuccessScreen;
