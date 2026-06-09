"use server";

import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";

export interface Project {
  id?: string;
  title: string;
  description: string;
  link: string;
  tags: string[];
  photoUrl?: string;
}

export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  age: number;
  education: string;
  specialty: string;
  email: string;
  phone: string;
  photoUrl?: string;
  description?: string;
}

export interface PortfolioData {
  projects: Project[];
  team: TeamMember[];
}

const DATA_PATH = path.join(process.cwd(), "src", "data", "portfolio.json");

// Session duration: 1 hour
const SESSION_COOKIE_NAME = "yeshhsite_admin_session";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Password123!";

async function readData(): Promise<PortfolioData> {
  try {
    const content = await fs.readFile(DATA_PATH, "utf-8");
    return JSON.parse(content);
  } catch {
    return { projects: [], team: [] };
  }
}

async function writeData(data: PortfolioData) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Authentication Check
export async function verifyAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  return session?.value === "authenticated_token_abc123";
}

// Admin Login Server Action
export async function login(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, "authenticated_token_abc123", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 3600, // 1 hour
      path: "/",
      sameSite: "strict",
    });
    return { success: true };
  }

  return { success: false, error: "Invalid username or password" };
}

// Admin Logout Server Action
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return { success: true };
}

// Get Portfolio Data
export async function getPortfolio(): Promise<PortfolioData> {
  return await readData();
}

// Project CRUD Operations (Secure)
export async function saveProject(projectData: Project) {
  const isAuth = await verifyAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access. Admin privileges required.");
  }

  const data = await readData();
  if (projectData.id) {
    // Edit existing project
    data.projects = data.projects.map((p: Project) =>
      p.id === projectData.id ? { ...p, ...projectData } : p
    );
  } else {
    // Create new project
    const newId = String(Date.now());
    data.projects.push({
      ...projectData,
      id: newId,
    });
  }

  await writeData(data);
  return { success: true };
}

export async function deleteProject(id: string) {
  const isAuth = await verifyAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access. Admin privileges required.");
  }

  const data = await readData();
  data.projects = data.projects.filter((p: Project) => p.id !== id);
  await writeData(data);
  return { success: true };
}

// Team Member CRUD Operations (Secure)
export async function saveTeamMember(memberData: TeamMember) {
  const isAuth = await verifyAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access. Admin privileges required.");
  }

  const data = await readData();
  if (!data.team) data.team = [];

  if (memberData.id) {
    // Edit existing team member
    data.team = data.team.map((t: TeamMember) =>
      t.id === memberData.id ? { 
        ...t, 
        ...memberData, 
        age: Number(memberData.age),
        photoUrl: memberData.photoUrl ?? t.photoUrl ?? "",
        description: memberData.description ?? t.description ?? ""
      } : t
    );
  } else {
    // Create new team member
    const newId = String(Date.now());
    data.team.push({
      ...memberData,
      id: newId,
      age: Number(memberData.age),
      photoUrl: memberData.photoUrl || "",
      description: memberData.description || "",
    });
  }

  await writeData(data);
  return { success: true };
}

export async function deleteTeamMember(id: string) {
  const isAuth = await verifyAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access. Admin privileges required.");
  }

  const data = await readData();
  data.team = (data.team || []).filter((t: TeamMember) => t.id !== id);
  await writeData(data);
  return { success: true };
}

// Upload Image Server Action
export async function uploadImage(formData: FormData) {
  const isAuth = await verifyAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access. Admin privileges required.");
  }

  try {
    const file = formData.get("file") as File | null;
    if (!file) {
      return { success: false, error: "No file uploaded" };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create public/uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    // Sanitize and generate unique filename
    const ext = path.extname(file.name) || ".png";
    const nameWithoutExt = path.basename(file.name, ext).replace(/[^a-zA-Z0-9]/g, "_");
    const filename = `${Date.now()}_${nameWithoutExt}${ext}`;
    const filePath = path.join(uploadsDir, filename);

    await fs.writeFile(filePath, buffer);
    return { success: true, url: `/uploads/${filename}` };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to upload image",
    };
  }
}
