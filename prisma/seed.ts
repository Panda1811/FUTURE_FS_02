import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.lead.count();
  if (existing > 0) return;

  const leads = await prisma.lead.createMany({
    data: [
      {
        name: "John Doe",
        email: "john@example.com",
        source: "Website",
        status: "NEW"
      },
      {
        name: "Priya Sharma",
        email: "priya@example.com",
        source: "Instagram",
        status: "CONTACTED"
      },
      {
        name: "Aman Singh",
        email: "aman@example.com",
        source: "Referral",
        status: "CONVERTED"
      }
    ]
  });

  // Add one note to the contacted lead
  const contactedLead = await prisma.lead.findFirst({ where: { status: "CONTACTED" } });
  if (contactedLead) {
    await prisma.leadNote.create({
      data: {
        leadId: contactedLead.id,
        content: "Follow-up call scheduled for next Monday. Asked for pricing details."
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

