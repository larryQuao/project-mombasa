import React from 'react';
import {
    View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import { useUserStore } from '../store/useUserStore';

const ProfileScreen = ({ navigation }) => {
    const { userProfile, selectedVehicle } = useUserStore();
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = React.useState(false);

    const menuItems = [
        {
            id: 1,
            section: 'Account',
            items: [
                { id: 'edit', title: 'Edit Profile', icon: 'person-outline', action: () => navigation.navigate('ProfileSetup') },
                { id: 'vehicles', title: 'My Vehicles', icon: 'car-outline', badge: '1', action: () => navigation.navigate('CategorySetup') },
                { id: 'orders', title: 'Order History', icon: 'receipt-outline', action: () => { } },
                { id: 'favorites', title: 'Saved Parts', icon: 'heart-outline', badge: '12', action: () => { } },
            ]
        },
        {
            id: 2,
            section: 'Preferences',
            items: [
                { id: 'notifications', title: 'Push Notifications', icon: 'notifications-outline', toggle: true, value: notificationsEnabled, onChange: setNotificationsEnabled },
                { id: 'dark', title: 'Dark Mode', icon: 'moon-outline', toggle: true, value: darkModeEnabled, onChange: setDarkModeEnabled },
                { id: 'language', title: 'Language', icon: 'language-outline', value: 'English', action: () => { } },
            ]
        },
        {
            id: 3,
            section: 'Support',
            items: [
                { id: 'help', title: 'Help Center', icon: 'help-circle-outline', action: () => { } },
                { id: 'contact', title: 'Contact Us', icon: 'mail-outline', action: () => { } },
                { id: 'terms', title: 'Terms & Privacy', icon: 'document-text-outline', action: () => { } },
            ]
        }
    ];

    const renderMenuItem = (item) => {
        if (item.toggle) {
            return (
                <View key={item.id} style={styles.menuItem}>
                    <View style={styles.menuLeft}>
                        <View style={styles.iconContainer}>
                            <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
                        </View>
                        <Text style={styles.menuText}>{item.title}</Text>
                    </View>
                    <Switch
                        value={item.value}
                        onValueChange={item.onChange}
                        trackColor={{ false: COLORS.border, true: COLORS.primary }}
                        thumbColor={COLORS.white}
                    />
                </View>
            );
        }

        return (
            <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.action}
                activeOpacity={0.7}
            >
                <View style={styles.menuLeft}>
                    <View style={styles.iconContainer}>
                        <Ionicons name={item.icon} size={22} color={COLORS.textPrimary} />
                    </View>
                    <Text style={styles.menuText}>{item.title}</Text>
                </View>
                <View style={styles.menuRight}>
                    {item.badge && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{item.badge}</Text>
                        </View>
                    )}
                    {item.value && <Text style={styles.valueText}>{item.value}</Text>}
                    <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Ionicons name="settings-outline" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Image source={{ uri: userProfile.avatar }} style={styles.profileAvatar} />
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>{userProfile.name}</Text>
                        <Text style={styles.profileEmail}>{userProfile.email}</Text>
                        <View style={styles.vehicleBadge}>
                            <Ionicons name="car" size={14} color={COLORS.primary} />
                            <Text style={styles.vehicleText}>{selectedVehicle}</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.editBtn}>
                        <Ionicons name="create-outline" size={20} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>24</Text>
                        <Text style={styles.statLabel}>Orders</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>12</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>4.8</Text>
                        <Text style={styles.statLabel}>Rating</Text>
                    </View>
                </View>

                {/* Menu Sections */}
                {menuItems.map(section => (
                    <View key={section.id} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.section}</Text>
                        <View style={styles.sectionContent}>
                            {section.items.map(item => renderMenuItem(item))}
                        </View>
                    </View>
                ))}

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutBtn}>
                    <Ionicons name="log-out-outline" size={22} color={COLORS.error} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                {/* Version */}
                <Text style={styles.versionText}>Version 1.0.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingVertical: 12,
        marginBottom: 12,
    },
    headerTitle: { ...FONTS.h2, color: COLORS.textPrimary },
    iconBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.white,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.light
    },
    profileCard: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: COLORS.white, marginHorizontal: SIZES.padding,
        padding: 20, borderRadius: 20, marginBottom: 16, ...SHADOWS.light
    },
    profileAvatar: { width: 80, height: 80, borderRadius: 40 },
    profileInfo: { flex: 1, marginLeft: 16 },
    profileName: { ...FONTS.h3, color: COLORS.textPrimary, marginBottom: 4 },
    profileEmail: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 8 },
    vehicleBadge: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: '#FEF3C7', paddingHorizontal: 10, paddingVertical: 4,
        borderRadius: 12, alignSelf: 'flex-start'
    },
    vehicleText: { ...FONTS.body4, color: '#92400E', marginLeft: 4, fontWeight: '600' },
    editBtn: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center'
    },
    statsContainer: {
        flexDirection: 'row', backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding, borderRadius: 16,
        padding: 20, marginBottom: 24, ...SHADOWS.light
    },
    statBox: { flex: 1, alignItems: 'center' },
    statValue: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 4 },
    statLabel: { ...FONTS.body4, color: COLORS.textSecondary },
    statDivider: { width: 1, backgroundColor: COLORS.border },
    section: { marginBottom: 24 },
    sectionTitle: {
        ...FONTS.h4, color: COLORS.textPrimary,
        marginHorizontal: SIZES.padding, marginBottom: 12
    },
    sectionContent: {
        backgroundColor: COLORS.white, marginHorizontal: SIZES.padding,
        borderRadius: 16, ...SHADOWS.light
    },
    menuItem: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingVertical: 16, paddingHorizontal: 16,
        borderBottomWidth: 1, borderBottomColor: COLORS.border
    },
    menuLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    iconContainer: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center',
        marginRight: 12
    },
    menuText: { ...FONTS.body2, color: COLORS.textPrimary },
    menuRight: { flexDirection: 'row', alignItems: 'center' },
    badge: {
        backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 2,
        borderRadius: 10, marginRight: 8
    },
    badgeText: { ...FONTS.body4, color: COLORS.white, fontWeight: 'bold' },
    valueText: { ...FONTS.body3, color: COLORS.textSecondary, marginRight: 8 },
    logoutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        backgroundColor: COLORS.white, marginHorizontal: SIZES.padding,
        paddingVertical: 16, borderRadius: 12, marginTop: 8, ...SHADOWS.light
    },
    logoutText: { ...FONTS.h4, color: COLORS.error, marginLeft: 8 },
    versionText: {
        ...FONTS.body4, color: COLORS.textSecondary,
        textAlign: 'center', marginTop: 24
    }
});

export default ProfileScreen;
