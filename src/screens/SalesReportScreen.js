import React, { useState } from 'react';
import {
    View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

const { width } = Dimensions.get('window');

// Mock sales data
const SALES_DATA = {
    day: { revenue: 'KSH 12,500', orders: 8, avgOrder: 'KSH 1,563' },
    week: { revenue: 'KSH 89,400', orders: 52, avgOrder: 'KSH 1,719' },
    month: { revenue: 'KSH 245,000', orders: 156, avgOrder: 'KSH 1,571' },
    year: { revenue: 'KSH 2,840,000', orders: 1845, avgOrder: 'KSH 1,540' },
};

const TOP_PRODUCTS = [
    { id: 1, name: 'Brembo Brake Pads', sales: 45, revenue: 'KSH 202,500' },
    { id: 2, name: 'Toyota  Oil Filter', sales: 38, revenue: 'KSH 47,500' },
    { id: 3, name: 'Air Filter', sales: 22, revenue: 'KSH 39,600' },
];

const SALES_BY_CATEGORY = [
    { category: 'Brakes', percentage: 35, amount: 'KSH 85,750' },
    { category: 'Engine', percentage: 28, amount: 'KSH 68,600' },
    { category: 'Suspension', percentage: 18, amount: 'KSH 44,100' },
    { category: 'Lighting', percentage: 12, amount: 'KSH 29,400' },
    { category: 'Others', percentage: 7, amount: 'KSH 17,150' },
];

const SalesReportScreen = ({ navigation }) => {
    const [selectedPeriod, setSelectedPeriod] = useState('month');

    const periods = [
        { id: 'day', label: 'Day' },
        { id: 'week', label: 'Week' },
        { id: 'month', label: 'Month' },
        { id: 'year', label: 'Year' },
    ];

    const currentData = SALES_DATA[selectedPeriod];

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Sales Report</Text>
                <TouchableOpacity>
                    <Ionicons name="download-outline" size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Period Selector */}
                <View style={styles.periodSelector}>
                    {periods.map(period => (
                        <TouchableOpacity
                            key={period.id}
                            style={[
                                styles.periodBtn,
                                selectedPeriod === period.id && styles.periodBtnActive
                            ]}
                            onPress={() => setSelectedPeriod(period.id)}
                        >
                            <Text style={[
                                styles.periodText,
                                selectedPeriod === period.id && styles.periodTextActive
                            ]}>
                                {period.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Key Metrics */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Key Metrics</Text>
                    <View style={styles.metricsGrid}>
                        <View style={styles.metricCard}>
                            <Ionicons name="cash" size={32} color={COLORS.success} />
                            <Text style={styles.metricValue}>{currentData.revenue}</Text>
                            <Text style={styles.metricLabel}>Total Revenue</Text>
                        </View>
                        <View style={styles.metricCard}>
                            <Ionicons name="receipt" size={32} color={COLORS.primary} />
                            <Text style={styles.metricValue}>{currentData.orders}</Text>
                            <Text style={styles.metricLabel}>Orders</Text>
                        </View>
                        <View style={styles.metricCard}>
                            <Ionicons name="stats-chart" size={32} color={COLORS.secondary} />
                            <Text style={styles.metricValue}>{currentData.avgOrder}</Text>
                            <Text style={styles.metricLabel}>Avg Order Value</Text>
                        </View>
                    </View>
                </View>

                {/* Sales Chart Placeholder */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Sales Trend</Text>
                    <View style={styles.chartCard}>
                        <View style={styles.chartPlaceholder}>
                            <Ionicons name="trending-up" size={48} color={COLORS.border} />
                            <Text style={styles.chartPlaceholderText}>Chart visualization</Text>
                            <Text style={styles.chartPlaceholderSubtext}>Coming soon</Text>
                        </View>
                    </View>
                </View>

                {/* Top Products */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Top Selling Products</Text>
                    <View style={styles.card}>
                        {TOP_PRODUCTS.map((product, index) => (
                            <View key={product.id} style={styles.productRow}>
                                <View style={styles.productRank}>
                                    <Text style={styles.rankText}>#{index + 1}</Text>
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.productName}>{product.name}</Text>
                                    <Text style={styles.productSales}>{product.sales} units sold</Text>
                                </View>
                                <Text style={styles.productRevenue}>{product.revenue}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Sales by Category */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Sales by Category</Text>
                    <View style={styles.card}>
                        {SALES_BY_CATEGORY.map(item => (
                            <View key={item.category} style={styles.categoryRow}>
                                <View style={{ flex: 1 }}>
                                    <View style={styles.categoryHeader}>
                                        <Text style={styles.categoryName}>{item.category}</Text>
                                        <Text style={styles.categoryAmount}>{item.amount}</Text>
                                    </View>
                                    <View style={styles.progressBar}>
                                        <View
                                            style={[
                                                styles.progressFill,
                                                { width: `${item.percentage}%` }
                                            ]}
                                        />
                                    </View>
                                    <Text style={styles.percentage}>{item.percentage}% of total sales</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Export Button */}
                <TouchableOpacity style={styles.exportBtn}>
                    <Ionicons name="document-text" size={20} color={COLORS.white} />
                    <Text style={styles.exportBtnText}>Export Full Report</Text>
                </TouchableOpacity>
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
    periodSelector: {
        flexDirection: 'row',
        marginHorizontal: SIZES.padding,
        marginTop: 16,
        marginBottom: 24,
        gap: 8,
    },
    periodBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        ...SHADOWS.light,
    },
    periodBtnActive: { backgroundColor: COLORS.secondary },
    periodText: { ...FONTS.body3, color: COLORS.textSecondary },
    periodTextActive: { color: COLORS.white, fontWeight: '600' },
    section: { marginBottom: 24 },
    sectionTitle: { ...FONTS.h4, color: COLORS.textPrimary, marginHorizontal: SIZES.padding, marginBottom: 12 },
    metricsGrid: {
        flexDirection: 'row',
        marginHorizontal: SIZES.padding,
        gap: 12,
    },
    metricCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        ...SHADOWS.light,
    },
    metricValue: { ...FONTS.h3, color: COLORS.textPrimary, marginTop: 8, marginBottom: 4 },
    metricLabel: { ...FONTS.body4, color: COLORS.textSecondary, textAlign: 'center' },
    chartCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        borderRadius: 12,
        padding: 24,
        ...SHADOWS.light,
    },
    chartPlaceholder: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chartPlaceholderText: { ...FONTS.h4, color: COLORS.textSecondary, marginTop: 12 },
    chartPlaceholderSubtext: { ...FONTS.body4, color: COLORS.textSecondary, marginTop: 4 },
    card: {
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        borderRadius: 12,
        padding: 16,
        ...SHADOWS.light,
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    productRank: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    rankText: { ...FONTS.body3, color: COLORS.primary, fontWeight: 'bold' },
    productName: { ...FONTS.body2, color: COLORS.textPrimary, fontWeight: '600' },
    productSales: { ...FONTS.body4, color: COLORS.textSecondary, marginTop: 2 },
    productRevenue: { ...FONTS.h4, color: COLORS.primary },
    categoryRow: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    categoryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    categoryName: { ...FONTS.body2, color: COLORS.textPrimary, fontWeight: '600' },
    categoryAmount: { ...FONTS.body2, color: COLORS.primary, fontWeight: '600' },
    progressBar: {
        height: 8,
        backgroundColor: COLORS.surface,
        borderRadius: 4,
        marginBottom: 6,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 4,
    },
    percentage: { ...FONTS.body4, color: COLORS.textSecondary },
    exportBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.secondary,
        marginHorizontal: SIZES.padding,
        paddingVertical: 16,
        borderRadius: 12,
        ...SHADOWS.medium,
    },
    exportBtnText: { ...FONTS.btn, color: COLORS.white, marginLeft: 8 },
});

export default SalesReportScreen;
