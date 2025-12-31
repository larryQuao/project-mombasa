import React, { useState } from 'react';
import {
    View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock Data
const STATS = [
    { id: 1, label: 'Total Sales', value: 'KSH 245K', change: '+12%', icon: 'trending-up', color: COLORS.success },
    { id: 2, label: 'Orders', value: '156', change: '+8', icon: 'receipt', color: COLORS.primary },
    { id: 3, label: 'Products', value: '48', change: '+3', icon: 'cube', color: COLORS.secondary },
    { id: 4, label: 'Customers', value: '89', change: '+15', icon: 'people', color: '#6366F1' },
];

const RECENT_ORDERS = [
    { id: 1, customer: 'John Doe', product: 'Brembo Brake Pads', amount: 'KSH 4,500', status: 'pending', time: '10 min ago' },
    { id: 2, customer: 'Jane Smith', product: 'Toyota Oil Filter', amount: 'KSH 1,250', status: 'confirmed', time: '1 hr ago' },
    { id: 3, customer: 'Mike Johnson', product: 'Spark Plugs Set', amount: 'KSH 2,800', status: 'delivered', time: '3 hrs ago' },
];

const TOP_PRODUCTS = [
    { id: 1, name: 'Brembo Brake Pads', sales: 45, revenue: 'KSH 202K', image: 'https://via.placeholder.com/100', trend: 'up' },
    { id: 2, name: 'Toyota Oil Filter', sales: 38, revenue: 'KSH 47K', image: 'https://via.placeholder.com/100', trend: 'up' },
    { id: 3, name: 'Air Filter', sales: 22, revenue: 'KSH 33K', image: 'https://via.placeholder.com/100', trend: 'down' },
];

const DealerDashboardScreen = ({ navigation }) => {
    const [selectedPeriod, setSelectedPeriod] = useState('Week');

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return '#FEF3C7';
            case 'confirmed': return '#DBEAFE';
            case 'delivered': return '#D1FAE5';
            default: return COLORS.surface;
        }
    };

    const getStatusTextColor = (status) => {
        switch (status) {
            case 'pending': return '#92400E';
            case 'confirmed': return '#1E40AF';
            case 'delivered': return '#065F46';
            default: return COLORS.textSecondary;
        }
    };

    const renderStatCard = ({ item }) => (
        <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <Text style={styles.statLabel}>{item.label}</Text>
            <Text style={styles.statValue}>{item.value}</Text>
            <View style={styles.statChange}>
                <Ionicons name="trending-up" size={14} color={COLORS.success} />
                <Text style={styles.statChangeText}>{item.change}</Text>
            </View>
        </View>
    );

    const renderOrder = ({ item }) => (
        <TouchableOpacity style={styles.orderCard} activeOpacity={0.8}>
            <View style={styles.orderHeader}>
                <View>
                    <Text style={styles.orderCustomer}>{item.customer}</Text>
                    <Text style={styles.orderProduct}>{item.product}</Text>
                </View>
                <View style={styles.orderRight}>
                    <Text style={styles.orderAmount}>{item.amount}</Text>
                    <Text style={styles.orderTime}>{item.time}</Text>
                </View>
            </View>
            <View style={styles.orderFooter}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                    <Text style={[styles.statusText, { color: getStatusTextColor(item.status) }]}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>
                <TouchableOpacity>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );

    const renderTopProduct = ({ item }) => (
        <View style={styles.productCard}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.productStats}>
                    <Text style={styles.productSales}>{item.sales} sales</Text>
                    <Ionicons
                        name={item.trend === 'up' ? 'trending-up' : 'trending-down'}
                        size={14}
                        color={item.trend === 'up' ? COLORS.success : COLORS.error}
                    />
                </View>
                <Text style={styles.productRevenue}>{item.revenue}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Good Morning! 👋</Text>
                        <Text style={styles.shopName}>Nairobi Auto Parts</Text>
                    </View>
                    <View style={styles.headerActions}>
                        <TouchableOpacity style={styles.headerBtn}>
                            <Ionicons name="notifications-outline" size={24} color={COLORS.textPrimary} />
                            <View style={styles.notificationBadge} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerBtn}>
                            <Ionicons name="settings-outline" size={24} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Period Selector */}
                <View style={styles.periodSelector}>
                    {['Day', 'Week', 'Month', 'Year'].map(period => (
                        <TouchableOpacity
                            key={period}
                            style={[styles.periodBtn, selectedPeriod === period && styles.periodBtnActive]}
                            onPress={() => setSelectedPeriod(period)}
                        >
                            <Text style={[styles.periodText, selectedPeriod === period && styles.periodTextActive]}>
                                {period}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Stats Grid */}
                <FlatList
                    data={STATS}
                    renderItem={renderStatCard}
                    keyExtractor={item => item.id.toString()}
                    numColumns={2}
                    scrollEnabled={false}
                    contentContainerStyle={styles.statsGrid}
                    columnWrapperStyle={styles.statsRow}
                />

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.quickActions}>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={[styles.actionIcon, { backgroundColor: '#FEF3C7' }]}>
                                <Ionicons name="add-circle" size={28} color={COLORS.primary} />
                            </View>
                            <Text style={styles.actionText}>Add Product</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={[styles.actionIcon, { backgroundColor: '#DBEAFE' }]}>
                                <Ionicons name="cube" size={28} color="#1E40AF" />
                            </View>
                            <Text style={styles.actionText}>Inventory</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={[styles.actionIcon, { backgroundColor: '#D1FAE5' }]}>
                                <Ionicons name="receipt" size={28} color={COLORS.success} />
                            </View>
                            <Text style={styles.actionText}>Orders</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={[styles.actionIcon, { backgroundColor: '#E0E7FF' }]}>
                                <Ionicons name="chatbubbles" size={28} color="#6366F1" />
                            </View>
                            <Text style={styles.actionText}>Messages</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Recent Orders */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Orders</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAllText}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={RECENT_ORDERS}
                        renderItem={renderOrder}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                    />
                </View>

                {/* Top Products */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Top Products</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAllText}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={TOP_PRODUCTS}
                        renderItem={renderTopProduct}
                        keyExtractor={item => item.id.toString()}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.productsList}
                    />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: SIZES.padding, paddingVertical: 16
    },
    greeting: { ...FONTS.body2, color: COLORS.textSecondary },
    shopName: { ...FONTS.h2, color: COLORS.textPrimary, marginTop: 4 },
    headerActions: { flexDirection: 'row', gap: 12 },
    headerBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.white,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.light, position: 'relative'
    },
    notificationBadge: {
        position: 'absolute', top: 8, right: 8, width: 8, height: 8,
        borderRadius: 4, backgroundColor: COLORS.error
    },
    periodSelector: {
        flexDirection: 'row', paddingHorizontal: SIZES.padding, marginBottom: 16, gap: 8
    },
    periodBtn: {
        flex: 1, paddingVertical: 10, borderRadius: 12,
        backgroundColor: COLORS.white, alignItems: 'center', ...SHADOWS.light
    },
    periodBtnActive: { backgroundColor: COLORS.secondary },
    periodText: { ...FONTS.body3, color: COLORS.textSecondary },
    periodTextActive: { ...FONTS.body3, color: COLORS.white, fontWeight: '600' },
    statsGrid: { paddingHorizontal: SIZES.padding },
    statsRow: { gap: 12, marginBottom: 12 },
    statCard: {
        flex: 1, backgroundColor: COLORS.white, borderRadius: 16,
        padding: 16, ...SHADOWS.light
    },
    statIconContainer: {
        width: 48, height: 48, borderRadius: 12,
        justifyContent: 'center', alignItems: 'center', marginBottom: 12
    },
    statLabel: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 4 },
    statValue: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 8 },
    statChange: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    statChangeText: { ...FONTS.body4, color: COLORS.success, fontWeight: '600' },
    section: { marginTop: 24, marginBottom: 16 },
    sectionHeader: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: SIZES.padding, marginBottom: 12
    },
    sectionTitle: { ...FONTS.h3, color: COLORS.textPrimary },
    viewAllText: { ...FONTS.body3, color: COLORS.primary },
    quickActions: {
        flexDirection: 'row', paddingHorizontal: SIZES.padding, gap: 12
    },
    actionCard: { flex: 1, alignItems: 'center' },
    actionIcon: {
        width: 64, height: 64, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center', marginBottom: 8
    },
    actionText: { ...FONTS.body4, color: COLORS.textPrimary, textAlign: 'center' },
    orderCard: {
        backgroundColor: COLORS.white, marginHorizontal: SIZES.padding,
        marginBottom: 12, borderRadius: 12, padding: 16, ...SHADOWS.light
    },
    orderHeader: {
        flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12
    },
    orderCustomer: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 4 },
    orderProduct: { ...FONTS.body3, color: COLORS.textSecondary },
    orderRight: { alignItems: 'flex-end' },
    orderAmount: { ...FONTS.h4, color: COLORS.primary, marginBottom: 4 },
    orderTime: { ...FONTS.body4, color: COLORS.textSecondary },
    orderFooter: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
    },
    statusBadge: {
        paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12
    },
    statusText: { ...FONTS.body4, fontWeight: '600' },
    productsList: { paddingHorizontal: SIZES.padding },
    productCard: {
        width: 160, backgroundColor: COLORS.white, borderRadius: 12,
        padding: 12, marginRight: 12, ...SHADOWS.light
    },
    productImage: {
        width: '100%', height: 100, borderRadius: 8,
        backgroundColor: COLORS.surface, marginBottom: 8
    },
    productInfo: {},
    productName: { ...FONTS.h4, fontSize: 14, color: COLORS.textPrimary, marginBottom: 4 },
    productStats: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
    productSales: { ...FONTS.body4, color: COLORS.textSecondary },
    productRevenue: { ...FONTS.h4, color: COLORS.primary, fontSize: 14 }
});

export default DealerDashboardScreen;
