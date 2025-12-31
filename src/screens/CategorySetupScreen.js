import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES } from '../theme';

const CATEGORIES = [
    { id: '1', name: 'Brakes', icon: 'disc-outline' },
    { id: '2', name: 'Engine', icon: 'settings-outline' },
    { id: '3', name: 'Suspension', icon: 'git-network-outline' },
    { id: '4', name: 'Body', icon: 'car-outline' },
    { id: '5', name: 'Electrical', icon: 'flash-outline' },
    { id: '6', name: 'Wheels', icon: 'aperture-outline' },
];

const CategorySetupScreen = ({ navigation, route }) => {
    const { userRole } = route.params || { userRole: 'dealer' };
    const [selectedCategories, setSelectedCategories] = useState([]);

    const toggleCategory = (id) => {
        if (selectedCategories.includes(id)) {
            setSelectedCategories(selectedCategories.filter(catId => catId !== id));
        } else {
            setSelectedCategories([...selectedCategories, id]);
        }
    };

    const handleFinish = () => {
        navigation.navigate('Success', { userRole });
    };

    const renderItem = ({ item }) => {
        const isSelected = selectedCategories.includes(item.id);
        return (
            <TouchableOpacity
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => toggleCategory(item.id)}
            >
                <Ionicons
                    name={item.icon}
                    size={32}
                    color={isSelected ? COLORS.white : COLORS.primary}
                />
                <Text style={[styles.cardText, isSelected && styles.cardTextSelected]}>
                    {item.name}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>What do you sell?</Text>
                <Text style={styles.subtitle}>Select the categories of parts you deal in.</Text>
            </View>

            <FlatList
                data={CATEGORIES}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={2}
                contentContainerStyle={styles.list}
            />

            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={handleFinish}>
                    <Text style={styles.buttonText}>Finish Setup</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: { padding: SIZES.padding },
    title: { ...FONTS.h1, color: COLORS.primary, marginBottom: 8 },
    subtitle: { ...FONTS.body3, color: COLORS.textSecondary },
    list: { paddingHorizontal: SIZES.padding },
    card: {
        flex: 1,
        backgroundColor: COLORS.surface,
        margin: 8,
        height: 120,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    cardSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    cardText: {
        ...FONTS.h4,
        color: COLORS.textPrimary,
        marginTop: 12,
    },
    cardTextSelected: {
        color: COLORS.white,
    },
    footer: { padding: SIZES.padding },
    button: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: { ...FONTS.h3, color: COLORS.white },
});

export default CategorySetupScreen;
