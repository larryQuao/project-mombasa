import React, { useState } from 'react';
import {
    View, Text, FlatList, StyleSheet, Image, TouchableOpacity, TextInput, Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock product data
const MOCK_PRODUCTS = [
    { id: 1, name: 'Brembo Brake Pads', price: 'KSH 4,500', stock: 15, category: 'Brakes', image: 'https://via.placeholder.com/100', status: 'active' },
    { id: 2, name: 'Toyota Oil Filter', price: 'KSH 1,250', stock: 3, category: 'Engine', image: 'https://via.placeholder.com/100', status: 'active' },
    { id: 3, name: 'Spark Plugs Set', price: 'KSH 2,800', stock: 0, category: 'Engine', image: 'https://via.placeholder.com/100', status: 'out_of_stock' },
    { id: 4, name: 'Air Filter', price: 'KSH 1,800', stock: 8, category: 'Engine', image: 'https://via.placeholder.com/100', status: 'active' },
    { id: 5, name: 'Headlight Bulbs', price: 'KSH 950', stock: 25, category: 'Lighting', image: 'https://via.placeholder.com/100', status: 'active' },
];

const MyProductsScreen = ({ navigation }) => {
    const [products, setProducts] = useState(MOCK_PRODUCTS);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Brakes', 'Engine', 'Lighting', 'Suspension', 'Body'];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const getStockStatus = (stock) => {
        if (stock === 0) return { label: 'Out of Stock', color: COLORS.error };
        if (stock < 5) return { label: 'Low Stock', color: '#F59E0B' };
        return { label: 'In Stock', color: COLORS.success };
    };

    const renderProduct = ({ item }) => {
        const stockStatus = getStockStatus(item.stock);

        return (
            <View style={styles.productCard}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                    <Text style={styles.productCategory}>{item.category}</Text>
                    <View style={styles.productFooter}>
                        <Text style={styles.productPrice}>{item.price}</Text>
                        <View style={[styles.stockBadge, { backgroundColor: stockStatus.color + '20' }]}>
                            <Text style={[styles.stockText, { color: stockStatus.color }]}>
                                {item.stock} units
                            </Text>
                        </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: stockStatus.color + '20' }]}>
                        <View style={[styles.statusDot, { backgroundColor: stockStatus.color }]} />
                        <Text style={[styles.statusText, { color: stockStatus.color }]}>{stockStatus.label}</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.moreBtn}>
                    <Ionicons name="ellipsis-vertical" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Products</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Ionicons name="add-circle" size={28} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={COLORS.textSecondary} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    placeholderTextColor={COLORS.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Category Filter */}
            <View style={styles.categoryContainer}>
                <FlatList
                    horizontal
                    data={categories}
                    keyExtractor={(item) => item}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.categoryChip,
                                selectedCategory === item && styles.categoryChipActive
                            ]}
                            onPress={() => setSelectedCategory(item)}
                        >
                            <Text style={[
                                styles.categoryText,
                                selectedCategory === item && styles.categoryTextActive
                            ]}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{products.length}</Text>
                    <Text style={styles.statLabel}>Total Products</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{products.filter(p => p.stock > 0).length}</Text>
                    <Text style={styles.statLabel}>In Stock</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{products.filter(p => p.stock < 5).length}</Text>
                    <Text style={styles.statLabel}>Low Stock</Text>
                </View>
            </View>

            {/* Product List */}
            <FlatList
                data={filteredProducts}
                renderItem={renderProduct}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.productList}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="cube-outline" size={64} color={COLORS.border} />
                        <Text style={styles.emptyText}>No products found</Text>
                    </View>
                }
            />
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
    addBtn: {},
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
    categoryContainer: {
        marginTop: 16,
        paddingLeft: SIZES.padding,
    },
    categoryChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        marginRight: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    categoryChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    categoryText: { ...FONTS.body3, color: COLORS.textSecondary },
    categoryTextActive: { color: COLORS.white, fontWeight: '600' },
    statsRow: {
        flexDirection: 'row',
        marginHorizontal: SIZES.padding,
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 16,
        ...SHADOWS.light,
    },
    statBox: { flex: 1, alignItems: 'center' },
    statValue: { ...FONTS.h3, color: COLORS.textPrimary, marginBottom: 4 },
    statLabel: { ...FONTS.body4, color: COLORS.textSecondary, textAlign: 'center' },
    productList: { padding: SIZES.padding },
    productCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        ...SHADOWS.light,
    },
    productImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: COLORS.surface },
    productInfo: { flex: 1, marginLeft: 12 },
    productName: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 4 },
    productCategory: { ...FONTS.body4, color: COLORS.textSecondary, marginBottom: 8 },
    productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    productPrice: { ...FONTS.h4, color: COLORS.primary },
    stockBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    stockText: { ...FONTS.body4, fontWeight: '600' },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginTop: 8,
    },
    statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
    statusText: { ...FONTS.body4, fontWeight: '600' },
    moreBtn: { padding: 8 },
    emptyState: { alignItems: 'center', padding: 40 },
    emptyText: { ...FONTS.body2, color: COLORS.textSecondary, marginTop: 12 },
});

export default MyProductsScreen;
