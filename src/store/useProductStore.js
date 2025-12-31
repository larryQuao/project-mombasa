import { create } from 'zustand';

// Mock Data
const PRODUCTS = [
    {
        id: 1,
        name: 'Brembo Brake Pads',
        price: '$45.00',
        image: 'https://via.placeholder.com/300', // Main image
        images: [
            'https://via.placeholder.com/300',
            'https://via.placeholder.com/300/111111',
            'https://via.placeholder.com/300/222222'
        ],
        category: 'Brakes',
        rating: 4.8,
        reviewsCount: 124,
        condition: 'New',
        warranty: '6 Months',
        specs: {
            'Part Number': 'P83024N',
            'OEM Number': '04465-02220',
            'Material': 'Ceramic',
            'Position': 'Front Axle',
            'Manufacturer': 'Brembo',
            'Package': 'Set of 4 pads'
        },
        fitment: {
            summary: 'Fits most Toyota sedans 2014-2018',
            trims: ['LE', 'XLE', 'SE', 'L'],
            engines: ['1.8L 4-Cylinder', '2.4L 4-Cylinder']
        },
        seller: {
            name: 'Nairobi Auto Parts',
            rating: 4.8,
            sales: '1.2k+',
            location: 'Industrial Area, Nairobi',
            verified: true
        },
        reviews: [
            { id: 1, user: 'John D.', rating: 5, text: 'Perfect fit for my Corolla. Fast delivery.', date: '2 days ago' },
            { id: 2, user: 'Sarah M.', rating: 4, text: 'Good quality, but packaging was damaged.', date: '1 week ago' }
        ],
        delivery: {
            time: '1-2 Days',
            cost: '$5.00',
            returns: '30-Day Return Policy'
        },
        relatedIds: [2, 5]
    },
    {
        id: 2,
        name: 'Toyota Oil Filter',
        price: '$12.50',
        image: 'https://via.placeholder.com/300',
        images: ['https://via.placeholder.com/300'],
        category: 'Engine',
        rating: 4.5,
        reviewsCount: 89,
        condition: 'New',
        warranty: 'OEM Standard',
        specs: {
            'Part Number': '90915-YZZF2',
            'OEM Number': '90915-YZZF2',
            'Type': 'Spin-on',
            'Manufacturer': 'Toyota Genuine Parts'
        },
        seller: { name: 'AutoCity Spares', rating: 4.6, sales: '5k+', location: 'CBD, Nairobi', verified: true },
        reviews: [],
        delivery: { time: 'Same Day', cost: 'Free', returns: 'No Returns on Consumables' },
        relatedIds: [6, 3]
    },
    {
        id: 3,
        name: 'Generic Spark Plug',
        price: '$8.00',
        image: 'https://via.placeholder.com/300',
        images: ['https://via.placeholder.com/300'],
        category: 'Engine',
        rating: 3.9,
        reviewsCount: 45,
        condition: 'New',
        specs: { 'Type': 'Iridium', 'Gap': '1.1mm' },
        seller: { name: 'Budget Parts', rating: 3.5, sales: '500+', location: 'Kirinyaga Rd', verified: false },
        reviews: [],
        delivery: { time: '2-3 Days', cost: '$2.00', returns: '7-Day Return' },
        relatedIds: [2, 6]
    },
    { id: 4, name: 'Headlight Bulb', price: '$22.00', image: 'https://via.placeholder.com/300', category: 'Body', rating: 4.7 },
    { id: 5, name: 'KYB Shock Absorber', price: '$85.00', image: 'https://via.placeholder.com/300', category: 'Suspension', rating: 4.6 },
    { id: 6, name: 'Air Filter', price: '$15.00', image: 'https://via.placeholder.com/300', category: 'Engine', rating: 4.3 },
];

export const useProductStore = create((set, get) => ({
    products: PRODUCTS,
    searchQuery: '',
    selectedCategory: 'All',

    // Actions
    setSearchQuery: (query) => set({ searchQuery: query }),
    setSelectedCategory: (category) => set({ selectedCategory: category }),

    // Selectors
    getFilteredProducts: () => {
        const { products, searchQuery, selectedCategory } = get();
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    },

    getProductById: (id) => {
        return get().products.find(p => p.id === id);
    },

    // Simple FitMatch Logic
    checkFit: (productId, vehicleName) => {
        // Mock Logic: Even IDs fit everything, Odd IDs fit only specific cars
        // In real app, this would check a compatibility database
        if (!vehicleName) return false;

        // Let's say Toyota fits everything for demo
        if (vehicleName.includes('Toyota')) return true;

        const product = PRODUCTS.find(p => p.id === productId);
        return product ? product.id % 2 === 0 : false;
    }
}));
