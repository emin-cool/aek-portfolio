"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { checkPassword, setSession, clearSession, isAuthed } from "@/lib/auth";

function guard() {
  if (!isAuthed()) redirect("/admin/login");
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/admin");
}

// ---------- auth ----------
export async function login(formData: FormData) {
  const password = String(formData.get("password") || "");
  if (!checkPassword(password)) {
    redirect("/admin/login?error=1");
  }
  setSession();
  redirect("/admin");
}

export async function logout() {
  clearSession();
  redirect("/admin/login");
}

// ---------- settings ----------
export async function saveSettings(formData: FormData) {
  guard();
  const ops: Promise<unknown>[] = [];
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;
    if (!key.includes(".")) continue; // sadece "section.key" formatındaki ayarlar
    ops.push(
      prisma.setting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    );
  }
  await Promise.all(ops);
  refresh();
  redirect("/admin?saved=settings");
}

// ---------- experience ----------
export async function createExperience(formData: FormData) {
  guard();
  const count = await prisma.experience.count();
  await prisma.experience.create({
    data: {
      org: String(formData.get("org") || "").trim() || "Yeni kurum",
      role: String(formData.get("role") || "").trim() || "Yeni rol",
      period: String(formData.get("period") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      order: count,
    },
  });
  refresh();
  redirect("/admin?saved=exp");
}

export async function updateExperience(formData: FormData) {
  guard();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) redirect("/admin");
  await prisma.experience.update({
    where: { id },
    data: {
      org: String(formData.get("org") || "").trim(),
      role: String(formData.get("role") || "").trim(),
      period: String(formData.get("period") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      order: Number(formData.get("order") || 0),
    },
  });
  refresh();
  redirect("/admin?saved=exp");
}

export async function deleteExperience(formData: FormData) {
  guard();
  const id = Number(formData.get("id"));
  if (Number.isFinite(id)) await prisma.experience.delete({ where: { id } });
  refresh();
  redirect("/admin?saved=exp");
}

// ---------- project ----------
export async function createProject(formData: FormData) {
  guard();
  const count = await prisma.project.count();
  await prisma.project.create({
    data: {
      title: String(formData.get("title") || "").trim() || "Yeni proje",
      description: String(formData.get("description") || "").trim(),
      tech: String(formData.get("tech") || "").trim(),
      url: String(formData.get("url") || "").trim(),
      repoUrl: String(formData.get("repoUrl") || "").trim(),
      image: String(formData.get("image") || "").trim(),
      order: count,
    },
  });
  refresh();
  redirect("/admin?saved=proj");
}

export async function updateProject(formData: FormData) {
  guard();
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) redirect("/admin");
  await prisma.project.update({
    where: { id },
    data: {
      title: String(formData.get("title") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      tech: String(formData.get("tech") || "").trim(),
      url: String(formData.get("url") || "").trim(),
      repoUrl: String(formData.get("repoUrl") || "").trim(),
      image: String(formData.get("image") || "").trim(),
      order: Number(formData.get("order") || 0),
    },
  });
  refresh();
  redirect("/admin?saved=proj");
}

export async function deleteProject(formData: FormData) {
  guard();
  const id = Number(formData.get("id"));
  if (Number.isFinite(id)) await prisma.project.delete({ where: { id } });
  refresh();
  redirect("/admin?saved=proj");
}
