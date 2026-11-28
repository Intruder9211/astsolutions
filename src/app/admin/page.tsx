import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminLoginClient from "@/components/admin/AdminLoginClient";

export const metadata = {
  title: "Admin Login | AST Solutions",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/dashboard");
  }
  return <AdminLoginClient />;
}
