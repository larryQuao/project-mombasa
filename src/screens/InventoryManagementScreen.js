import React, { useState } from 'react';
import {
    View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import Toast from '../components/Toast';

// Mock inventory data
const INVENTORY_DATA = [
    { id: 1, name: 'Brembo Brake Pads', sku: 'BRK-001', stock: 15, minStock: 10, price: 'KSH 4,500', category: 'Brakes' },
    { id: 2, name: 'Toyota Oil Filter', sku: 'OIL-002', stock: 3, minStock: 5, price: 'KSH 1,250', category: 'Engine' },
    { id: 3, name: 'Spark Plugs Set', sku: 'SPK-003', stock: 0, minStock: 8, price: 'KSH 2,800', category: 'Engine' },
    { id: 4, name: 'Air Filter', sku: 'AIR-004', stock: 8, minStock: 6, price: 'KSH 1,800', category: 'Engine' },
    { id: 5, name: 'Headlight Bulbs', sku: 'LGT-005', stock: 25, minStock: 10, price: 'KSH 950', category: 'Lighting' },
    { id: 6, name: 'Shock Absorbers', sku: 'SUS-006', stock: 4, minStock: 5, price: 'KSH 8,500', category: 'Suspension' },
];

const InventoryManagementScreen = ({ navigation }) => {
    const [inventory, setInventory] = useState(INVENTORY_DATA);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');

    const filters = ['All', 'Low Stock', 'Out of Stock', 'In Stock'];

    const filteredInventory = inventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.sku.toLowerCase().includes(searchQuery.toLowerCase());

        let matchesFilter = true;
        if (selectedFilter === 'Low Stock') matchesFilter = item.stock > 0 && item.stock < item.minStock;
        else if (selectedFilter === 'Out of Stock') matchesFilter = item.stock === 0;
        else if (selectedFilter === 'In Stock') matchesFilter = item.stock >= item.minStock;

        return matchesSearch && matchesFilter;
    });

    const stats = {
        total: inventory.length,
        lowStock: inventory.filter(i => i.stock > 0 && i.stock < i.minStock).length,
        outOfStock: inventory.filter(i => i.stock === 0).length,
    };

    const getStockStatus = (item) => {
        if (item.stock === 0) return { icon: 'close-circle', color: COLORS.error, label: 'Out' };
        if (item.stock < item.minStock) return { icon: 'warning', color: '#F59E0B', label: 'Low' };
        return { icon: 'checkmark-circle', color: COLORS.success, label: 'OK' };
    };

    const handleStockUpdate = (itemId, newStock) => {
        setInventory(prev => prev.map(item =>
            item.id === itemId ? { ...item, stock: Math.max(0, newStock) } : item
        ));

        // Show success toast
        setToastMessage('Stock updated successfully!');
        setToastType('success');
        setToastVisible(true);
    };

    const renderInventoryItem = ({ item }) => {
        const status = getStockStatus(item);

        return (
            <View style={styles.inventoryCard}>
                <View style={styles.itemHeader}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemSku}>SKU: {item.sku}</Text>
                        <Text style={styles.itemCategory}>{item.category}</Text>
                    </View>
                    <Ionicons name={status.icon} size={24} color={status.color} />
                </View>

                <View style={styles.itemDetails}>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Current Stock</Text>
                        <Text style={[styles.detailValue, { color: status.color }]}>
                            {item.stock} units
                        </Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Min Stock</Text>
                        <Text style={styles.detailValue}>{item.minStock} units</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Price</Text>
                        <Text style={styles.detailValue}>{item.price}</Text>
                    </View>
                </View>

                <View style={styles.itemActions}>
                    <TouchableOpacity
                        style={styles.actionBtn}
                        onPress={() => handleStockUpdate(item.id, item.stock - 1)}
                    >
                        <Ionicons name="remove" size={20} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.stockInput}>{item.stock}</Text>
                    <TouchableOpacity
                        style={styles.actionBtn}
                        onPress={() => handleStockUpdate(item.id, item.stock + 1)}
                    >
                        <Ionicons name="add" size={20} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.updateBtn, { marginLeft: 'auto' }]}>
                        <Text style={styles.updateBtnText}>Update Stock</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Toast Notification */}
            <Toast
                visible={toastVisible}
                message={toastMessage}
                type={toastType}
                onHide={() => setToastVisible(false)}
            />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Inventory Management</Text>
                <TouchableOpacity>
                    <Ionicons name="download-outline" size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{stats.total}</Text>
                        <Text style={styles.statLabel}>Total Items</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={[styles.statValue, { color: '#F59E0B' }]}>{stats.lowStock}</Text>
                        <Text style={styles.statLabel}>Low Stock</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={[styles.statValue, { color: COLORS.error }]}>{stats.outOfStock}</Text>
                        <Text style={styles.statLabel}>Out of Stock</Text>
                    </View>
                </View>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={COLORS.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by name or SKU..."
                        placeholderTextColor={COLORS.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Filters */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
                    {filters.map(filter => (
                        <TouchableOpacity
                            key={filter}
                            style={[
                                styles.filterChip,
                                selectedFilter === filter && styles.filterChipActive
                            ]}
                            onPress={() => setSelectedFilter(filter)}
                        >
                            <Text style={[
                                styles.filterText,
                                selectedFilter === filter && styles.filterTextActive
                            ]}>
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Inventory List */}
                <View style={styles.inventoryList}>
                    <FlatList
                        data={filteredInventory}
                        renderItem={renderInventoryItem}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <Ionicons name="archive-outline" size={64} color={COLORS.border} />
                                <Text style={styles.emptyText}>No items found</Text>
                            </View>
                        }
                    />
                </View>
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
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    backBtn: { width: 40, height: 40, justifyContent: 'center' },
    headerTitle: { ...FONTS.h3, color: COLORS.textPrimary, flex: 1, marginLeft: 12 },
    statsContainer: {
        flexDirection: 'row',
        marginHorizontal: SIZES.padding,
        marginTop: 16,
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        ...SHADOWS.light,
    },
    statValue: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 4 },
    statLabel: { ...FONTS.body4, color: COLORS.textSecondary },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        marginTop: 16,
        paddingHorizontal: 16,
        height: 48,
        borderRadius: 12,
        ...SHADOWS.light,
    },
    searchInput: { flex: 1, marginLeft: 12, ...FONTS.body2, color: COLORS.textPrimary },
    filterContainer: {
        marginTop: 16,
        paddingLeft: SIZES.padding,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        marginRight: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    filterText: { ...FONTS.body3, color: COLORS.textSecondary },
    filterTextActive: { color: COLORS.white, fontWeight: '600' },
    inventoryList: { paddingHorizontal: SIZES.padding, paddingTop: 16 },
    inventoryCard: {
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        ...SHADOWS.light,
    },
    itemHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    itemName: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 4 },
    itemSku: { ...FONTS.body4, color: COLORS.textSecondary, marginBottom: 2 },
    itemCategory: { ...FONTS.body4, color: COLORS.primary },
    itemDetails: { marginBottom: 12 },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    detailLabel: { ...FONTS.body3, color: COLORS.textSecondary },
    detailValue: { ...FONTS.body3, color: COLORS.textPrimary, fontWeight: '600' },
    itemActions: { flexDirection: 'row', alignItems: 'center' },
    actionBtn: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stockInput: {
        ...FONTS.h4,
        color: COLORS.textPrimary,
        marginHorizontal: 16,
        minWidth: 40,
        textAlign: 'center',
    },
    updateBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    updateBtnText: { ...FONTS.body3, color: COLORS.white, fontWeight: '600' },
    emptyState: { alignItems: 'center', padding: 40 },
    emptyText: { ...FONTS.body2, color: COLORS.textSecondary, marginTop: 12 },
});

export default InventoryManagementScreen;
