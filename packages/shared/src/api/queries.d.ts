export declare function useTrips(): import("@tanstack/react-query").DefinedUseQueryResult<NoInfer<{
    id: string;
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted: boolean;
}[]>, Error>;
export declare function useCreateTrip(): import("@tanstack/react-query").UseMutationResult<{
    id: string;
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted: boolean;
}, Error, {
    destination: string;
    departureDate: string;
    jastipFee: number;
    isCompleted: boolean;
}, unknown>;
//# sourceMappingURL=queries.d.ts.map