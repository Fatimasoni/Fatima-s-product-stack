import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-lg px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Design Hub</h1>
        <p className="text-xl text-gray-600 mb-8">
          Your creative workspace for design prototypes and tools
        </p>
        <Link
          href="/auth/signin"
          className="inline-block px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
