import React, { useState, useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, Image, TouchableOpacity, TextInput,
    FlatList, KeyboardAvoidingView, Platform, Keyboard
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONTS, SIZES, SHADOWS } from '../theme';

// Mock chat messages
const MOCK_MESSAGES = [
    {
        id: 1,
        text: "Hi! I'm interested in the Brembo Brake Pads you have listed.",
        sender: 'user',
        timestamp: '10:30 AM',
        date: 'Today'
    },
    {
        id: 2,
        text: "Hello! Great choice. Those are in stock and ready for pickup or delivery.",
        sender: 'dealer',
        timestamp: '10:32 AM'
    },
    {
        id: 3,
        text: "What's the delivery timeframe for my area?",
        sender: 'user',
        timestamp: '10:33 AM'
    },
    {
        id: 4,
        text: "We can deliver within 24-48 hours. What's your location?",
        sender: 'dealer',
        timestamp: '10:35 AM'
    },
    {
        id: 5,
        text: "I'm in Nairobi CBD",
        sender: 'user',
        timestamp: '10:36 AM'
    },
    {
        id: 6,
        text: "Perfect! We deliver to CBD tomorrow. Delivery fee is KSH 500.",
        sender: 'dealer',
        timestamp: '10:37 AM'
    },
    {
        id: 7,
        type: 'order',
        orderData: {
            productName: 'Brembo Brake Pads',
            price: 'KSH 4,500',
            image: 'https://via.placeholder.com/100'
        },
        sender: 'system',
        timestamp: '10:38 AM'
    },
    {
        id: 8,
        text: "Great! I'll proceed with the order. When can I expect delivery?",
        sender: 'user',
        timestamp: '10:40 AM'
    },
    {
        id: 9,
        text: "Order confirmed! Delivery scheduled for tomorrow between 10 AM - 2 PM. You'll receive a tracking notification.",
        sender: 'dealer',
        timestamp: '10:42 AM'
    }
];

