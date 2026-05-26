import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("register", "routes/register.tsx"),
  route("register/otp", "routes/register.otp.tsx"),
] satisfies RouteConfig;
