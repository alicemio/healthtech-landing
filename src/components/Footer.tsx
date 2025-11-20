import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 bg-[#0173994D]">
      <div className="container-px mx-auto max-w-content py-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 text-sm">
          <div className="space-y-3">
            <div className="text-base font-semibold">AG Health Pro</div>
            <p className="text-muted max-w-[36ch]">
              Digital health platform for clinics and patients.
            </p>
          </div>
          <div className="grid gap-2 md:text-right">
            <div className="font-medium">Company</div>
            <Link href="#" className="text-muted hover:text-foreground">About</Link>
            <Link href="#" className="text-muted hover:text-foreground">Careers</Link>
            <Link href="#" className="text-muted hover:text-foreground">Contact</Link>
          </div>
        </div>
        <div className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-between text-xs text-muted">
          <p>© {new Date().getFullYear()} AG Health Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}




