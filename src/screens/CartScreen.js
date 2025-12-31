import React, { useState } from 'react';
import {
    View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES } from '../theme';
import Button from '../components/Button';
import { useCartStore } from '../store/useCartStore';
import { useUserStore } from '../store/useUserStore';

const CartScreen = ({ navigation }) => {
    const [showPromoInput, setShowPromoInput] = useState(false);
    const [promoInput, setPromoInput] = useState('');
    const [promoError, setPromoError] = useState('');

    const { items, removeItem, updateQuantity, applyPromoCode, promoCode, getCartTotals } = useCartStore();
    const { selectedVehicle } = useUserStore();
    const totals = getCartTotals();

    const handleApplyPromo = () => {
        const success = applyPromoCode(promoInput);
        if (success) {
            setPromoError('');
            setShowPromoInput(false);
        } else {
            setPromoError('Invalid promo code');
        }
    };

    // Empty Cart State
    if (items.length === 0) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Shopping Cart</Text>
                </View>
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconContainer}>
                        <Ionicons name="cart-outline" size={80} color={COLORS.border} />
                    </View>
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>Add items to continue your purchase</Text>
                    <Button
                        title="Start Shopping"
                        onPress={() => navigation.navigate('Explore')}
                        style={{ marginTop: 24, maxWidth: 200 }}
                    />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Shopping Cart</Text>
                <Text style={styles.itemCount}>{totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Vehicle Confirmation */}
                {selectedVehicle && (
                    <View style={styles.vehicleSection}>
                        <View style={styles.vehicleInfo}>
                            <Ionicons name="car-sport" size={20} color={COLORS.primary} />
                            <Text style={styles.vehicleText}>For your {selectedVehicle.name}</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.changeVehicleText}>Change</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Cart Items */}
                <View style={styles.itemsSection}>
                    {items.map(item => {
                        const isCompatible = true; // Mock - should use checkFit logic
                        return (
                            <View key={item.product.id} style={styles.cartItem}>
                                <Image source={{ uri: item.product.image }} style={styles.itemImage} />

                                <View style={styles.itemDetails}>
                                    <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>

                                    {/* Compatibility Badge */}
                                    <View style={[
                                        styles.compatibilityBadge,
                                        { backgroundColor: isCompatible ? '#ECFDF5' : '#FEF2F2' }
                                    ]}>
                                        <Ionicons
                                            name={isCompatible ? "checkmark-circle" : "alert-circle"}
                                            size={14}
                                            color={isCompatible ? COLORS.success : COLORS.error}
                                        />
                                        <Text style={[
                                            styles.compatibilityText,
                                            { color: isCompatible ? COLORS.success : COLORS.error }
                                        ]}>
                                            {isCompatible ? 'Fits your vehicle' : 'May not fit'}
                                        </Text>
                                    </View>

                                    <Text style={styles.itemPrice}>{item.product.price}</Text>

                                    {/* Quantity Selector */}
                                    <View style={styles.quantityContainer}>
                                        <TouchableOpacity
                                            style={styles.quantityBtn}
                                            onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                                        >
                                            <Ionicons name="remove" size={18} color={COLORS.textPrimary} />
                                        </TouchableOpacity>
                                        <Text style={styles.quantityText}>{item.quantity}</Text>
                                        <TouchableOpacity
                                            style={styles.quantityBtn}
                                            onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                                        >
                                            <Ionicons name="add" size={18} color={COLORS.textPrimary} />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {/* Remove Button */}
                                <TouchableOpacity
                                    style={styles.removeBtn}
                                    onPress={() => removeItem(item.product.id)}
                                >
                                    <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                                </TouchableOpacity>
                            </View>
                        );
                    })}
                </View>

                {/* Promo Code */}
                <View style={styles.promoSection}>
                    {!showPromoInput && !promoCode ? (
                        <TouchableOpacity onPress={() => setShowPromoInput(true)}>
                            <Text style={styles.promoLinkText}>Have a promo code?</Text>
                        </TouchableOpacity>
                    ) : promoCode ? (
                        <View style={styles.promoApplied}>
                            <Ionicons name="pricetag" size={16} color={COLORS.success} />
                            <Text style={styles.promoAppliedText}>Promo "{promoCode}" applied!</Text>
                        </View>
                    ) : (
                        <View>
                            <View style={styles.promoInputContainer}>
                                <TextInput
                                    style={styles.promoInput}
                                    placeholder="Enter promo code"
                                    placeholderTextColor={COLORS.textSecondary}
                                    value={promoInput}
                                    onChangeText={setPromoInput}
                                    autoCapitalize="characters"
                                />
                                <TouchableOpacity onPress={handleApplyPromo} style={styles.applyBtn}>
                                    <Text style={styles.applyBtnText}>Apply</Text>
                                </TouchableOpacity>
                            </View>
                            {promoError ? <Text style={styles.promoError}>{promoError}</Text> : null}
                        </View>
                    )}
                </View>

                {/* Pricing Breakdown */}
                <View style={styles.pricingSection}>
                    <Text style={styles.pricingSectionTitle}>Order Summary</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Subtotal</Text>
                        <Text style={styles.priceValue}>${totals.subtotal}</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Delivery Fee</Text>
                        <Text style={styles.priceValue}>
                            {totals.deliveryFee === '0.00' ? 'FREE' : `$${totals.deliveryFee}`}
                        </Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Tax</Text>
                        <Text style={styles.priceValue}>${totals.tax}</Text>
                    </View>

                    {promoCode && (
                        <View style={styles.priceRow}>
                            <Text style={[styles.priceLabel, { color: COLORS.success }]}>Discount</Text>
                            <Text style={[styles.priceValue, { color: COLORS.success }]}>-${totals.discountAmount}</Text>
                        </View>
                    )}

                    <View style={styles.divider} />

                    <View style={styles.priceRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>${totals.total}</Text>
                    </View>

                    <Text style={styles.deliveryEstimate}>📦 Estimated Delivery: 2-4 days</Text>
                </View>
            </ScrollView>

            {/* Checkout Button */}
            <View style={styles.checkoutContainer}>
                <Button
                    title="Proceed to Checkout"
                    onPress={() => console.log('Proceeding to checkout')}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SIZES.padding,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerTitle: { ...FONTS.h2, color: COLORS.textPrimary },
    itemCount: { ...FONTS.body2, color: COLORS.textSecondary },

    // Empty State
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SIZES.padding },
    emptyIconContainer: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyTitle: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: 8 },
    emptySubtitle: { ...FONTS.body1, color: COLORS.textSecondary, textAlign: 'center' },

    // Vehicle Section
    vehicleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SIZES.padding,
        backgroundColor: '#EFF6FF',
        marginTop: 8,
    },
    vehicleInfo: { flexDirection: 'row', alignItems: 'center' },
    vehicleText: { ...FONTS.body2, color: COLORS.primary, marginLeft: 8, fontWeight: '600' },
    changeVehicleText: { ...FONTS.body3, color: COLORS.primary, fontWeight: 'bold' },

    // Cart Items
    itemsSection: { padding: SIZES.padding },
    cartItem: {
        flexDirection: 'row',
        marginBottom: 16,
        padding: 12,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    itemImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#F3F4F6' },
    itemDetails: { flex: 1, marginLeft: 12 },
    itemName: { ...FONTS.body2, color: COLORS.textPrimary, fontWeight: '600', marginBottom: 4 },
    compatibilityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 4,
    },
    compatibilityText: { ...FONTS.body4, fontWeight: '600', marginLeft: 4 },
    itemPrice: { ...FONTS.h4, color: COLORS.primary, marginBottom: 8 },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    quantityBtn: { padding: 8 },
    quantityText: { ...FONTS.body2, fontWeight: 'bold', marginHorizontal: 12 },
    removeBtn: { padding: 8 },

    // Promo
    promoSection: { padding: SIZES.padding, paddingTop: 0 },
    promoLinkText: { ...FONTS.body2, color: COLORS.primary, fontWeight: 'bold' },
    promoInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        overflow: 'hidden',
    },
    promoInput: { flex: 1, padding: 12, ...FONTS.body2 },
    applyBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 12 },
    applyBtnText: { ...FONTS.body2, color: COLORS.white, fontWeight: 'bold' },
    promoError: { ...FONTS.body4, color: COLORS.error, marginTop: 4 },
    promoApplied: { flexDirection: 'row', alignItems: 'center' },
    promoAppliedText: { ...FONTS.body2, color: COLORS.success, marginLeft: 8, fontWeight: '600' },

    // Pricing
    pricingSection: { padding: SIZES.padding, backgroundColor: COLORS.surface, marginTop: 8 },
    pricingSectionTitle: { ...FONTS.h3, color: COLORS.textPrimary, marginBottom: 12 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    priceLabel: { ...FONTS.body2, color: COLORS.textSecondary },
    priceValue: { ...FONTS.body2, color: COLORS.textPrimary, fontWeight: '600' },
    divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 12 },
    totalLabel: { ...FONTS.h3, color: COLORS.textPrimary },
    totalValue: { ...FONTS.h2, color: COLORS.primary },
    deliveryEstimate: { ...FONTS.body3, color: COLORS.textSecondary, marginTop: 12, textAlign: 'center' },

    // Checkout
    checkoutContainer: {
        padding: SIZES.padding,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
});

export default CartScreen;
