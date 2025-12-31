import { prisma } from "@/lib/prisma";

async function main() {
  const email = "been.barca05@gmail.com"; // change to your real email

  const user = await prisma.user.update({
    where: { email },
    data: { role: "admin" },
  });

  console.log("Updated user to admin:", user);
}

main()
  .then(() => {
    console.log("Done");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });