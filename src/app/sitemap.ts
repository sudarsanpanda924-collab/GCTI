import type { MetadataRoute } from "next";
import { courses, navLinks } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const staticRoutes = [
  ...navLinks.map((link) => link.href),
  "/results",
  "/verify-certificate",
  "/faq",
  "/career-guidance",
  "/placement-assistance",
  "/student/login",
  "/admin/login",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "/" ? 1 : 0.8,
    })),
    ...courses.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
