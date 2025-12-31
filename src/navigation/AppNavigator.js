import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS } from '../theme';

// Screens
import OnboardingScreen from '../screens/OnboardingScreen';
import CreateAccountScreen from '../screens/CreateAccountScreen';
import AuthScreen from '../screens/AuthScreen';
import OTPVerificationScreen from '../screens/OTPVerificationScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import ProfileSetupScreen from '../screens/ProfileSetupScreen';
import CategorySetupScreen from '../screens/CategorySetupScreen';
import SuccessScreen from '../screens/SuccessScreen';
import DealerDashboardScreen from '../screens/DealerDashboardScreen';
import DealerProductsScreen from '../screens/DealerProductsScreen';
import DealerOrdersScreen from '../screens/DealerOrdersScreen';

import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import CartScreen from '../screens/CartScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DealerProfileScreen from '../screens/DealerProfileScreen';
import ChatDetailScreen from '../screens/ChatDetailScreen';
import ShopInformationScreen from '../screens/ShopInformationScreen';
import MyProductsScreen from '../screens/MyProductsScreen';
import InventoryManagementScreen from '../screens/InventoryManagementScreen';
import SalesReportScreen from '../screens/SalesReportScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator for Owners
function OwnerTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textSecondary,
                tabBarStyle: { height: 60, paddingBottom: 10 },
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Explore') iconName = focused ? 'compass' : 'compass-outline';
                    else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
                    else if (route.name === 'Messages') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Explore" component={ExploreScreen} />
            <Tab.Screen name="Cart" component={CartScreen} />
            <Tab.Screen name="Messages" component={MessagesScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}

// Bottom Tab Navigator for Dealers
function DealerTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textSecondary,
                tabBarStyle: { height: 60, paddingBottom: 10 },
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Dashboard') iconName = focused ? 'grid' : 'grid-outline';
                    else if (route.name === 'Products') iconName = focused ? 'cube' : 'cube-outline';
                    else if (route.name === 'Orders') iconName = focused ? 'receipt' : 'receipt-outline';
                    else if (route.name === 'Messages') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={DealerDashboardScreen} />
            <Tab.Screen name="Products" component={DealerProductsScreen} />
            <Tab.Screen name="Orders" component={DealerOrdersScreen} />
            <Tab.Screen name="Messages" component={MessagesScreen} />
            <Tab.Screen name="Profile" component={DealerProfileScreen} />
        </Tab.Navigator>
    );
}

// Main Stack
export default function AppNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* Onboarding Flow */}
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
            <Stack.Screen name="Auth" component={AuthScreen} />
            <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
            <Stack.Screen name="CategorySetup" component={CategorySetupScreen} />
            <Stack.Screen name="Success" component={SuccessScreen} />

            {/* Main Apps */}
            <Stack.Screen name="OwnerApp" component={OwnerTabs} />
            <Stack.Screen name="DealerApp" component={DealerTabs} />

            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />

            {/* Dealer Business Screens */}
            <Stack.Screen name="ShopInformation" component={ShopInformationScreen} />
            <Stack.Screen name="MyProducts" component={MyProductsScreen} />
            <Stack.Screen name="InventoryManagement" component={InventoryManagementScreen} />
            <Stack.Screen name="SalesReport" component={SalesReportScreen} />
        </Stack.Navigator>
    );
}
