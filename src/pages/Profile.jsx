import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { updateProfile, changePassword } from "../api/auth";

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [profileForm, setProfileForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [profileMsg, setProfileMsg] = useState("");
  const [profileErr, setProfileErr] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState("");
  const [pwErr, setPwErr] = useState("");
  const [savingPw, setSavingPw] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg("");
    setProfileErr("");
    setSavingProfile(true);
    try {
      await updateProfile(profileForm);
      await refreshUser();
      setProfileMsg("Profile updated.");
    } catch (err) {
      setProfileErr(err.response?.data?.message || "Couldn't update your profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    setPwMsg("");
    setPwErr("");
    setSavingPw(true);
    try {
      await changePassword(pwForm);
      setPwMsg("Password changed.");
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setPwErr(err.response?.data?.message || "Couldn't change your password.");
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl tracking-tight text-chalk md:text-5xl"
      >
        Your profile
      </motion.h1>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={handleProfileSubmit}
        className="mt-8 rounded-xl border border-line bg-concrete p-6"
      >
        <h2 className="font-display text-2xl tracking-tight text-chalk">Basic details</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Email
            </label>
            <input
              disabled
              value={user?.email || ""}
              className="w-full cursor-not-allowed rounded-md border border-line bg-concrete2/50 px-4 py-2.5 text-chalkdim"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Full name
            </label>
            <input
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Phone
            </label>
            <input
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>

          {profileMsg && <p className="text-sm text-go">{profileMsg}</p>}
          {profileErr && <p className="text-sm text-stop">{profileErr}</p>}

          <button
            type="submit"
            disabled={savingProfile}
            className="rounded-md bg-signal px-6 py-2.5 font-bold text-asphalt transition hover:brightness-95 disabled:opacity-60"
          >
            {savingProfile ? "Saving..." : "Save changes"}
          </button>
        </div>
      </motion.form>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={handlePwSubmit}
        className="mt-6 rounded-xl border border-line bg-concrete p-6"
      >
        <h2 className="font-display text-2xl tracking-tight text-chalk">Change password</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              Current password
            </label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-chalkdim">
              New password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              className="w-full rounded-md border border-line bg-concrete2 px-4 py-2.5 text-chalk outline-none focus:border-signal"
            />
          </div>

          {pwMsg && <p className="text-sm text-go">{pwMsg}</p>}
          {pwErr && <p className="text-sm text-stop">{pwErr}</p>}

          <button
            type="submit"
            disabled={savingPw}
            className="rounded-md border border-line px-6 py-2.5 font-semibold text-chalk transition hover:border-chalk disabled:opacity-60"
          >
            {savingPw ? "Updating..." : "Update password"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
