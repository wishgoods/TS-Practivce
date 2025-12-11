"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_interface_1 = require("./models/user.interface");
const users = [
    { id: 'u1', name: 'Kobi Shunak', email: 'kobi@example.com', role: user_interface_1.UserRole.Admin, isActive: true, createdAt: new Date('2024-01-10') },
    { id: 'u2', name: 'Dana Levi', email: 'dana@example.com', role: user_interface_1.UserRole.Moderator, isActive: true, createdAt: new Date('2024-05-03') },
    { id: 'u3', name: 'Avi Cohen', email: 'avi@example.com', role: user_interface_1.UserRole.User, isActive: false, createdAt: new Date('2023-11-20') },
];
function getActiveUserNames(users) {
    return users.filter(user => user.isActive).map(user => user.name);
}
function getActiveAdminUserNames(users) {
    return users.filter(user => user.isActive && user.role === user_interface_1.UserRole.Admin).map(user => user.name);
}
console.log(getActiveUserNames(users)); // ['Kobi Shunak', 'Dana Levi']
console.log(getActiveAdminUserNames(users)); // ['Kobi Shunak']
console.log(user_interface_1.UserRole.Admin); // 'admin'
//# sourceMappingURL=index.js.map