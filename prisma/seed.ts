import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Create Permissions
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

  // 2. Create Admin Role
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      name: 'admin',
      description: 'System Administrator with full access',
    },
  });
  console.log('✅ Admin role created.');

  // 3. Associate all permissions to Admin Role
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

  // 4. Create Admin User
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

  // 5. Assign Admin Role to Admin User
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
