export declare enum UserRole {
    Admin = "admin",
    User = "user",
    Moderator = "moderator"
}
export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
}
//# sourceMappingURL=user.interface.d.ts.map