"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting seed...');
    const permissions = [
        { code: 'users.read', description: 'Lists and reads individual users' },
        { code: 'users.create', description: 'Creates new users' },
        { code: 'users.update', description: 'Updates existing users' },
        { code: 'users.disable', description: 'Activates/Deactivates users' },
        { code: 'roles.read', description: 'Lists roles' },
        { code: 'roles.create', description: 'Creates roles' },
        { code: 'roles.assign', description: 'Assigns roles/permissions' },
        { code: 'permissions.read', description: 'Lists permissions' },
        { code: 'permissions.create', description: 'Creates permissions' },
    ];
    const createdPermissions = [];
    for (const p of permissions) {
        const cp = await prisma.permission.upsert({
            where: { code: p.code },
            update: {},
            create: p,
        });
        createdPermissions.push(cp);
    }
    console.log(`✅ ${createdPermissions.length} permissions created.`);
    const adminRole = await prisma.role.upsert({
        where: { name: 'admin' },
        update: {},
        create: {
            name: 'admin',
            description: 'System Administrator with full access',
        },
    });
    console.log('✅ Admin role created.');
    for (const p of createdPermissions) {
        await prisma.rolePermission.upsert({
            where: {
                roleId_permissionId: {
                    roleId: adminRole.id,
                    permissionId: p.id,
                },
            },
            update: {},
            create: {
                roleId: adminRole.id,
                permissionId: p.id,
            },
        });
    }
    console.log('✅ All permissions linked to admin role.');
    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@startup.local';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Admin@123456';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const adminUser = await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            name: process.env.SEED_ADMIN_NAME || 'System Admin',
            email: adminEmail,
            passwordHash: hashedPassword,
            isActive: true,
        },
    });
    console.log(`✅ Admin user created: ${adminEmail}`);
    await prisma.userRole.upsert({
        where: {
            userId_roleId: {
                userId: adminUser.id,
                roleId: adminRole.id,
            },
        },
        update: {},
        create: {
            userId: adminUser.id,
            roleId: adminRole.id,
        },
    });
    console.log('✅ Admin role assigned to admin user.');
    console.log('🚀 Seed finished successfully!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map