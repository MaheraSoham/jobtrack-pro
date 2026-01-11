"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageWrapper from "@/app/components/PageWrapper";
import Toast from "@/app/components/Toast";

export default function AddApplicationPage() {
  const router = useRouter();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [showToast, setShowToast] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, role, status }),
    });

    setShowToast(true);
    setTimeout(() => router.push("/applications"), 1200);
  }

  return (
    <>
      <PageWrapper
        title="Add New Application"
        subtitle="Save and track a new job opportunity"
        image="https://illustrations.popsy.co/gray/add-task.svg"
      >
        <div className="max-w-xl bg-white dark:bg-slate-800 p-8 rounded-2xl shadow">
          <form onSubmit={handleSubmit}>
            <input
              className="w-full mb-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-700"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />

            <input
              className="w-full mb-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-700"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <select
              className="w-full mb-6 p-3 rounded-lg bg-slate-100 dark:bg-slate-700"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Save Application
            </button>
          </form>
        </div>
      </PageWrapper>

      <Toast message="Application added successfully ✅" show={showToast} />
    </>
  );
}
