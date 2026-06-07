import Link from "next/link";
import { UserButton, SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { Vault, PenLine, LayoutGrid, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight hover:text-blue-400 transition-colors">
          <Vault className="w-6 h-6 text-blue-500" />
          <span>EssayVault</span>
        </Link>
        
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="flex items-center gap-1.5 hover:text-zinc-400 transition-colors">
            <LayoutGrid className="w-4 h-4" />
            <span>Feed</span>
          </Link>
          <SignedIn>
            <Link href="/write" className="flex items-center gap-1.5 hover:text-zinc-400 transition-colors">
              <PenLine className="w-4 h-4" />
              <span>Write</span>
            </Link>
            <Link href="/profile" className="flex items-center gap-1.5 hover:text-zinc-400 transition-colors">
              <UserCircle className="w-4 h-4" />
              <span>Profile</span>
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full transition-all">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </nav>
  );
}
