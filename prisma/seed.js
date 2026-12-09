/**
 * Seed script for local development.
 *
 * Creates three demo users (with bcrypt-hashed passwords) and their interview
 * profiles, plus one mutual match and a starter message so the swipe / match /
 * chat flows can be exercised immediately after `npx prisma migrate dev`.
 *
 * Idempotent: users and profiles are upserted by email, so re-running the
 * script refreshes the sample data without creating duplicates.
 *
 * Run with: npx prisma db seed
 */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const SEED_PASSWORD = "password123";

const seedUsers = [
  {
    email: "ada@example.com",
    name: "Ada Lovelace",
    profile: {
      bio: "Backend engineer who loves system design. 5+ years shipping distributed systems.",
      experience: "Senior",
      skills: ["TypeScript", "Node.js", "PostgreSQL", "System Design"],
      industry: "Tech",
      location: "London, UK",
      timezone: "GMT",
      availability: "Weekends",
      linkedinUrl: "https://linkedin.com/in/ada-lovelace",
      githubUrl: "https://github.com/ada-lovelace",
    },
  },
  {
    email: "grace@example.com",
    name: "Grace Hopper",
    profile: {
      bio: "Frontend engineer preparing for senior interviews. Happy to swap mock interviews.",
      experience: "Mid Level",
      skills: ["React", "TypeScript", "CSS", "Accessibility"],
      industry: "Tech",
      location: "New York, US",
      timezone: "EST",
      availability: "Weekdays",
      linkedinUrl: "https://linkedin.com/in/grace-hopper",
      githubUrl: "https://github.com/grace-hopper",
    },
  },
  {
    email: "alan@example.com",
    name: "Alan Turing",
    profile: {
      bio: "ML engineer brushing up on data structures and coding rounds.",
      experience: "Senior",
      skills: ["Python", "Machine Learning", "Algorithms", "SQL"],
      industry: "Finance",
      location: "Manchester, UK",
      timezone: "GMT",
      availability: "Flexible",
      linkedinUrl: "https://linkedin.com/in/alan-turing",
      githubUrl: "https://github.com/alan-turing",
    },
  },
];

async function main() {
  const password = await bcrypt.hash(SEED_PASSWORD, 10);

  const created = [];
  for (const seed of seedUsers) {
    const user = await prisma.user.upsert({
      where: { email: seed.email },
      update: { password },
      create: { email: seed.email, name: seed.name, password },
    });
    await prisma.profile.upsert({
      where: { userId: user.id },
      update: { ...seed.profile },
      create: { userId: user.id, ...seed.profile },
    });
    created.push(user);
  }

  const [ada, grace] = created;
  await prisma.match.upsert({
    where: { senderId_receiverId: { senderId: ada.id, receiverId: grace.id } },
    update: { isMatched: true },
    create: { senderId: ada.id, receiverId: grace.id, isMatched: true },
  });
  await prisma.match.upsert({
    where: { senderId_receiverId: { senderId: grace.id, receiverId: ada.id } },
    update: { isMatched: true },
    create: { senderId: grace.id, receiverId: ada.id, isMatched: true },
  });
  const greeting =
    "Hi Grace! Want to run a mock system design interview this weekend?";
  const existing = await prisma.message.findFirst({
    where: { senderId: ada.id, receiverId: grace.id, content: greeting },
  });
  if (!existing) {
    await prisma.message.create({
      data: { senderId: ada.id, receiverId: grace.id, content: greeting },
    });
  }

  console.log(
    `Seeded ${created.length} users (password: ${SEED_PASSWORD}), their profiles, a mutual match and a starter message.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
