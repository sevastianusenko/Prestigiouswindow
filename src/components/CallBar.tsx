import Link from "next/link";
import { site } from "@/lib/site";

// Phones and tablets only: the two actions that matter stay in reach on every
// page. Desktop has both in the header. The footer leaves room for the bar.
export function CallBar() {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] print:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-[1.35fr_1fr] gap-2.5">
        <a
          href={site.phoneHref}
          className="flex h-12 items-center justify-center whitespace-nowrap rounded-full border-2 border-ink px-2 text-[15px] font-semibold text-ink"
        >
          Call {site.phoneDisplay}
        </a>
        <Link
          href="/contact#estimate"
          className="flex h-12 items-center justify-center whitespace-nowrap rounded-full border-2 border-ink bg-ink px-2 text-[15px] font-semibold text-white"
        >
          Free Estimate
        </Link>
      </div>
    </div>
  );
}
