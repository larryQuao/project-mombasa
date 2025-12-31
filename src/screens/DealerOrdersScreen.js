import React, { useState } from 'react';
import {
    View, Text, FlatList, StyleSheet, TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock Orders Data
const ORDERS = [
    {
        id: '001',
        customer: { name: 'John Doe', phone: '+254 712 345 678' },
        product: 'Brembo Brake Pads',
        quantity: 2,
        amount: 'KSH 9,000',
        status: 'pending',
        date: '2 hours ago',
        deliveryAddress: 'Nairobi CBD'
    },
    {
        id: '002',
        customer: { name: 'Jane Smith', phone: '+254 723 456 789' },
        product: 'Toyota Oil Filter',
        quantity: 1,
        amount: 'KSH 1,250',
        status: 'confirmed',
        date: '5 hours ago',
        deliveryAddress: 'Westlands'
    },
    {
        id: '003',
        customer: { name: 'Mike Johnson', phone: '+254 734 567 890' },
        product: 'Spark Plugs Set',
        quantity: 1,
        amount: 'KSH 2,800',
        status: 'in-transit',
        date: '1 day ago',
        deliveryAddress: 'Karen'
    },
    {
        id: '004',
        customer: { name: 'Sarah Williams', phone: '+254 745 678 901' },
        product: 'Air Filter',
        quantity: 3,
        amount: 'KSH 4,500',
        status: 'delivered',
        date: '2 days ago',
        deliveryAddress: 'Kilimani'
    },
];

const DealerOrdersScreen = ({ navigation }) => {
    const [selectedTab, setSelectedTab] = useState('All');

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return '#FEF3C7';
            case 'confirmed': return '#DBEAFE';
            case 'in-transit': return '#E0E7FF';
            case 'delivered': return '#D1FAE5';
            case 'cancelled': return '#FEE2E2';
            default: return COLORS.surface;
        }
    };

    const getStatusTextColor = (status) => {
        switch (status) {
            case 'pending': return '#92400E';
            case 'confirmed': return '#1E40AF';
            case 'in-transit': return '#4338CA';
            case 'delivered': return '#065F46';
            case 'cancelled': return '#991B1B';
            default: return COLORS.textSecondary;
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return 'time-outline';
            case 'confirmed': return 'checkmark-circle-outline';
            case 'in-transit': return 'car-outline';
            case 'delivered': return 'checkmark-done-circle';
            case 'cancelled': return 'close-circle-outline';
            default: return 'help-circle-outline';
        }
    };

    const renderOrder = ({ item }) => (
        <TouchableOpacity style={styles.orderCard} activeOpacity={0.8}>
            <View style={styles.orderHeader}>
                <View style={{ flex: 1 }}>
                    <View style={styles.orderIdRow}>
                        <Text style={styles.orderId}>#{item.id}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                            <Ionicons
                                name={getStatusIcon(item.status)}
                                size={12}
                                color={getStatusTextColor(item.status)}
                            />
                            <Text style={[styles.statusText, { color: getStatusTextColor(item.status) }]}>
                                {item.status.replace('-', ' ').toUpperCase()}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.orderDate}>{item.date}</Text>
                </View>
            </View>

            <View style={styles.orderDivider} />

            <View style={styles.orderBody}>
                <View style={styles.infoRow}>
                    <Ionicons name="person-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>{item.customer.name}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Ionicons name="call-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>{item.customer.phone}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Ionicons name="cube-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>{item.product} (x{item.quantity})</Text>
                </View>
                <View style={styles.infoRow}>
                    <Ionicons name="location-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>{item.deliveryAddress}</Text>
                </View>
            </View>

            <View style={styles.orderFooter}>
                <Text style={styles.orderAmount}>{item.amount}</Text>
                <View style={styles.actionButtons}>
                    {item.status === 'pending' && (
                        <>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.success }]}>
                                <Ionicons name="checkmark" size={18} color={COLORS.white} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.error }]}>
                                <Ionicons name="close" size={18} color={COLORS.white} />
                            </TouchableOpacity>
                        </>
                    )}
                    <TouchableOpacity style={styles.detailsBtn}>
                        <Text style={styles.detailsText}>Details</Text>
                        <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Orders</Text>
                <View style={styles.headerStats}>
                    <View style={styles.statBadge}>
                        <Text style={styles.statBadgeText}>{ORDERS.length} Total</Text>
                    </View>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {['All', 'Pending', 'Confirmed', 'In Transit', 'Delivered'].map(tab => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, selectedTab === tab && styles.tabActive]}
                        onPress={() => setSelectedTab(tab)}
                    >
                        <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Orders List */}
            <FlatList
                data={ORDERS}
                renderItem={renderOrder}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.ordersList}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: SIZES.padding, paddingVertical: 12
    },
    headerTitle: { ...FONTS.h2, color: COLORS.textPrimary },
    headerStats: { flexDirection: 'row', gap: 8 },
    statBadge: {
        backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12
    },
    statBadgeText: { ...FONTS.body4, color: COLORS.white, fontWeight: '600' },
    tabsContainer: {
        flexDirection: 'row', marginHorizontal: SIZES.padding, marginBottom: 16,
        flexWrap: 'wrap', gap: 8
    },
    tab: {
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
        backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border
    },
    tabActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
    tabText: { ...FONTS.body4, color: COLORS.textSecondary },
    tabTextActive: { ...FONTS.body4, color: COLORS.white, fontWeight: '600' },
    ordersList: { paddingHorizontal: SIZES.padding, paddingBottom: 20 },
    orderCard: {
        backgroundColor: COLORS.white, borderRadius: 16, padding: 16,
        marginBottom: 12, ...SHADOWS.light
    },
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    orderIdRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
    orderId: { ...FONTS.h4, color: COLORS.textPrimary },
    orderDate: { ...FONTS.body4, color: COLORS.textSecondary },
    statusBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12
    },
    statusText: { ...FONTS.body4, fontWeight: '600', fontSize: 10 },
    orderDivider: { height: 1, backgroundColor: COLORS.border, marginBottom: 12 },
    orderBody: { marginBottom: 12 },
    infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
    infoText: { ...FONTS.body3, color: COLORS.textPrimary, flex: 1 },
    orderFooter: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
    },
    orderAmount: { ...FONTS.h3, color: COLORS.primary },
    actionButtons: { flexDirection: 'row', gap: 8 },
    actionBtn: {
        width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center'
    },
    detailsBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12,
        backgroundColor: `${COLORS.primary}20`
    },
    detailsText: { ...FONTS.body4, color: COLORS.primary, fontWeight: '600' }
});

export default DealerOrdersScreen;
