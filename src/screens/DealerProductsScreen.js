import React, { useState } from 'react';
import {
    View, Text, FlatList, StyleSheet, Image, TouchableOpacity, TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock Products Data
const PRODUCTS = [
    {
        id: 1,
        name: 'Brembo Brake Pads',
        category: 'Brakes',
        price: 'KSH 4,500',
        stock: 24,
        sold: 45,
        image: 'https://via.placeholder.com/100',
        status: 'active'
    },
    {
        id: 2,
        name: 'Toyota Oil Filter',
        category: 'Engine',
        price: 'KSH 1,250',
        stock: 56,
        sold: 38,
        image: 'https://via.placeholder.com/100',
        status: 'active'
    },
    {
        id: 3,
        name: 'Spark Plugs Set',
        category: 'Engine',
        price: 'KSH 2,800',
        stock: 8,
        sold: 22,
        image: 'https://via.placeholder.com/100',
        status: 'low-stock'
    },
    {
        id: 4,
        name: 'Air Filter',
        category: 'Engine',
        price: 'KSH 1,500',
        stock: 0,
        sold: 15,
        image: 'https://via.placeholder.com/100',
        status: 'out-of-stock'
    },
];

const DealerProductsScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState('All');

    const filteredProducts = PRODUCTS.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return COLORS.success;
            case 'low-stock': return '#F59E0B';
            case 'out-of-stock': return COLORS.error;
            default: return COLORS.textSecondary;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'active': return 'Active';
            case 'low-stock': return 'Low Stock';
            case 'out-of-stock': return 'Out of Stock';
            default: return 'Unknown';
        }
    };

    const renderProduct = ({ item }) => (
        <TouchableOpacity style={styles.productCard} activeOpacity={0.8}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <View style={styles.productHeader}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.productCategory}>{item.category}</Text>
                    </View>
                    <TouchableOpacity style={styles.moreBtn}>
                        <Ionicons name="ellipsis-vertical" size={20} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.productStats}>
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Price</Text>
                        <Text style={styles.statValue}>{item.price}</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Stock</Text>
                        <Text style={[styles.statValue, { color: getStatusColor(item.status) }]}>
                            {item.stock}
                        </Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statLabel}>Sold</Text>
                        <Text style={styles.statValue}>{item.sold}</Text>
                    </View>
                </View>

                <View style={styles.productFooter}>
                    <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
                        <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
                        <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                            {getStatusText(item.status)}
                        </Text>
                    </View>
                    <TouchableOpacity style={styles.editBtn}>
                        <Ionicons name="create-outline" size={18} color={COLORS.white} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Products</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Ionicons name="add" size={24} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
                <TextInput
                    placeholder="Search products..."
                    style={styles.searchInput}
                    placeholderTextColor={COLORS.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {['All', 'Active', 'Low Stock', 'Out of Stock'].map(tab => (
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

            {/* Products List */}
            <FlatList
                data={filteredProducts}
                renderItem={renderProduct}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.productsList}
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
    addBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.medium
    },
    searchContainer: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding, paddingHorizontal: 16, height: 48,
        borderRadius: 12, marginBottom: 16, ...SHADOWS.light
    },
    searchInput: { flex: 1, marginLeft: 10, ...FONTS.body2, color: COLORS.textPrimary },
    tabsContainer: { flexDirection: 'row', marginHorizontal: SIZES.padding, marginBottom: 16 },
    tab: {
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
        backgroundColor: COLORS.white, marginRight: 8, borderWidth: 1, borderColor: COLORS.border
    },
    tabActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
    tabText: { ...FONTS.body4, color: COLORS.textSecondary },
    tabTextActive: { ...FONTS.body4, color: COLORS.white, fontWeight: '600' },
    productsList: { paddingHorizontal: SIZES.padding, paddingBottom: 20 },
    productCard: {
        flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 16,
        padding: 12, marginBottom: 12, ...SHADOWS.light
    },
    productImage: {
        width: 100, height: 100, borderRadius: 12, backgroundColor: COLORS.surface
    },
    productInfo: { flex: 1, marginLeft: 12 },
    productHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
    productName: { ...FONTS.h4, color: COLORS.textPrimary },
    productCategory: { ...FONTS.body4, color: COLORS.textSecondary, marginTop: 2 },
    moreBtn: { padding: 4 },
    productStats: { flexDirection: 'row', marginBottom: 12 },
    statItem: { flex: 1 },
    statLabel: { ...FONTS.body4, color: COLORS.textSecondary, marginBottom: 2 },
    statValue: { ...FONTS.h4, color: COLORS.textPrimary, fontSize: 14 },
    statDivider: { width: 1, backgroundColor: COLORS.border, marginHorizontal: 8 },
    productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    statusBadge: {
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10,
        paddingVertical: 4, borderRadius: 12
    },
    statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
    statusText: { ...FONTS.body4, fontWeight: '600' },
    editBtn: {
        width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.secondary,
        justifyContent: 'center', alignItems: 'center'
    }
});

export default DealerProductsScreen;