const ChatDetailScreen = ({ route, navigation }) => {
    const { conversation } = route.params || {};
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputText, setInputText] = useState('');
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    const flatListRef = useRef(null);

    useEffect(() => {
        const keyboardDidShow = Keyboard.addListener('keyboardDidShow', () => {
            setKeyboardVisible(true);
        });
        const keyboardDidHide = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardVisible(false);
        });

        return () => {
            keyboardDidShow.remove();
            keyboardDidHide.remove();
        };
    }, []);

    const sendMessage = () => {
        if (inputText.trim()) {
            const newMessage = {
                id: messages.length + 1,
                text: inputText.trim(),
                sender: 'user',
                timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
            };
            setMessages([...messages, newMessage]);
            setInputText('');
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    };

    const renderMessage = ({ item, index }) => {
        // Order card message
        if (item.type === 'order') {
            return (
                <View style={styles.orderMessageContainer}>
                    <View style={styles.orderCard}>
                        <Image source={{ uri: item.orderData.image }} style={styles.orderImage} />
                        <View style={styles.orderInfo}>
                            <Text style={styles.orderProductName}>{item.orderData.productName}</Text>
                            <Text style={styles.orderPrice}>{item.orderData.price}</Text>
                            <View style={styles.orderStatusBadge}>
                                <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
                                <Text style={styles.orderStatusText}>Order Placed</Text>
                            </View>
                        </View>
                    </View>
                    <Text style={styles.orderTimestamp}>{item.timestamp}</Text>
                </View>
            );
        }

        // Regular text messages
        const isUser = item.sender === 'user';
        const showAvatar = !isUser && (index === messages.length - 1 || messages[index + 1]?.sender !== 'dealer');

        return (
            <View style={[styles.messageContainer, isUser ? styles.userMessageContainer : styles.dealerMessageContainer]}>
                {!isUser && (
                    <View style={styles.avatarContainer}>
                        {showAvatar ? (
                            <Image
                                source={{ uri: conversation?.avatar || 'https://ui-avatars.com/api/?name=Dealer&background=111827&color=fff' }}
                                style={styles.messageAvatar}
                            />
                        ) : (
                            <View style={{ width: 32 }} />
                        )}
                    </View>
                )}
                <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.dealerBubble]}>
                    <Text style={[styles.messageText, isUser ? styles.userMessageText : styles.dealerMessageText]}>
                        {item.text}
                    </Text>
                    <Text style={[styles.messageTimestamp, isUser ? styles.userTimestamp : styles.dealerTimestamp]}>
                        {item.timestamp}
                    </Text>
                </View>
            </View>
        );
    };

    const renderQuickActions = () => (
        <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={styles.quickActionBtn}>
                <Ionicons name="location-outline" size={20} color={COLORS.primary} />
                <Text style={styles.quickActionText}>Share Location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionBtn}>
                <Ionicons name="time-outline" size={20} color={COLORS.primary} />
                <Text style={styles.quickActionText}>Track Order</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionBtn}>
                <Ionicons name="card-outline" size={20} color={COLORS.primary} />
                <Text style={styles.quickActionText}>Payment</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Image
                        source={{ uri: conversation?.avatar || 'https://ui-avatars.com/api/?name=Dealer&background=111827&color=fff' }}
                        style={styles.headerAvatar}
                    />
                    <View style={styles.headerInfo}>
                        <Text style={styles.headerName}>{conversation?.name || 'Dealer'}</Text>
                        <View style={styles.onlineStatus}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.onlineText}>Online</Text>
                        </View>
                    </View>
                </View>
                <TouchableOpacity style={styles.headerBtn}>
                    <Ionicons name="call-outline" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerBtn}>
                    <Ionicons name="ellipsis-vertical" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            {/* Quick Actions */}
            {renderQuickActions()}

            {/* Messages List */}
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.messagesList}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
            />

            {/* Input Bar */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <View style={styles.inputContainer}>
                    <TouchableOpacity style={styles.attachBtn}>
                        <Ionicons name="add-circle-outline" size={28} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type a message..."
                            placeholderTextColor={COLORS.textSecondary}
                            value={inputText}
                            onChangeText={setInputText}
                            multiline
                            maxLength={500}
                        />
                        <TouchableOpacity style={styles.emojiBtn}>
                            <Ionicons name="happy-outline" size={22} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        style={[styles.sendBtn, inputText.trim() && styles.sendBtnActive]}
                        onPress={sendMessage}
                        disabled={!inputText.trim()}
                    >
                        <Ionicons name="send" size={20} color={COLORS.white} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: SIZES.padding,
        paddingVertical: 12, backgroundColor: COLORS.white, borderBottomWidth: 1,
        borderBottomColor: COLORS.border
    },
    backBtn: { marginRight: 12 },
    headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    headerAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
    headerInfo: { flex: 1 },
    headerName: { ...FONTS.h4, color: COLORS.textPrimary },
    onlineStatus: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success, marginRight: 6 },
    onlineText: { ...FONTS.body4, color: COLORS.textSecondary },
    headerBtn: { marginLeft: 16 },

    quickActionsContainer: {
        flexDirection: 'row', paddingHorizontal: SIZES.padding,
        paddingVertical: 12, backgroundColor: COLORS.white,
        borderBottomWidth: 1, borderBottomColor: COLORS.border
    },
    quickActionBtn: {
        flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 8, borderRadius: 8, backgroundColor: '#FEF3C7', marginHorizontal: 4
    },
    quickActionText: { ...FONTS.body4, color: '#92400E', marginLeft: 4, fontWeight: '600' },

    messagesList: { paddingHorizontal: SIZES.padding, paddingVertical: 16 },
    messageContainer: { flexDirection: 'row', marginBottom: 12, maxWidth: '80%' },
    userMessageContainer: { alignSelf: 'flex-end' },
    dealerMessageContainer: { alignSelf: 'flex-start' },
    avatarContainer: { marginRight: 8 },
    messageAvatar: { width: 32, height: 32, borderRadius: 16 },
    messageBubble: { borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10, maxWidth: '100%' },
    userBubble: { backgroundColor: COLORS.secondary },
    dealerBubble: { backgroundColor: COLORS.white, ...SHADOWS.light },
    messageText: { ...FONTS.body2, marginBottom: 4 },
    userMessageText: { color: COLORS.white },
    dealerMessageText: { color: COLORS.textPrimary },
    messageTimestamp: { ...FONTS.body4, fontSize: 10 },
    userTimestamp: { color: 'rgba(255,255,255,0.7)', alignSelf: 'flex-end' },
    dealerTimestamp: { color: COLORS.textSecondary, alignSelf: 'flex-end' },

    orderMessageContainer: { alignSelf: 'center', marginVertical: 12, alignItems: 'center' },
    orderCard: {
        flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 12,
        padding: 12, width: '90%', ...SHADOWS.light, borderWidth: 1, borderColor: COLORS.primary
    },
    orderImage: { width: 60, height: 60, borderRadius: 8, backgroundColor: COLORS.surface },
    orderInfo: { flex: 1, marginLeft: 12 },
    orderProductName: { ...FONTS.h4, color: COLORS.textPrimary, marginBottom: 4 },
    orderPrice: { ...FONTS.h3, color: COLORS.primary, fontSize: 16, marginBottom: 6 },
    orderStatusBadge: {
        flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start',
        backgroundColor: '#ECFDF5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8
    },
    orderStatusText: { ...FONTS.body4, color: COLORS.success, marginLeft: 4, fontWeight: '600' },
    orderTimestamp: { ...FONTS.body4, color: COLORS.textSecondary, marginTop: 4 },

    inputContainer: {
        flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: SIZES.padding,
        paddingVertical: 12, backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: COLORS.border
    },
    attachBtn: { marginRight: 8, marginBottom: 8 },
    inputWrapper: {
        flex: 1, flexDirection: 'row', alignItems: 'flex-end',
        backgroundColor: COLORS.background, borderRadius: 24, paddingHorizontal: 16,
        paddingVertical: 8, marginRight: 8
    },
    textInput: {
        flex: 1, ...FONTS.body2, color: COLORS.textPrimary,
        maxHeight: 100, paddingVertical: 6
    },
    emojiBtn: { marginLeft: 8, marginBottom: 4 },
    sendBtn: {
        width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.textSecondary,
        justifyContent: 'center', alignItems: 'center'
    },
    sendBtnActive: { backgroundColor: COLORS.primary }
});

export default ChatDetailScreen;
