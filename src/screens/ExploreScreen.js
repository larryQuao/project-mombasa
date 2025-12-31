import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, FlatList, Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES } from '../theme';
import { useProductStore } from '../store/useProductStore';
import { useUserStore } from '../store/useUserStore';

const CATEGORIES = [
    { id: 1, name: 'Engine Parts', icon: 'build', color: '#EF4444' },
    { id: 2, name: 'Body Parts', icon: 'car-sport', color: '#F59E0B' },
    { id: 3, name: 'Lighting', icon: 'bulb', color: '#10B981' },
    { id: 4, name: 'Suspension', icon: 'settings', color: '#3B82F6' },
    { id: 5, name: 'Electronics', icon: 'flash', color: '#8B5CF6' },
    { id: 6, name: 'Accessories', icon: 'briefcase', color: '#EC4899' },
    { id: 7, name: 'Brakes', icon: 'disc', color: '#14B8A6' },
    { id: 8, name: 'Filters', icon: 'funnel', color: '#F97316' },
    { id: 9, name: 'Others', icon: 'apps', color: '#6B7280' },
];

const QUICK_FILTERS = ['Best Match', 'Cheapest', 'Top Rated', 'Fast Delivery', 'OEM Only'];

const ExploreScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [vehicleModalVisible, setVehicleModalVisible] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState('Best Match');

    const products = useProductStore(state => state.products);
    const { selectedVehicle, vehicles, setSelectedVehicle } = useUserStore();

    // Mock recently viewed - in production this would come from store
    const recentlyViewed = products.slice(0, 3);
    const trending = products.slice(0, 4);
    const recommended = products.slice(2, 6);

    const renderCategoryItem = ({ item }) => (
        <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
            <View style={[styles.categoryIconContainer, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={28} color={item.color} />
            </View>
            <Text style={styles.categoryName}>{item.name}</Text>
        </TouchableOpacity>
    );

    const renderProductCard = ({ item }) => (
        <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetail', { product: { ...item, isMatch: true }, vehicle: selectedVehicle?.name })}
        >
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.price}</Text>
                <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={12} color={COLORS.primary} />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderSmallProductCard = ({ item }) => (
        <TouchableOpacity
            style={styles.smallProductCard}
            onPress={() => navigation.navigate('ProductDetail', { product: { ...item, isMatch: true }, vehicle: selectedVehicle?.name })}
        >
            <Image source={{ uri: item.image }} style={styles.smallProductImage} />
            <Text style={styles.smallProductName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.smallProductPrice}>{item.price}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Search Bar */}
                <View style={styles.searchSection}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color={COLORS.textSecondary} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search any part for your vehicle"
                            placeholderTextColor={COLORS.textSecondary}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                        <TouchableOpacity>
                            <Ionicons name="options" size={20} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    {/* Vehicle Selector */}
                    <TouchableOpacity
                        style={styles.vehicleSelector}
                        onPress={() => setVehicleModalVisible(true)}
                    >
                        <Ionicons name="car-sport" size={18} color={COLORS.primary} />
                        <Text style={styles.vehicleSelectorText}>
                            {selectedVehicle?.name || 'Select Vehicle'}
                        </Text>
                        <Ionicons name="chevron-down" size={16} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* Categories Grid */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Browse Categories</Text>
                    <FlatList
                        data={CATEGORIES}
                        renderItem={renderCategoryItem}
                        keyExtractor={item => item.id.toString()}
                        numColumns={3}
                        scrollEnabled={false}
                        columnWrapperStyle={styles.categoryRow}
                    />
                </View>

                {/* Quick Filters */}
                <View style={styles.section}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {QUICK_FILTERS.map(filter => (
                            <TouchableOpacity
                                key={filter}
                                style={[
                                    styles.filterChip,
                                    selectedFilter === filter && styles.filterChipActive
                                ]}
                                onPress={() => setSelectedFilter(filter)}
                            >
                                <Text style={[
                                    styles.filterChipText,
                                    selectedFilter === filter && styles.filterChipTextActive
                                ]}>
                                    {filter}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Trending Parts */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>🔥 Trending for Your Vehicle</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        horizontal
                        data={trending}
                        renderItem={renderProductCard}
                        keyExtractor={item => item.id.toString()}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                    />
                </View>

                {/* Recommended For You */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>⭐ Recommended For You</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        horizontal
                        data={recommended}
                        renderItem={renderProductCard}
                        keyExtractor={item => item.id.toString()}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                    />
                </View>

                {/* Recently Viewed */}
                {recentlyViewed.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Recently Viewed</Text>
                        <FlatList
                            horizontal
                            data={recentlyViewed}
                            renderItem={renderSmallProductCard}
                            keyExtractor={item => item.id.toString()}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.horizontalList}
                        />
                    </View>
                )}
            </ScrollView>

            {/* Vehicle Selection Modal */}
            <Modal
                visible={vehicleModalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setVehicleModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Vehicle</Text>
                            <TouchableOpacity onPress={() => setVehicleModalVisible(false)}>
                                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                            </TouchableOpacity>
                        </View>
                        {vehicles.map(vehicle => (
                            <TouchableOpacity
                                key={vehicle.id}
                                style={styles.vehicleOption}
                                onPress={() => {
                                    setSelectedVehicle(vehicle);
                                    setVehicleModalVisible(false);
                                }}
                            >
                                <Text style={styles.vehicleOptionText}>{vehicle.name}</Text>
                                {selectedVehicle?.id === vehicle.id && (
                                    <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },

    searchSection: { padding: SIZES.padding, paddingBottom: 0 },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 50,
        marginBottom: 12,
    },
    searchInput: { flex: 1, marginLeft: 12, ...FONTS.body1, color: COLORS.textPrimary },

    vehicleSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        alignSelf: 'flex-start',
    },
    vehicleSelectorText: { ...FONTS.body2, color: COLORS.primary, marginHorizontal: 8, fontWeight: '600' },

    section: { marginTop: 24, paddingHorizontal: SIZES.padding },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    sectionTitle: { ...FONTS.h3, fontSize: 18, color: COLORS.textPrimary },
    seeAllText: { ...FONTS.body2, color: COLORS.primary, fontWeight: 'bold' },

    categoryRow: { justifyContent: 'space-between', marginBottom: 12 },
    categoryCard: {
        width: '31%',
        aspectRatio: 1,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    categoryIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    categoryName: { ...FONTS.body3, color: COLORS.textPrimary, textAlign: 'center', fontWeight: '600' },

    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.surface,
        marginRight: 8,
    },
    filterChipActive: { backgroundColor: COLORS.primary },
    filterChipText: { ...FONTS.body3, color: COLORS.textPrimary, fontWeight: '600' },
    filterChipTextActive: { color: COLORS.white },

    horizontalList: { paddingRight: SIZES.padding },
    productCard: {
        width: 160,
        marginRight: 12,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        overflow: 'hidden',
    },
    productImage: { width: '100%', height: 120, backgroundColor: '#F3F4F6' },
    productInfo: { padding: 12 },
    productName: { ...FONTS.body2, color: COLORS.textPrimary, marginBottom: 4, fontWeight: '600' },
    productPrice: { ...FONTS.h4, color: COLORS.primary, marginBottom: 4 },
    ratingContainer: { flexDirection: 'row', alignItems: 'center' },
    ratingText: { ...FONTS.body4, color: COLORS.textSecondary, marginLeft: 4 },

    smallProductCard: { width: 100, marginRight: 12 },
    smallProductImage: { width: 100, height: 80, borderRadius: 8, backgroundColor: '#F3F4F6', marginBottom: 4 },
    smallProductName: { ...FONTS.body4, color: COLORS.textPrimary, marginBottom: 2 },
    smallProductPrice: { ...FONTS.body3, color: COLORS.primary, fontWeight: 'bold' },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '70%',
    },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    modalTitle: { ...FONTS.h2, color: COLORS.textPrimary },
    vehicleOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    vehicleOptionText: { ...FONTS.body1, color: COLORS.textPrimary },
});

export default ExploreScreen;
