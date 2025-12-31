import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
    primary: '#FBBF24',    // Warm Amber
    secondary: '#111827',  // Charcoal
    background: '#FAFAFA', // Off-white
    surface: '#FFFFFF',
    textPrimary: '#1F2937', // Gray 900
    textSecondary: '#6B7280', // Gray 500
    success: '#059669',    // Emerald
    error: '#DC2626',      // Red
    border: '#F3F4F6',
    white: '#FFFFFF',
    black: '#000000',
};

export const FONTS = {
    h1: { fontFamily: 'Urbanist-Bold', fontSize: 28, lineHeight: 34 },
    h2: { fontFamily: 'Urbanist-Bold', fontSize: 24, lineHeight: 30 },
    h3: { fontFamily: 'Urbanist-Bold', fontSize: 20, lineHeight: 26 },
    h4: { fontFamily: 'Urbanist-Medium', fontSize: 16, lineHeight: 22 },
    body1: { fontFamily: 'DMSans-Regular', fontSize: 16, lineHeight: 24 },
    body2: { fontFamily: 'DMSans-Regular', fontSize: 14, lineHeight: 20 },
    body3: { fontFamily: 'DMSans-Regular', fontSize: 12, lineHeight: 18 },
    body4: { fontFamily: 'DMSans-Medium', fontSize: 10, lineHeight: 14 },
    btn: { fontFamily: 'Urbanist-Bold', fontSize: 16, letterSpacing: 0.5 },
};

export const SIZES = {
    width,
    height,
    padding: 16,
    radius: 12,
    icon: 24,
};

export const SHADOWS = {
    light: {
        shadowColor: COLORS.textPrimary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    medium: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
};
