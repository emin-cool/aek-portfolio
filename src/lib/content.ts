import { prisma } from "./db";

export type Settings = Record<string, string>;

export async function getSettings(): Promise<Settings> {
  const rows = await prisma.setting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function val(settings: Settings, key: string, fallback = ""): string {
  const v = settings[key];
  return v === undefined || v === null ? fallback : v;
}

export async function getExperiences() {
  return prisma.experience.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });
}

export async function getProjects() {
  return prisma.project.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });
}

export async function getAllSettingKeys(): Promise<string[]> {
  const rows = await prisma.setting.findMany({ select: { key: true } });
  return rows.map((r) => r.key);
}
