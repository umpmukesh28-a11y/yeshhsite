"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  verifyAuth,
  logout,
  getPortfolio,
  saveProject,
  deleteProject,
  saveTeamMember,
  deleteTeamMember,
  uploadImage,
} from "../../actions";
import Link from "next/link";

interface Project {
  id?: string;
  title: string;
  description: string;
  link: string;
  tags: string[];
  photoUrl?: string;
}

interface TeamMember {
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

export default function AdminDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"projects" | "team">("projects");

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);

  // Form states - Projects
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [projectTags, setProjectTags] = useState("");
  const [projectPhotoUrl, setProjectPhotoUrl] = useState("");
  const [projectError, setProjectError] = useState<string | null>(null);
  const [projectSaving, setProjectSaving] = useState(false);

  // Form states - Team
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [isNewMember, setIsNewMember] = useState(false);
  const [memberName, setMemberName] = useState("");
  const [memberRole, setMemberRole] = useState("");
  const [memberSpecialty, setMemberSpecialty] = useState("");
  const [memberAge, setMemberAge] = useState(18);
  const [memberEducation, setMemberEducation] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberPhotoUrl, setMemberPhotoUrl] = useState("");
  const [memberDescription, setMemberDescription] = useState("");
  const [teamError, setTeamError] = useState<string | null>(null);
  const [teamSaving, setTeamSaving] = useState(false);

  // Fetch portfolio data
  async function loadData() {
    try {
      const data = await getPortfolio();
      setProjects(data.projects || []);
      setTeam(data.team || []);
    } catch (e) {
      console.error("Error loading portfolio data:", e);
    }
  }

  // Check auth
  useEffect(() => {
    async function checkAccess() {
      const isAuth = await verifyAuth();
      if (!isAuth) {
        router.push("/admin");
      } else {
        setAuthorized(true);
        await loadData();
        setLoading(false);
      }
    }
    checkAccess();
  }, [router]);

  async function handleLogout() {
    await logout();
    router.push("/admin");
  }

  // Project handlers
  function startAddProject() {
    setIsNewProject(true);
    setEditingProject({ title: "", description: "", link: "", tags: [] });
    setProjectTitle("");
    setProjectDesc("");
    setProjectLink("");
    setProjectTags("");
    setProjectPhotoUrl("");
    setProjectError(null);
  }

  function startEditProject(project: Project) {
    setIsNewProject(false);
    setEditingProject(project);
    setProjectTitle(project.title);
    setProjectDesc(project.description);
    setProjectLink(project.link);
    setProjectTags(project.tags.join(", "));
    setProjectPhotoUrl(project.photoUrl || "");
    setProjectError(null);
  }

  async function handleProjectImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setProjectSaving(true);
    setProjectError(null);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadImage(formData);
      if (res.success && res.url) {
        setProjectPhotoUrl(res.url);
      } else {
        setProjectError(res.error || "Failed to upload image.");
      }
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : "Upload error.");
    } finally {
      setProjectSaving(false);
    }
  }

  async function handleMemberImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setTeamSaving(true);
    setTeamError(null);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadImage(formData);
      if (res.success && res.url) {
        setMemberPhotoUrl(res.url);
      } else {
        setTeamError(res.error || "Failed to upload image.");
      }
    } catch (err) {
      setTeamError(err instanceof Error ? err.message : "Upload error.");
    } finally {
      setTeamSaving(false);
    }
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProject) return;

    setProjectError(null);
    setProjectSaving(true);

    try {
      const tagArray = projectTags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const payload = {
        id: editingProject.id,
        title: projectTitle,
        description: projectDesc,
        link: projectLink,
        tags: tagArray,
        photoUrl: projectPhotoUrl,
      };

      await saveProject(payload);
      await loadData();
      setEditingProject(null);
      setIsNewProject(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save project.";
      setProjectError(message);
    } finally {
      setProjectSaving(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await deleteProject(id);
      await loadData();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete project.";
      alert(message);
    }
  }

  // Team handlers
  function startAddMember() {
    setIsNewMember(true);
    setEditingMember({ name: "", role: "", age: 18, education: "", specialty: "", email: "", phone: "", photoUrl: "", description: "" });
    setMemberName("");
    setMemberRole("");
    setMemberSpecialty("");
    setMemberAge(18);
    setMemberEducation("");
    setMemberEmail("");
    setMemberPhone("");
    setMemberPhotoUrl("");
    setMemberDescription("");
    setTeamError(null);
  }

  function startEditMember(member: TeamMember) {
    setIsNewMember(false);
    setEditingMember(member);
    setMemberName(member.name);
    setMemberRole(member.role);
    setMemberSpecialty(member.specialty);
    setMemberAge(member.age);
    setMemberEducation(member.education);
    setMemberEmail(member.email);
    setMemberPhone(member.phone);
    setMemberPhotoUrl(member.photoUrl || "");
    setMemberDescription(member.description || "");
    setTeamError(null);
  }

  async function handleSaveTeam(e: React.FormEvent) {
    e.preventDefault();
    if (!editingMember) return;

    setTeamError(null);
    setTeamSaving(true);

    try {
      const payload = {
        id: isNewMember ? undefined : editingMember.id,
        name: memberName,
        role: memberRole,
        age: Number(memberAge),
        education: memberEducation,
        specialty: memberSpecialty,
        email: memberEmail,
        phone: memberPhone,
        photoUrl: memberPhotoUrl,
        description: memberDescription,
      };

      await saveTeamMember(payload);
      await loadData();
      setEditingMember(null);
      setIsNewMember(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save team member.";
      setTeamError(message);
    } finally {
      setTeamSaving(false);
    }
  }

  async function handleDeleteMember(id: string) {
    if (!confirm("Are you sure you want to remove this team member?")) return;

    try {
      await deleteTeamMember(id);
      await loadData();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete team member.";
      alert(message);
    }
  }

  if (loading || !authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-zinc-400">Loading secure dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-16">
      {/* Header */}
      <header className="border-b border-white/5 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xl font-black tracking-wider text-gradient">YESHHSITE ADMIN</span>
            <span className="bg-primary/10 border border-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">
              Secure Session
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" target="_blank" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              View Website
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 mt-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-white/5 pb-4 mb-8">
          <button
            onClick={() => {
              setActiveTab("projects");
              setEditingProject(null);
              setEditingMember(null);
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeTab === "projects"
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
            }`}
          >
            Manage Projects
          </button>
          <button
            onClick={() => {
              setActiveTab("team");
              setEditingProject(null);
              setEditingMember(null);
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeTab === "team"
                ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
            }`}
          >
            Manage Team
          </button>
        </div>

        {/* Tab 1: Projects Management */}
        {activeTab === "projects" && (
          <div>
            {!editingProject ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">Portfolio Projects</h2>
                    <p className="text-zinc-400 text-sm mt-1">Add, update, or remove portfolio showcase items</p>
                  </div>
                  <button
                    onClick={startAddProject}
                    className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/95 transition-all"
                  >
                    + Add New Project
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="glass-effect rounded-3xl p-6 border border-white/5 flex flex-col justify-between"
                    >
                      <div>
                        {project.photoUrl && (
                          <div className="relative h-40 w-full mb-4 overflow-hidden rounded-xl bg-zinc-900 border border-white/5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.photoUrl}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-zinc-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline block mb-4"
                        >
                          {project.link}
                        </a>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.tags.map((tag) => (
                            <span key={tag} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-zinc-300">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-3 border-t border-white/5 pt-4">
                        <button
                          onClick={() => startEditProject(project)}
                          className="flex-1 rounded-full bg-white/5 border border-white/10 py-2.5 text-xs font-bold hover:bg-white/10 transition-colors"
                        >
                          Edit Details
                        </button>
                        <button
                          onClick={() => project.id && handleDeleteProject(project.id)}
                          className="rounded-full bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-2xl glass-effect rounded-3xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6">
                  {isNewProject ? "Add Portfolio Project" : `Edit Project: ${editingProject.title}`}
                </h3>

                <form onSubmit={handleSaveProject} className="space-y-6">
                  {projectError && (
                    <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
                      {projectError}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Project Title</label>
                    <input
                      type="text"
                      required
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="e.g. MMK Silver"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={projectDesc}
                      onChange={(e) => setProjectDesc(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Enter description of the project"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Website URL</label>
                    <input
                      type="url"
                      required
                      value={projectLink}
                      onChange={(e) => setProjectLink(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="https://example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Tags (Comma-separated)</label>
                    <input
                      type="text"
                      value={projectTags}
                      onChange={(e) => setProjectTags(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="E-commerce, Next.js, Tailwind"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Project Image</label>
                    <div className="grid gap-4 sm:grid-cols-2 items-start">
                      {/* Upload block */}
                      <div className="relative border-2 border-dashed border-white/10 hover:border-primary/50 rounded-2xl p-6 text-center cursor-pointer hover:bg-white/5 transition-all group min-h-[120px] flex items-center justify-center">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProjectImageUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-zinc-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs font-bold text-zinc-300">Click to Upload screenshot / photo</span>
                          <span className="text-[10px] text-zinc-500">Supports PNG, JPG, WebP</span>
                        </div>
                      </div>
                      
                      {/* Preview / Manual Input block */}
                      <div className="space-y-3">
                        <label className="text-xs font-semibold text-zinc-400 block">Image URL / Local Path</label>
                        <input
                          type="text"
                          value={projectPhotoUrl}
                          onChange={(e) => setProjectPhotoUrl(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                          placeholder="e.g. /uploads/image.png"
                        />
                        {projectPhotoUrl && (
                          <div className="relative h-24 w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950 flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={projectPhotoUrl}
                              alt="Project Image Preview"
                              className="max-h-full max-w-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "";
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => setProjectPhotoUrl("")}
                              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-colors"
                              title="Clear Image"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="flex-1 rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-bold hover:bg-white/10 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={projectSaving}
                      className="flex-1 rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all"
                    >
                      {projectSaving ? "Saving..." : "Save Project"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Team Management */}
        {activeTab === "team" && (
          <div>
            {!editingMember ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">Team Bios & Profiles</h2>
                    <p className="text-zinc-400 text-sm mt-1">Manage team roles, educational background, specialties, and contact details</p>
                  </div>
                  <button
                    onClick={startAddMember}
                    className="rounded-full bg-secondary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-secondary/25 hover:bg-secondary/95 transition-all"
                  >
                    + Add Team Member
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {team.map((member) => (
                    <div
                      key={member.id}
                      className="glass-effect rounded-3xl p-8 border border-white/5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          {member.photoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={member.photoUrl}
                              alt={member.name}
                              className="w-16 h-16 rounded-full object-cover border border-white/10"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-xl font-bold text-white">
                              {member.name.split(" ").map(n => n[0]).join("")}
                            </div>
                          )}
                          <div>
                            <h3 className="text-2xl font-bold text-white leading-tight">{member.name}</h3>
                            <p className="text-secondary font-semibold text-sm">{member.role}</p>
                          </div>
                        </div>

                        <p className="text-zinc-400 text-sm italic mb-6 line-clamp-3">
                          {member.description || "No bio description configured."}
                        </p>

                        <div className="space-y-3 text-zinc-400 text-sm mb-8 border-t border-white/5 pt-6">
                          <p><strong className="text-zinc-200">Age:</strong> {member.age}</p>
                          <p><strong className="text-zinc-200">Specialty:</strong> {member.specialty}</p>
                          <p><strong className="text-zinc-200">Education:</strong> {member.education}</p>
                          <p><strong className="text-zinc-200">Email:</strong> {member.email}</p>
                          <p><strong className="text-zinc-200">Phone:</strong> {member.phone}</p>
                        </div>
                      </div>

                      <div className="flex gap-3 border-t border-white/5 pt-4">
                        <button
                          onClick={() => startEditMember(member)}
                          className="flex-1 rounded-full bg-white/5 border border-white/10 py-2.5 text-xs font-bold hover:bg-white/10 transition-colors"
                        >
                          Edit Profile details
                        </button>
                        <button
                          onClick={() => member.id && handleDeleteMember(member.id)}
                          className="rounded-full bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-2xl glass-effect rounded-3xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6">
                  {isNewMember ? "Add Team Member" : `Edit Profile: ${editingMember.name}`}
                </h3>

                <form onSubmit={handleSaveTeam} className="space-y-6">
                  {teamError && (
                    <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
                      {teamError}
                    </div>
                  )}

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="e.g. Mukeshwaran"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Role</label>
                      <input
                        type="text"
                        required
                        value={memberRole}
                        onChange={(e) => setMemberRole(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="e.g. Founder & Developer"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Specialty</label>
                      <input
                        type="text"
                        required
                        value={memberSpecialty}
                        onChange={(e) => setMemberSpecialty(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="e.g. Frontend Specialist & UI Architect"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Age</label>
                      <input
                        type="number"
                        required
                        value={memberAge}
                        onChange={(e) => setMemberAge(Number(e.target.value))}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Education</label>
                    <input
                      type="text"
                      required
                      value={memberEducation}
                      onChange={(e) => setMemberEducation(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="e.g. 3rd-year Diploma in Computer Technology"
                    />
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 block">Phone Number</label>
                      <input
                        type="text"
                        required
                        value={memberPhone}
                        onChange={(e) => setMemberPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Photo / Avatar</label>
                    <div className="grid gap-4 sm:grid-cols-2 items-start">
                      {/* Upload block */}
                      <div className="relative border-2 border-dashed border-white/10 hover:border-secondary/50 rounded-2xl p-6 text-center cursor-pointer hover:bg-white/5 transition-all group min-h-[120px] flex items-center justify-center">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleMemberImageUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-zinc-400 group-hover:text-secondary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs font-bold text-zinc-300">Click to Upload profile photo</span>
                          <span className="text-[10px] text-zinc-500">Supports PNG, JPG, WebP</span>
                        </div>
                      </div>
                      
                      {/* Preview / Manual Input block */}
                      <div className="space-y-3">
                        <label className="text-xs font-semibold text-zinc-400 block">Photo URL / Local Path</label>
                        <input
                          type="text"
                          value={memberPhotoUrl}
                          onChange={(e) => setMemberPhotoUrl(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                          placeholder="e.g. /uploads/avatar.png"
                        />
                        {memberPhotoUrl && (
                          <div className="relative h-24 w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950 flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={memberPhotoUrl}
                              alt="Team Member Photo Preview"
                              className="max-h-full max-w-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "";
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => setMemberPhotoUrl("")}
                              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-colors"
                              title="Clear Photo"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 block">Biography / Description</label>
                    <textarea
                      required
                      rows={4}
                      value={memberDescription}
                      onChange={(e) => setMemberDescription(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Describe the member's professional background and focus areas."
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingMember(null);
                        setIsNewMember(false);
                      }}
                      className="flex-1 rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-bold hover:bg-white/10 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={teamSaving}
                      className="flex-1 rounded-xl bg-secondary py-3 text-sm font-bold text-white shadow-lg shadow-secondary/20 hover:bg-secondary/95 transition-all"
                    >
                      {teamSaving ? "Saving..." : "Save Profile"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
