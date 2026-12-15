
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { io } from "next/cache";

import Sidebar from "@/app/components/Sidebar";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { verifySession } from "@/app/lib/auth";
import AIAssistant from "@/app/components/AIAssistant";

export default function PortalLayout({ children }) {
  return (
    <Suspense fallback={<div>Loading portal...</div>}>
      <ProtectedPortal>{children}</ProtectedPortal>
    </Suspense>
  );
}

async function ProtectedPortal({ children }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("kf_session")?.value;

  // Evaluate the current time at request time, not during prerendering.
  await io();

  if (!verifySession(session)) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

       <div className="flex flex-1 flex-col lg:flex-row">
        <Sidebar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-10 sm:px-8 lg:px-12">
        {children}
      </main>
      
            </div>


      <Footer />
      <AIAssistant />
    </div>
  );
}
