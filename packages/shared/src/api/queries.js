import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from './client';
export function useTrips() {
    return useQuery({
        queryKey: ['trips'],
        queryFn: async () => {
            // Mocked endpoint for demo. In production, change to actual endpoint.
            const response = await apiClient.get('/trips');
            return response.data;
        },
        // Mock response when api call fails (for local prototyping)
        initialData: [
            {
                id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
                destination: 'Tokyo, Japan (Jastip electronics)',
                departureDate: new Date().toISOString(),
                jastipFee: 25.0,
                isCompleted: false,
            },
            {
                id: '9c0d1e2f-3a4b-5c6d-7a8b-9c0d1e2f3a4b',
                destination: 'Bali, Indonesia (Open Trip)',
                departureDate: new Date(Date.now() + 86400000 * 5).toISOString(),
                jastipFee: 0.0,
                isCompleted: false,
            }
        ]
    });
}
export function useCreateTrip() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newTrip) => {
            const response = await apiClient.post('/trips', newTrip);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['trips'] });
        },
    });
}
