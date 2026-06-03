import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminSession } from "@/lib/auth";

export const metadata = {
  title: "Admin Login"
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.14),transparent_28%),linear-gradient(180deg,#0B0B0B,#141414)] px-6 py-12">
      <div className="glass-card gold-ring w-full max-w-md rounded-[36px] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-gold">DreamMedia Admin</p>
        <h1 className="mt-4 font-serif text-4xl text-white">Secure Studio Access</h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          Review script submissions, update project statuses, and add internal notes for development conversations.
        </p>
        <div className="mt-8">
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}
