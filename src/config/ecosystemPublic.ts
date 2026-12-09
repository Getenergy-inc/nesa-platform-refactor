import { PROGRAMME } from "@/config/programme";

export const ECOSYSTEM_ROLES = [
  { name: PROGRAMME.host, purpose: "Organisational host and education programmes.", href: "/about" },
  { name: PROGRAMME.name, purpose: "Recognition and documentation.", href: "/awards" },
  { name: "EduAid-Africa", purpose: "Education support, CSR and resource mobilisation.", href: "/impact" },
  { name: "EduAid-Africa Academy", purpose: "Training and professional development.", href: "/get-involved#academy" },
  { name: "Education Online Africa/eLibrary Nigeria", purpose: "Digital learning and resources." },
] as const;
