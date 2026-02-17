import { Router } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../prisma";

export const authRouter = Router();

authRouter.get("/register", (req, res) => {
  res.render("register", { error: null });
});

authRouter.post("/register", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!email || !password || password.length < 8) {
    return res.status(400).render("register", { error: "Enter an email and a password (8+ chars)." });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(400).render("register", { error: "Email already registered." });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  // Week 1 convenience: first user becomes ADMIN (you can change this later)
  const userCount = await prisma.user.count();
  const role = userCount === 0 ? "ADMIN" : "USER";

  const user = await prisma.user.create({
    data: { email, passwordHash, role },
    select: { id: true, role: true },
  });

  req.session.userId = user.id;
  req.session.role = user.role;
  res.redirect("/");
});

authRouter.get("/login", (req, res) => {
  res.render("login", { error: null });
});

authRouter.post("/login", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  const user = await prisma.user.findUnique({ where: { email } });
  // Deliberately keep login error generic (good habit; avoids enumeration)
  if (!user) return res.status(401).render("login", { error: "Invalid email or password." });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).render("login", { error: "Invalid email or password." });

  req.session.userId = user.id;
  req.session.role = user.role;
  res.redirect("/");
});

authRouter.post("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});
