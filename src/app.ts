import express from "express";
import session from "express-session";
import path from "path";
import { authRouter } from "./routes/auth.routes";
import { indexRouter } from "./routes/index.routes";
import expressLayouts from "express-ejs-layouts";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layout");

// Body parsing
app.use(express.urlencoded({ extended: false }));

// Sessions (Week 1: memory store is fine for local dev)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-only-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // set true when behind HTTPS
    },
  })
);

// Simple locals for templates
app.use((req, res, next) => {
  res.locals.isAuthed = Boolean(req.session.userId);
  res.locals.role = req.session.role || "USER";
  next();
});

app.use(authRouter);
app.use(indexRouter);

app.get("/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Northstar listening on http://localhost:${port}`);
});
