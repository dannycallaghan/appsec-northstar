import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { prisma } from "../prisma";

export const indexRouter = Router();

indexRouter.get("/", requireAuth, async (req, res) => {
  const userId = req.session.userId!;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, role: true, createdAt: true },
  });

  res.render("dashboard", { user });
});
