import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, FlatList, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import Button from '../components/Button';
import FitMatchBadge from '../components/FitMatchBadge';
import { useProductStore } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }) => {
    // 1. Get initial params
    const { product: initialProduct, vehicle } = route.params;

    // 2. Refresh full product data from store
    const fullProducts = useProductStore(state => state.products);
    const storeProduct = fullProducts.find(p => p.id === initialProduct.id);
    const product = storeProduct || initialProduct; // Fallback

    const [quantity, setQuantity] = useState(1);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const addItem = useCartStore(state => state.addItem);

    // Derived state (prevents infinite loop from selector returning new reference)
    const relatedProducts = React.useMemo(() =>
        fullProducts.filter(p => product.relatedIds?.includes(p.id)),
        [fullProducts, product.relatedIds]
    );

    const increment = () => setQuantity(q => q + 1);
    const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

    const renderImageItem = ({ item }) => (
        <Image source={{ uri: item }} style={styles.galleryImage} />
    );

    const renderSpecRow = (label, value) => (
        <View style={styles.specRow} key={label}>
            <Text style={styles.specLabel}>{label}</Text>
            <Text style={styles.specValue}>{value}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {/* Header Overlay */}
                <View style={styles.headerNav}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navBtn}>
                        <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navBtn}>
                        <Ionicons name="heart-outline" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* 1. Gallery */}
                <View>
                    <FlatList
                        data={product.images || [product.image]} // Fallback to single image
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => {
                            setActiveImageIndex(Math.round(e.nativeEvent.contentOffset.x / width));
                        }}
                        renderItem={renderImageItem}
                        keyExtractor={(_, i) => i.toString()}
                    />
                    {/* Pagination Dots */}
                    {(product.images?.length > 1) && (
                        <View style={styles.pagination}>
                            {product.images.map((_, i) => (
                                <View key={i} style={[styles.dot, i === activeImageIndex && styles.activeDot]} />
                            ))}
                        </View>
                    )}
                </View>

                <View style={styles.content}>
                    {/* 2. Title, Price, Rating */}
                    <Text style={styles.title}>{product.name}</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>{product.price}</Text>
                        <View style={styles.ratingBadge}>
                            <Ionicons name="star" size={14} color={COLORS.primary} />
                            <Text style={styles.ratingText}>{product.rating} ({product.reviewsCount || 0} reviews)</Text>
                        </View>
                    </View>

                    {/* 3. Consistency/Condition Badges */}
                    <View style={styles.badgeRow}>
                        {product.condition && (
                            <View style={styles.infoBadge}>
                                <Text style={styles.infoBadgeText}>{product.condition}</Text>
                            </View>
                        )}
                        {product.warranty && (
                            <View style={[styles.infoBadge, { marginLeft: 8, backgroundColor: '#ECFDF5' }]}>
                                <Ionicons name="shield-checkmark" size={12} color={COLORS.success} style={{ marginRight: 4 }} />
                                <Text style={[styles.infoBadgeText, { color: COLORS.success }]}>{product.warranty}</Text>
                            </View>
                        )}
                    </View>

                    {/* 4. FitMatch Block */}
                    <View style={styles.fitMatchContainer}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={styles.sectionLabel}>Compatibility Check</Text>
                            <FitMatchBadge isMatch={initialProduct.isMatch} vehicleName={vehicle} />
                        </View>
                        <Text style={styles.fitMatchNote}>
                            {initialProduct.isMatch
                                ? `Verified to fit your ${vehicle}.`
                                : `Warning: Does not fit your ${vehicle}.`}
                        </Text>
                        {product.fitment && (
                            <View style={{ marginTop: 12 }}>
                                <Text style={styles.subLabel}>Fitment Details:</Text>
                                <Text style={styles.bodyTextSmall}>{product.fitment.summary}</Text>
                                <Text style={styles.bodyTextSmall}>Trims: {product.fitment.trims.join(', ')}</Text>
                            </View>
                        )}
                    </View>

                    {/* 5. Specs Section */}
                    {product.specs && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Specifications</Text>
                            <View style={styles.specsTable}>
                                {Object.entries(product.specs).map(([key, value]) => renderSpecRow(key, value))}
                            </View>
                        </View>
                    )}

                    {/* 6. Description */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.bodyText}>
                            High-quality replacement part manufactured to OEM specifications.
                            Ensures durability and optimal performance.
                        </Text>
                    </View>

                    {/* 7. Seller Info */}
                    {product.seller && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Sold By</Text>
                            <View style={styles.sellerCard}>
                                <View style={styles.sellerAvatar}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.white }}>{product.seller.name[0]}</Text>
                                </View>
                                <View style={{ flex: 1, marginLeft: 12 }}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <Text style={FONTS.h3}>{product.seller.name}</Text>
                                        {product.seller.verified && <Ionicons name="checkmark-circle" size={16} color={COLORS.primary} style={{ marginLeft: 4 }} />}
                                    </View>
                                    <Text style={styles.bodyTextSmall}>{product.seller.location} • {product.seller.rating} ★ ({product.seller.sales} Sales)</Text>
                                </View>
                                <TouchableOpacity style={styles.viewStoreBtn}>
                                    <Text style={styles.viewStoreText}>View Store</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* 8. Delivery */}
                    {product.delivery && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Delivery & Returns</Text>
                            <View style={styles.deliveryRow}>
                                <Ionicons name="time-outline" size={20} color={COLORS.textPrimary} />
                                <Text style={styles.deliveryText}>Est. Delivery: {product.delivery.time}</Text>
                            </View>
                            <View style={styles.deliveryRow}>
                                <Ionicons name="wallet-outline" size={20} color={COLORS.textPrimary} />
                                <Text style={styles.deliveryText}>Shipping Cost: {product.delivery.cost}</Text>
                            </View>
                            <View style={styles.deliveryRow}>
                                <Ionicons name="refresh-outline" size={20} color={COLORS.textPrimary} />
                                <Text style={styles.deliveryText}>{product.delivery.returns}</Text>
                            </View>
                        </View>
                    )}

                    {/* 9. Reviews Snapshot */}
                    {product.reviews && product.reviews.length > 0 && (
                        <View style={styles.section}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <Text style={styles.sectionTitle}>Reviews ({product.reviewsCount})</Text>
                                <TouchableOpacity><Text style={styles.seeAllText}>View All</Text></TouchableOpacity>
                            </View>
                            {product.reviews.map(review => (
                                <View key={review.id} style={styles.reviewCard}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={styles.reviewUser}>{review.user}</Text>
                                        <Text style={styles.reviewDate}>{review.date}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', marginVertical: 4 }}>
                                        {[...Array(5)].map((_, i) => (
                                            <Ionicons key={i} name="star" size={12} color={i < review.rating ? COLORS.primary : COLORS.border} />
                                        ))}
                                    </View>
                                    <Text style={styles.reviewText}>{review.text}</Text>
                                </View>
                            ))}
                        </View>
                    )}

                    {/* 10. Related Products */}
                    {relatedProducts.length > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>You May Also Like</Text>
                            <FlatList
                                horizontal
                                data={relatedProducts}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={item => item.id.toString()}
                                renderItem={({ item }) => (
                                    <TouchableOpacity style={styles.relatedCard}>
                                        <Image source={{ uri: item.image }} style={styles.relatedImage} />
                                        <Text numberOfLines={2} style={styles.relatedName}>{item.name}</Text>
                                        <Text style={styles.relatedPrice}>{item.price}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Sticky Action Footer */}
            <View style={styles.bottomBar}>
                <View style={styles.qtyContainer}>
                    <TouchableOpacity onPress={decrement} style={styles.qtyBtn}><Ionicons name="remove" size={20} color={COLORS.textPrimary} /></TouchableOpacity>
                    <Text style={styles.qtyText}>{quantity}</Text>
                    <TouchableOpacity onPress={increment} style={styles.qtyBtn}><Ionicons name="add" size={20} color={COLORS.textPrimary} /></TouchableOpacity>
                </View>
                <View style={{ width: 16 }} />
                <Button
                    title="Add to Cart"
                    onPress={() => {
                        addItem(product, quantity, vehicle);
                        // Show success feedback and navigate to cart
                        navigation.navigate('OwnerApp', { screen: 'Cart' });
                    }}
                    type="primary"
                    style={{ flex: 1 }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    headerNav: {
        position: 'absolute', top: Platform.OS === 'ios' ? 60 : 20, left: 20, right: 20, zIndex: 10,
        flexDirection: 'row', justifyContent: 'space-between',
    },
    navBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.9)',
        justifyContent: 'center', alignItems: 'center', shadowColor: "#000", elevation: 4,
    },
    galleryImage: { width: width, height: 350, resizeMode: 'cover', backgroundColor: '#F3F4F6' },
    pagination: { flexDirection: 'row', position: 'absolute', bottom: 40, alignSelf: 'center' },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(0,0,0,0.3)', marginHorizontal: 4 },
    activeDot: { backgroundColor: COLORS.primary },

    content: { padding: SIZES.padding, borderTopLeftRadius: 30, marginTop: -30, backgroundColor: COLORS.white, paddingTop: 30 },
    title: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 8 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    price: { ...FONTS.h1, color: COLORS.primary },
    ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    ratingText: { ...FONTS.body3, color: '#92400E', marginLeft: 4, fontWeight: '600' },

    badgeRow: { flexDirection: 'row', marginBottom: 20 },
    infoBadge: { backgroundColor: '#F3F4F6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, flexDirection: 'row', alignItems: 'center' },
    infoBadgeText: { ...FONTS.body4, color: COLORS.textSecondary, fontWeight: 'bold' },

    fitMatchContainer: {
        backgroundColor: COLORS.surface, padding: 16, borderRadius: 12, marginBottom: 24,
        borderWidth: 1, borderColor: COLORS.border,
    },
    sectionLabel: { ...FONTS.h3, fontSize: 16, color: COLORS.textPrimary },
    fitMatchNote: { ...FONTS.body2, color: COLORS.textSecondary, marginTop: 4 },
    subLabel: { ...FONTS.h4, fontSize: 14, marginTop: 8, marginBottom: 2 },

    section: { marginBottom: 24, paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: COLORS.border },
    sectionTitle: { ...FONTS.h3, fontSize: 18, marginBottom: 16 },
    specsTable: { backgroundColor: '#F9FAFB', borderRadius: 8, padding: 12 },
    specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    specLabel: { ...FONTS.body3, color: COLORS.textSecondary },
    specValue: { ...FONTS.body3, color: COLORS.textPrimary, fontWeight: '600' },

    bodyText: { ...FONTS.body1, color: COLORS.textSecondary, lineHeight: 24 },
    bodyTextSmall: { ...FONTS.body2, color: COLORS.textSecondary },

    sellerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 12, borderRadius: 12 },
    sellerAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center' },
    viewStoreBtn: { borderWidth: 1, borderColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    viewStoreText: { ...FONTS.body3, color: COLORS.primary, fontWeight: 'bold', fontSize: 12 },

    deliveryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    deliveryText: { ...FONTS.body2, color: COLORS.textPrimary, marginLeft: 12 },

    reviewCard: { backgroundColor: '#F9FAFB', padding: 12, borderRadius: 8, marginBottom: 10 },
    reviewUser: { ...FONTS.h4, fontSize: 14 },
    reviewDate: { ...FONTS.body4, color: COLORS.textSecondary },
    reviewText: { ...FONTS.body2, color: COLORS.textSecondary, marginTop: 4 },
    seeAllText: { color: COLORS.primary, fontWeight: 'bold' },

    relatedCard: { width: 140, marginRight: 16 },
    relatedImage: { width: 140, height: 100, borderRadius: 8, resizeMode: 'cover', marginBottom: 8 },
    relatedName: { ...FONTS.body2, fontWeight: 'bold', marginBottom: 4 },
    relatedPrice: { ...FONTS.h4, color: COLORS.primary },

    bottomBar: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: COLORS.white, padding: 20, paddingTop: 16,
        borderTopWidth: 1, borderTopColor: COLORS.border,
        flexDirection: 'row', alignItems: 'center',
        paddingBottom: Platform.OS === 'ios' ? 40 : 20
    },
    qtyContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 8 },
    qtyBtn: { padding: 12 },
    qtyText: { ...FONTS.h3, marginHorizontal: 8, minWidth: 20, textAlign: 'center' },
});

export default ProductDetailScreen;
