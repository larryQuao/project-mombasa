import React, { useState } from 'react';
import {
    View, Text, FlatList, StyleSheet, Image, TouchableOpacity, TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock Messages Data
const MESSAGES = [
    {
        id: 1,
        name: 'Nairobi Auto Parts',
        avatar: 'https://ui-avatars.com/api/?name=Nairobi+Auto&background=FBBF24&color=fff',
        lastMessage: 'Your brake pads are ready for pickup!',
        time: '2m ago',
        unread: 2,
        online: true
    },
    {
        id: 2,
        name: 'John\'s Garage',
        avatar: 'https://ui-avatars.com/api/?name=Johns+Garage&background=111827&color=fff',
        lastMessage: 'Thanks for your order. Delivery scheduled for tomorrow',
        time: '1h ago',
        unread: 0,
        online: false
    },
    {
        id: 3,
        name: 'Premium Motors',
        avatar: 'https://ui-avatars.com/api/?name=Premium+Motors&background=059669&color=fff',
        lastMessage: 'Do you need installation service?',
        time: '3h ago',
        unread: 1,
        online: true
    },
    {
        id: 4,
        name: 'MotoHub Support',
        avatar: 'https://ui-avatars.com/api/?name=MotoHub+Support&background=DC2626&color=fff',
        lastMessage: 'How can we help you today?',
        time: '1d ago',
        unread: 0,
        online: true
    },
];

const MessagesScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState('All'); // All, Dealers, Unread

    const filteredMessages = MESSAGES.filter(msg =>
        msg.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderMessage = ({ item }) => (
        <TouchableOpacity
            style={styles.messageCard}
            onPress={() => navigation.navigate('ChatDetail', { conversation: item })}
            activeOpacity={0.8}
        >
            <View style={styles.avatarContainer}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                {item.online && <View style={styles.onlineIndicator} />}
            </View>

            <View style={styles.messageContent}>
                <View style={styles.messageHeader}>
                    <Text style={styles.messageName}>{item.name}</Text>
                    <Text style={styles.messageTime}>{item.time}</Text>
                </View>
                <Text style={styles.messageText} numberOfLines={1}>
                    {item.lastMessage}
                </Text>
            </View>

            {item.unread > 0 && (
                <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <TouchableOpacity style={styles.iconBtn}>
                    <Ionicons name="create-outline" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
                <TextInput
                    placeholder="Search messages..."
                    style={styles.searchInput}
                    placeholderTextColor={COLORS.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {['All', 'Dealers', 'Unread'].map(tab => (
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

            {/* Messages List */}
            <FlatList
                data={filteredMessages}
                renderItem={renderMessage}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.messagesList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="chatbubbles-outline" size={64} color={COLORS.border} />
                        <Text style={styles.emptyText}>No messages yet</Text>
                        <Text style={styles.emptySubtext}>
                            Start a conversation with a dealer
                        </Text>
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
        paddingVertical: 12,
    },
    headerTitle: { ...FONTS.h2, color: COLORS.textPrimary },
    iconBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.white,
        justifyContent: 'center', alignItems: 'center', ...SHADOWS.light
    },
    searchContainer: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: COLORS.white, marginHorizontal: SIZES.padding,
        paddingHorizontal: 16, height: 48, borderRadius: 12, marginBottom: 16,
        ...SHADOWS.light
    },
    searchInput: { flex: 1, marginLeft: 10, ...FONTS.body2, color: COLORS.textPrimary },
    tabsContainer: {
        flexDirection: 'row', marginHorizontal: SIZES.padding, marginBottom: 16,
    },
    tab: {
        paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20,
        backgroundColor: COLORS.white, marginRight: 12, borderWidth: 1, borderColor: COLORS.border,
    },
    tabActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
    tabText: { ...FONTS.body3, color: COLORS.textSecondary },
    tabTextActive: { ...FONTS.body3, color: COLORS.white, fontWeight: '600' },
    messagesList: { paddingHorizontal: SIZES.padding, paddingBottom: 20 },
    messageCard: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: COLORS.white, padding: 16, borderRadius: 16,
        marginBottom: 12, ...SHADOWS.light
    },
    avatarContainer: { position: 'relative', marginRight: 12 },
    avatar: { width: 56, height: 56, borderRadius: 28 },
    onlineIndicator: {
        position: 'absolute', bottom: 2, right: 2,
        width: 14, height: 14, borderRadius: 7,
        backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.white
    },
    messageContent: { flex: 1 },
    messageHeader: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 4
    },
    messageName: { ...FONTS.h4, color: COLORS.textPrimary },
    messageTime: { ...FONTS.body4, color: COLORS.textSecondary },
    messageText: { ...FONTS.body3, color: COLORS.textSecondary },
    unreadBadge: {
        backgroundColor: COLORS.primary, width: 24, height: 24, borderRadius: 12,
        justifyContent: 'center', alignItems: 'center', marginLeft: 8
    },
    unreadText: { ...FONTS.body4, color: COLORS.white, fontWeight: 'bold' },
    emptyState: {
        flex: 1, justifyContent: 'center', alignItems: 'center',
        paddingVertical: 60
    },
    emptyText: { ...FONTS.h3, color: COLORS.textPrimary, marginTop: 16 },
    emptySubtext: { ...FONTS.body3, color: COLORS.textSecondary, marginTop: 8 },
});

export default MessagesScreen;
