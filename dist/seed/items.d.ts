export declare const seedItemsForUser: (userId: string) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    title: string;
    description: string | null;
    completed: boolean;
}[] | undefined>;
export declare const seedItemsForAllUsers: () => Promise<void>;
export declare const clearItemsForUser: (userId: string) => Promise<import(".prisma/client").Prisma.BatchPayload>;
//# sourceMappingURL=items.d.ts.map