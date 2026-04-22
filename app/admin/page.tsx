import { getServerSession } from "next-auth";

import { AdminConsole } from "@/components/admin-console";
import { AdminLoginForm } from "@/components/admin-login-form";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  return (
    <section className="bg-mesh-light py-16">
      <div className="container">{session ? <AdminConsole /> : <AdminLoginForm />}</div>
    </section>
  );
}
