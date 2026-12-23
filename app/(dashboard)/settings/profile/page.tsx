"use client";

import React, { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Lock,
  LogOut,
  Monitor,
  Phone,
  Smartphone,
  Trash2,
  User,
} from "lucide-react";

interface Session {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
  type: "desktop" | "mobile";
}

export default function SettingProfile() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<"idle" | "saved" | "error">("idle");
  const [sessions, setSessions] = useState<Session[]>([
    { id: "sess-1", device: "Chrome on Windows 11", location: "Kathmandu, Nepal", lastActive: "Active now", current: true, type: "desktop" },
    { id: "sess-2", device: "Safari on iPhone 15", location: "Bhaktapur, Nepal", lastActive: "2 hours ago", current: false, type: "mobile" },
  ]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      event.target.value = "";
      return;
    }
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleProfileSave = (event: React.FormEvent) => {
    event.preventDefault();
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 3000);
  };

  const handlePasswordUpdate = (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentPassword || newPassword !== confirmPassword || newPassword.length < 8) {
      setPasswordStatus("error");
      return;
    }
    setPasswordStatus("saved");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Profile &amp; Account</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your personal details, security credentials, and active device sessions.</p>
      </div>

      <form onSubmit={handleProfileSave} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Personal Information</h2>
        <div className="mt-5 flex items-center gap-5">
          <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-800 ring-2 ring-slate-200">
            {avatarPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarPreview} alt="Profile preview" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-slate-200">
                {fullName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
              <Camera className="h-3.5 w-3.5" /> Change Photo
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
            <p className="mt-1.5 text-xs text-slate-500">JPG, PNG or WebP. Max size 2MB.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <Field label="Full Name" icon={<User />}>
            <input id="fullName" required value={fullName} onChange={(event) => setFullName(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
          </Field>
          <Field label="Email Address">
            <input id="email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
          </Field>
          <Field label="Phone Number" icon={<Phone />}>
            <input id="phone" required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
          </Field>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {profileSaved && <span className="flex items-center gap-1.5 text-xs text-emerald-600"><CheckCircle2 className="h-4 w-4" />Changes saved</span>}
          <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">Save Profile</button>
        </div>
      </form>

      <form onSubmit={handlePasswordUpdate} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-slate-400" /><h2 className="text-base font-semibold text-slate-900">Change Password</h2></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <PasswordField label="Current Password" value={currentPassword} onChange={setCurrentPassword} />
          <PasswordField label="New Password" value={newPassword} onChange={setNewPassword} />
          <PasswordField label="Confirm New Password" value={confirmPassword} onChange={setConfirmPassword} />
        </div>
        {passwordStatus === "error" && <p className="mt-4 text-xs text-red-600">Passwords must match and be at least 8 characters.</p>}
        {passwordStatus === "saved" && <p className="mt-4 text-xs text-emerald-600">Password updated successfully.</p>}
        <div className="mt-5 flex justify-end">
          <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">Update Password</button>
        </div>
      </form>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Active Sessions</h2>
            <p className="mt-1 text-xs text-slate-500">Devices currently logged into your COD Shield account.</p>
          </div>
          {sessions.length > 1 && (
            <button type="button" onClick={() => setSessions((items) => items.filter((item) => item.current))} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <LogOut className="h-3.5 w-3.5" /> Log out other devices
            </button>
          )}
        </div>
        <div className="mt-5 divide-y divide-slate-100">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-2">{session.type === "desktop" ? <Monitor className="h-4 w-4 text-slate-500" /> : <Smartphone className="h-4 w-4 text-slate-500" />}</div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{session.device}{session.current && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">This device</span>}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{session.location} • {session.lastActive}</p>
                </div>
              </div>
              {!session.current && <button type="button" onClick={() => setSessions((items) => items.filter((item) => item.id !== session.id))} className="text-xs font-medium text-red-600 hover:underline">Revoke</button>}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-red-200 bg-white p-6 shadow-sm">
        <div className="flex gap-3">
          <Trash2 className="mt-0.5 h-5 w-5 text-red-500" />
          <div className="flex-1">
            <h2 className="text-base font-semibold text-slate-900">Delete or Deactivate Account</h2>
            <p className="mt-1 text-xs text-slate-500">Deactivating pauses order verification workflows. Deleting permanently removes your store data.</p>
            <button type="button" onClick={() => setShowDeleteConfirm((value) => !value)} className="mt-4 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-red-700">Manage Account Status</button>
            {showDeleteConfirm && (
              <div className="mt-4 flex flex-wrap gap-3 rounded-lg border border-slate-200 p-4">
                <button type="button" className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">Deactivate Temporarily</button>
                <button type="button" className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white">Delete Permanently</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-700">{label}</label>
      {icon ? <div className="relative [&>svg]:pointer-events-none [&>svg]:absolute [&>svg]:left-3 [&>svg]:top-2.5 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-slate-400">{icon}{children}</div> : children}
    </div>
  );
}

function PasswordField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-700">{label}</label>
      <input type="password" value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
    </div>
  );
}
