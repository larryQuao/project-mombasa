import React, { useState } from 'react';
import {
    View, Text, ScrollView, FlatList, StyleSheet, Image, TouchableOpacity, TextInput, Platform, Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import { useProductStore } from '../store/useProductStore';
import { useUserStore } from '../store/useUserStore';

// Mock Data for Categories (UI only)
const CATEGORIES = [
    { id: 1, name: 'All', icon: 'grid-outline' },
    { id: 2, name: 'Brakes', icon: 'disc-outline' },
    { id: 3, name: 'Engine', icon: 'settings-outline' },
    { id: 4, name: 'Suspension', icon: 'git-network-outline' },
    { id: 5, name: 'Body', icon: 'car-outline' },
];

const HomeScreen = ({ navigation }) => {
    // Store Hooks
    const {
        products, // Destructure products
        searchQuery, setSearchQuery,
        selectedCategory, setSelectedCategory,
        getFilteredProducts, checkFit
    } = useProductStore();

    const {
        userProfile,
        selectedVehicle, setSelectedVehicle, vehicles
    } = useUserStore();

    const filteredProducts = getFilteredProducts();
    const [vehicleModalVisible, setVehicleModalVisible] = useState(false);

    const renderProduct = ({ item }) => {
        const isMatch = checkFit(item.id, selectedVehicle);

        return (
            <TouchableOpacity
                style={styles.productCard}
                onPress={() => navigation.navigate('ProductDetail', { product: { ...item, isMatch }, vehicle: selectedVehicle })}
                activeOpacity={0.9}
            >
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.image }} style={styles.productImage} />
                    <TouchableOpacity style={styles.heartBtn}>
                        <Ionicons name="heart-outline" size={18} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>
                <View style={styles.productInfo}>
                    <Text numberOfLines={1} style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productPrice}>{item.price}</Text>
                    <View style={styles.ratingRow}>
                        <Ionicons name="star" size={12} color={COLORS.primary} />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    {/* FitMatch Indicator */}
                    <View style={[styles.fitBadge, { backgroundColor: isMatch ? COLORS.success : COLORS.error }]}>
                        <Text style={styles.fitText}>{isMatch ? 'Fits' : 'No Fit'}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const renderCategory = ({ item }) => (
        <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.welcomeText}>Hi, {userProfile.name} 👋</Text>
                        <TouchableOpacity style={styles.vehicleSelector} onPress={() => setVehicleModalVisible(true)}>
                            <Text style={styles.vehicleText}>{selectedVehicle}</Text>
                            <Ionicons name="chevron-down" size={16} color={COLORS.textSecondary} style={{ marginLeft: 4 }} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.profileBtn}>
                        <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
                        <View style={styles.notificationDot} />
                    </TouchableOpacity>
                </View>

                {/* Search */}
                <View style={styles.searchWrapper}>
                    <View style={styles.searchContainer}>
                        <Ionicons name="search-outline" size={24} color={COLORS.textPrimary} />
                        <TextInput
                            placeholder="Search your favourite parts..."
                            style={styles.searchInput}
                            placeholderTextColor={COLORS.textSecondary}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Ionicons name="options" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                {/* Banner */}
                <View style={styles.bannerContainer}>
                    <View style={styles.bannerContent}>
                        <Text style={styles.bannerTitle}>Explore Latest</Text>
                        <Text style={styles.bannerSubtitle}>Parts for your car</Text>
                        <TouchableOpacity style={styles.bannerBtn}>
                            <Text style={styles.bannerBtnText}>Explore</Text>
                        </TouchableOpacity>
                    </View>
                    <Image
                        source={{ uri: 'https://www.pngmart.com/files/22/Toyota-Fortuner-PNG-Picture.png' }} // Placeholder car
                        style={styles.bannerImage}
                    />
                </View>

                {/* Popular Segments (Categories) */}
                <Text style={styles.sectionTitle}>Popular Segments</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat.id}
                            style={[
                                styles.categoryChip,
                                selectedCategory === cat.name ? styles.categoryChipActive : null
                            ]}
                            onPress={() => setSelectedCategory(cat.name)}
                        >
                            {selectedCategory === cat.name ? (
                                <Text style={styles.categoryTextActive}>{cat.name}</Text>
                            ) : (
                                <Text style={styles.categoryText}>{cat.name}</Text>
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Most Searched / Result List */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        {searchQuery ? `Results for "${searchQuery}"` : "The most searched parts"}
                    </Text>
                    <TouchableOpacity><Text style={styles.seeAllText}>View all</Text></TouchableOpacity>
                </View>

                <FlatList
                    horizontal
                    data={filteredProducts}
                    renderItem={renderProduct}
                    keyExtractor={item => item.id.toString()}
                    contentContainerStyle={styles.productList}
                    showsHorizontalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={{ padding: 20, alignItems: 'center' }}>
                            <Text style={FONTS.body2}>No parts found matching your criteria.</Text>
                        </View>
                    }
                />

                {/* Recommended */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recommended For You</Text>
                    <TouchableOpacity><Text style={styles.seeAllText}>View all</Text></TouchableOpacity>
                </View>

                <FlatList
                    horizontal
                    data={products.slice().reverse()}
                    renderItem={renderProduct}
                    keyExtractor={item => item.id.toString()}
                    contentContainerStyle={styles.productList}
                    showsHorizontalScrollIndicator={false}
                />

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
                        <Text style={styles.sectionTitle}>Select Your Vehicle</Text>
                        {vehicles.map(vehicle => (
                            <TouchableOpacity
                                key={vehicle.id}
                                style={styles.vehicleOption}
                                onPress={() => {
                                    setSelectedVehicle(vehicle.name);
                                    setVehicleModalVisible(false);
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Ionicons name="car" size={24} color={COLORS.primary} style={{ marginRight: 12 }} />
                                    <Text style={FONTS.body1}>{vehicle.name}</Text>
                                </View>
                                {selectedVehicle === vehicle.name && (
                                    <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                                )}
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity
                            style={styles.closeModalBtn}
                            onPress={() => setVehicleModalVisible(false)}
                        >
                            <Text style={{ ...FONTS.btn, color: COLORS.primary }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
        marginTop: 10,
        marginBottom: 20,
    },
    welcomeText: { ...FONTS.h2, color: COLORS.textPrimary },
    vehicleSelector: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    vehicleText: { ...FONTS.body3, color: COLORS.textSecondary },
    profileBtn: {
        width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.white,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.light
    },
    avatar: { width: 44, height: 44, borderRadius: 22 },
    notificationDot: {
        position: 'absolute', top: 0, right: 0, width: 12, height: 12,
        borderRadius: 6, backgroundColor: COLORS.error, borderWidth: 2, borderColor: COLORS.white
    },
    searchWrapper: {
        flexDirection: 'row', alignItems: 'center', marginHorizontal: SIZES.padding, marginBottom: 24
    },
    searchContainer: {
        flex: 1, flexDirection: 'row', alignItems: 'center',
        backgroundColor: COLORS.white, paddingHorizontal: 16, height: 52, borderRadius: 12, marginRight: 12,
        ...SHADOWS.light
    },
    searchInput: { flex: 1, marginLeft: 10, ...FONTS.body2, color: COLORS.textPrimary },
    filterBtn: {
        width: 52, height: 52, borderRadius: 12, backgroundColor: COLORS.secondary,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.medium
    },
    bannerContainer: {
        marginHorizontal: SIZES.padding, backgroundColor: '#FDE68A', borderRadius: 24,
        padding: 24, flexDirection: 'row', alignItems: 'center', height: 160, marginBottom: 24,
        overflow: 'hidden', position: 'relative'
    },
    bannerContent: { flex: 1, zIndex: 2 },
    bannerTitle: { ...FONTS.h2, color: '#92400E', marginBottom: 4 },
    bannerSubtitle: { ...FONTS.body3, color: '#92400E', marginBottom: 16 },
    bannerBtn: {
        backgroundColor: COLORS.secondary, paddingHorizontal: 20, paddingVertical: 10,
        borderRadius: 20, alignSelf: 'flex-start'
    },
    bannerBtnText: { ...FONTS.btn, color: COLORS.white, fontSize: 12 },
    bannerImage: {
        position: 'absolute', right: -20, bottom: -20, width: 220, height: 140, resizeMode: 'contain', zIndex: 1
    },
    sectionTitle: { ...FONTS.h3, color: COLORS.textPrimary, marginHorizontal: SIZES.padding, marginBottom: 12 },
    categoryList: { paddingHorizontal: SIZES.padding, paddingBottom: 24 },
    categoryChip: {
        paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24,
        backgroundColor: COLORS.white, marginRight: 10, borderWidth: 1, borderColor: COLORS.border,
        ...SHADOWS.light
    },
    categoryChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
    categoryText: { ...FONTS.body3, color: COLORS.textSecondary },
    categoryTextActive: { ...FONTS.btn, color: COLORS.white },
    sectionHeader: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: SIZES.padding, marginBottom: 12
    },
    seeAllText: { ...FONTS.body3, color: COLORS.textSecondary },
    productList: { paddingHorizontal: SIZES.padding, paddingBottom: 24 },
    productCard: {
        width: 160, backgroundColor: COLORS.white, borderRadius: 16, marginRight: 16,
        padding: 12, ...SHADOWS.light
    },
    imageContainer: { position: 'relative', marginBottom: 8 },
    productImage: { width: '100%', height: 100, resizeMode: 'contain' },
    heartBtn: {
        position: 'absolute', top: 0, right: 0, backgroundColor: COLORS.white,
        padding: 6, borderRadius: 20, ...SHADOWS.light
    },
    productInfo: {},
    productName: { ...FONTS.h4, color: COLORS.textPrimary, fontSize: 14, marginBottom: 4 },
    productPrice: { ...FONTS.h3, color: COLORS.textPrimary, fontSize: 14, marginBottom: 4 },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    ratingText: { ...FONTS.body4, color: COLORS.textSecondary, marginLeft: 4, fontSize: 12 },
    fitBadge: {
        position: 'absolute', top: 4, left: 4, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4
    },
    fitText: { ...FONTS.body4, color: COLORS.white, fontSize: 10, fontWeight: 'bold' },

    // Modal Styles
    modalOverlay: {
        flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: SIZES.padding,
        paddingBottom: 40,
    },
    vehicleOption: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border,
    },
    closeModalBtn: {
        alignItems: 'center', marginTop: 20, padding: 10,
    },
});

export default HomeScreen;
