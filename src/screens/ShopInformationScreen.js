import React, { useState } from 'react';
import {
    View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';
import Button from '../components/Button';
import Toast from '../components/Toast';

const ShopInformationScreen = ({ navigation }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');
    const [shopData, setShopData] = useState({
        name: 'Nairobi Auto Parts',
        owner: 'James Kamau',
        phone: '+254 712 345 678',
        email: 'james@nairobiautop arts.com',
        address: 'Plot 45, Industrial Area Road',
        city: 'Nairobi',
        description: 'Quality auto parts for all Japanese and European cars. Serving Nairobi since 2010.',
        openTime: '08:00 AM',
        closeTime: '06:00 PM',
        paymentMethods: ['M-Pesa', 'Cash', 'Bank Transfer'],
        categories: ['Engine Parts', 'Brakes', 'Suspension', 'Electrical'],
    });

    const handleSave = () => {
        setIsEditing(false);
        // In production, save to backend
        console.log('Saving shop data:', shopData);

        // Show success toast
        setToastMessage('Shop information saved successfully!');
        setToastType('success');
        setToastVisible(true);
    };

    const showToast = (message, type = 'success') => {
        setToastMessage(message);
        setToastType(type);
        setToastVisible(true);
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
                <Text style={styles.headerTitle}>Shop Information</Text>
                <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
                    <Ionicons
                        name={isEditing ? "close" : "create-outline"}
                        size={24}
                        color={COLORS.primary}
                    />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Basic Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Basic Information</Text>
                    <View style={styles.card}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Shop Name</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.name}
                                onChangeText={(text) => setShopData({ ...shopData, name: text })}
                                editable={isEditing}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Owner Name</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.owner}
                                onChangeText={(text) => setShopData({ ...shopData, owner: text })}
                                editable={isEditing}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Phone Number</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.phone}
                                onChangeText={(text) => setShopData({ ...shopData, phone: text })}
                                editable={isEditing}
                                keyboardType="phone-pad"
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.email}
                                onChangeText={(text) => setShopData({ ...shopData, email: text })}
                                editable={isEditing}
                                keyboardType="email-address"
                            />
                        </View>
                    </View>
                </View>

                {/* Location */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Location</Text>
                    <View style={styles.card}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Address</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.address}
                                onChangeText={(text) => setShopData({ ...shopData, address: text })}
                                editable={isEditing}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>City</Text>
                            <TextInput
                                style={[styles.input, !isEditing && styles.inputDisabled]}
                                value={shopData.city}
                                onChangeText={(text) => setShopData({ ...shopData, city: text })}
                                editable={isEditing}
                            />
                        </View>
                    </View>
                </View>

                {/* Description */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About Your Shop</Text>
                    <View style={styles.card}>
                        <TextInput
                            style={[styles.textArea, !isEditing && styles.inputDisabled]}
                            value={shopData.description}
                            onChangeText={(text) => setShopData({ ...shopData, description: text })}
                            editable={isEditing}
                            multiline
                            numberOfLines={4}
                            placeholder="Describe your shop, specialties, and services..."
                        />
                    </View>
                </View>

                {/* Business Hours */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Business Hours</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <View style={styles.timeInput}>
                                <Text style={styles.label}>Opening Time</Text>
                                <TextInput
                                    style={[styles.input, !isEditing && styles.inputDisabled]}
                                    value={shopData.openTime}
                                    onChangeText={(text) => setShopData({ ...shopData, openTime: text })}
                                    editable={isEditing}
                                />
                            </View>
                            <View style={styles.timeInput}>
                                <Text style={styles.label}>Closing Time</Text>
                                <TextInput
                                    style={[styles.input, !isEditing && styles.inputDisabled]}
                                    value={shopData.closeTime}
                                    onChangeText={(text) => setShopData({ ...shopData, closeTime: text })}
                                    editable={isEditing}
                                />
                            </View>
                        </View>
                    </View>
                </View>

                {/* Categories */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Product Categories</Text>
                    <View style={styles.card}>
                        <View style={styles.chipContainer}>
                            {shopData.categories.map((cat, index) => (
                                <View key={index} style={styles.chip}>
                                    <Text style={styles.chipText}>{cat}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Payment Methods */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Accepted Payment Methods</Text>
                    <View style={styles.card}>
                        {shopData.paymentMethods.map((method, index) => (
                            <View key={index} style={styles.paymentRow}>
                                <Ionicons name="card-outline" size={20} color={COLORS.primary} />
                                <Text style={styles.paymentText}>{method}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Save Button */}
                {isEditing && (
                    <View style={styles.buttonContainer}>
                        <Button title="Save Changes" onPress={handleSave} />
                    </View>
                )}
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
    section: { marginTop: 24 },
    sectionTitle: { ...FONTS.h4, color: COLORS.textPrimary, marginHorizontal: SIZES.padding, marginBottom: 12 },
    card: {
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        padding: 16,
        borderRadius: 16,
        ...SHADOWS.light,
    },
    inputGroup: { marginBottom: 16 },
    label: { ...FONTS.body3, color: COLORS.textSecondary, marginBottom: 8 },
    input: {
        ...FONTS.body2,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        padding: 12,
    },
    inputDisabled: { backgroundColor: COLORS.surface, borderColor: COLORS.surface },
    textArea: {
        ...FONTS.body2,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        padding: 12,
        minHeight: 100,
        textAlignVertical: 'top',
    },
    row: { flexDirection: 'row', gap: 12 },
    timeInput: { flex: 1 },
    chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
        backgroundColor: COLORS.primary + '20',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    chipText: { ...FONTS.body3, color: COLORS.primary, fontWeight: '600' },
    paymentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    paymentText: { ...FONTS.body2, color: COLORS.textPrimary, marginLeft: 12 },
    buttonContainer: { marginHorizontal: SIZES.padding, marginTop: 24 },
});

export default ShopInformationScreen;
