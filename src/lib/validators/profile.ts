import { z } from "zod";

export const ContactSchema = z.object({
  email: z.string().email("Geçerli e-posta girin"),
  phone: z.string().optional(),
  linkedin: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  website: z.string().url().optional().or(z.literal("")),
  location: z.string().max(100).optional(),
});

export const ExperienceSchema = z.object({
  company: z.string().min(1).max(200),
  position: z.string().min(1).max(200),
  startDate: z.string(),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  description: z.string().max(2000).optional(),
  technologies: z.array(z.string().max(50)).max(20).default([]),
});

export const EducationSchema = z.object({
  school: z.string().min(1).max(200),
  degree: z.string().max(200).optional(),
  field: z.string().max(200).optional(),
  startDate: z.string(),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  gpa: z.string().optional(),
});

export const ProjectSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000),
  url: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  technologies: z.array(z.string().max(50)).max(20).default([]),
  featured: z.boolean().default(false),
});

export const ProfileDataSchema = z.object({
  fullName: z.string().min(2).max(100),
  title: z.string().min(2).max(200),
  summary: z.string().max(1000).optional(),
  photoKey: z.string().optional(),
  contact: ContactSchema.optional(),
  experiences: z.array(ExperienceSchema).max(20).default([]),
  educations: z.array(EducationSchema).max(10).default([]),
  skills: z.array(z.string().max(50)).max(50).default([]),
  languages: z.array(z.object({
    name: z.string().max(50),
    level: z.string().max(50),
  })).max(10).default([]),
  projects: z.array(ProjectSchema).max(20).default([]),
  certificates: z.array(z.object({
    name: z.string().max(200),
    issuer: z.string().max(200),
    date: z.string(),
    url: z.string().url().optional().or(z.literal("")),
  })).max(20).default([]),
});

export type ProfileData = z.infer<typeof ProfileDataSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Project = z.infer<typeof ProjectSchema>;
