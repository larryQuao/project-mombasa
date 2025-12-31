import { create } from 'zustand';

export const useUserStore = create((set) => ({
    userProfile: {
        name: 'Driver',
        avatar: 'https://via.placeholder.com/100',
    },
    vehicles: [
        '2015 Toyota Corolla',
        '2018 Honda Civic',
        '2020 Ford Ranger'
    ],
    selectedVehicle: '2015 Toyota Corolla',

    // Actions
    setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
    addVehicle: (vehicle) => set((state) => ({ vehicles: [...state.vehicles, vehicle] })),
}));
