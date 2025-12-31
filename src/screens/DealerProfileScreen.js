import React from 'react';
import {
    View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

const DealerProfileScreen = ({ navigation }) => {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [storeOpen, setStoreOpen] = React.useState(true);

    // Mock dealer data
    const dealerProfile = {
        name: 'Nairobi Auto Parts',
        ownerName: 'James Kamau',
        email: 'james@nairbiautop arts.com',
        phone: '+254 712 345 678',
        avatar: 'https://ui-avatars.com/api/?name=Nairobi+Auto+Parts&background=1743A6&color=fff&size=200',
        location: 'Industrial Area, Nairobi',
        rating: 4.8,
        reviews: 245,
        verified: true
    };

    const menuItems = [
        {
            id: 1,
            section: 'Business',
            items: [
                { id: 'shop', title: 'Shop Information', icon: 'storefront-outline', action: () => navigation.navigate('ShopInformation') },
                { id: 'products', title: 'My Products', icon: 'cube-outline', badge: '48', action: () => navigation.navigate('MyProducts') },
                { id: 'inventory', title: 'Inventory Management', icon: 'list-outline', action: () => navigation.navigate('InventoryManagement') },
                { id: 'sales', title: 'Sales Report', icon: 'bar-chart-outline', action: () => navigation.navigate('SalesReport') },
            ]
        },
        {
            id: 2,
            section: 'Orders & Customers',
            items: [
                { id: 'orders', title: 'Order Management', icon: 'receipt-outline', badge: '12', action: () => navigation.navigate('Orders') },
                { id: 'customers', title: 'Customer List', icon: 'people-outline', action: () => { } },
                { id: 'reviews', title: 'Reviews & Ratings', icon: 'star-outline', value: '4.8★', action: () => { } },
            ]
        },
        {
            id: 3,
            section: 'Settings',
            items: [
                { id: 'store-hours', title: 'Store Hours', icon: 'time-outline', action: () => { } },
                { id: 'payment', title: 'Payment Methods', icon: 'card-outline', action: () => { } },
                { id: 'shipping', title: 'Shipping Settings', icon: 'navigate-outline', action: () => { } },
                { id: 'notifications', title: 'Notifications', icon: 'notifications-outline', toggle: true, value: notificationsEnabled, onChange: setNotificationsEnabled },
            ]
        },
        {
            id: 4,
            section: 'Support',
            items: [
                { id: 'help', title: 'Help Center', icon: 'help-circle-outline', action: () => { } },
                { id: 'contact', title: 'Contact Support', icon: 'mail-outline', action: () => { } },
                { id: 'terms', title: 'Terms & Policies', icon: 'document-text-outline', action: () => { } },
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
                    <Image source={{ uri: dealerProfile.avatar }} style={styles.profileAvatar} />
                    <View style={styles.profileInfo}>
                        <View style={styles.nameRow}>
                            <Text style={styles.shopName}>{dealerProfile.name}</Text>
                            {dealerProfile.verified && (
                                <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                            )}
                        </View>
                        <Text style={styles.ownerName}>{dealerProfile.ownerName}</Text>
                        <Text style={styles.profileEmail}>{dealerProfile.email}</Text>
                        <View style={styles.locationBadge}>
                            <Ionicons name="location" size={14} color={COLORS.primary} />
                            <Text style={styles.locationText}>{dealerProfile.location}</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.editBtn}>
                        <Ionicons name="create-outline" size={20} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                {/* Store Status Toggle */}
                <View style={styles.storeStatusCard}>
                    <View style={styles.storeStatusLeft}>
                        <View style={[styles.statusDot, { backgroundColor: storeOpen ? COLORS.success : COLORS.error }]} />
                        <View>
                            <Text style={styles.storeStatusTitle}>Store Status</Text>
                            <Text style={styles.storeStatusSubtitle}>
                                {storeOpen ? 'Open for Orders' : 'Closed'}
                            </Text>
                        </View>
                    </View>
                    <Switch
                        value={storeOpen}
                        onValueChange={setStoreOpen}
                        trackColor={{ false: COLORS.border, true: COLORS.success }}
                        thumbColor={COLORS.white}
                    />
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>KSH 245K</Text>
                        <Text style={styles.statLabel}>This Month</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>{dealerProfile.rating}★</Text>
                        <Text style={styles.statLabel}>{dealerProfile.reviews} Reviews</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>156</Text>
                        <Text style={styles.statLabel}>Orders</Text>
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
                <Text style={styles.versionText}>Version 1.0.0 (Dealer)</Text>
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
    nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    shopName: { ...FONTS.h3, color: COLORS.textPrimary, marginRight: 6 },
    ownerName: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 2 },
    profileEmail: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 8 },
    locationBadge: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4,
        borderRadius: 12, alignSelf: 'flex-start'
    },
    locationText: { ...FONTS.body4, color: COLORS.primary, marginLeft: 4, fontWeight: '600' },
    editBtn: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center'
    },

    storeStatusCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        ...SHADOWS.light
    },
    storeStatusLeft: { flexDirection: 'row', alignItems: 'center' },
    statusDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
    storeStatusTitle: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 2 },
    storeStatusSubtitle: { ...FONTS.body3, color: COLORS.textSecondary },

    statsContainer: {
        flexDirection: 'row', backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding, borderRadius: 16,
        padding: 20, marginBottom: 24, ...SHADOWS.light
    },
    statBox: { flex: 1, alignItems: 'center' },
    statValue: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 4 },
    statLabel: { ...FONTS.body4, color: COLORS.textSecondary, textAlign: 'center' },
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

export default DealerProfileScreen;
