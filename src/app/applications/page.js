"use client";

import { useEffect, useState } from "react";
import PageWrapper from "@/app/components/PageWrapper";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("/api/applications")
      .then((res) => res.json())
      .then((data) => setApplications(data));
  }, []);

  return (
    <PageWrapper
      title="My Applications"
      subtitle="Track all your job applications in one place"
      image="https://illustrations.popsy.co/gray/online-resume.svg"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow overflow-hidden">

        <div className="flex justify-between items-center p-6">
          <p className="text-slate-600 dark:text-slate-300">
            Total: {applications.length}
          </p>

          <a
            href="/applications/add"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ➕ Add Job
          </a>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-700">
            <tr>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr
                key={app.id}
                className="border-t hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700 transition"
              >
                <td className="p-4 font-medium">{app.company}</td>
                <td className="p-4">{app.role}</td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs">
                    {app.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </PageWrapper>
  );
}
