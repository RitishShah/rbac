import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
    const adminPermissions = [
        { resource: 'USER', action: 'CREATE' },
        { resource: 'USER', action: 'READ' },
        { resource: 'USER', action: 'UPDATE' },
        { resource: 'USER', action: 'DELETE' },
        { resource: 'ROLE', action: 'CREATE' },
        { resource: 'ROLE', action: 'READ' },
        { resource: 'ROLE', action: 'UPDATE' },
        { resource: 'ROLE', action: 'DELETE' },
        { resource: 'PERMISSION', action: 'CREATE' },
        { resource: 'PERMISSION', action: 'READ' },
        { resource: 'PERMISSION', action: 'UPDATE' },
        { resource: 'PERMISSION', action: 'DELETE' },
        { resource: 'RESOURCE', action: 'READ' }
    ];
    const adminRole = await prisma.role.create({
        data: { name: 'admin', rolepermission: { create: adminPermissions.map(({ resource, action }) => ({
                    permission: { connectOrCreate: { where: { resource_action: { resource, action } }, create: { resource, action } } }
                })) } },
        include: { rolepermission: { include: { permission: true } } }
    });
    console.log("Admin role created:", adminRole);
    const adminUser = await prisma.user.create({
        data: {
            name: "Admin User",
            email: 'admin@gmail.com',
            password: '$2b$12$WLXixNgzRQJBR1l4Rqg.POZ77RTy0aOsu48TW8YU5ucsZYz0pTyoy',
            userrole: { create: [{ role: { connect: { id: adminRole.id } } }] }
        },
        include: {
            userrole: { include: { role: true } }
        }
    });
    console.log("Admin user created:", adminUser);
}
;
main().catch((error) => {
    console.log(error);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});
