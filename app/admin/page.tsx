import type { Metadata } from "next";
import { AdminConsole } from "@/components/admin/AdminConsole";

export const metadata: Metadata = {
  title: "Console admin",
  description: "Console d'administration WeCap's.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:pt-32">
      <AdminConsole />
    </div>
  );
}
