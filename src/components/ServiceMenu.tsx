import Link from "next/link";
import { PARENT_LABEL, getCategoriesFor, type ServiceParent } from "@/lib/services";

const order: Record<"windows" | "doors" | "both", ServiceParent[]> = {
  windows: ["windows/repair", "windows/replacement", "doors/repair", "doors/replacement"],
  doors: ["doors/repair", "doors/replacement", "windows/repair", "windows/replacement"],
  both: ["windows/replacement", "windows/repair", "doors/replacement", "doors/repair"],
};

// The four service groups with every narrow job under each one as a link.
// Town and county pages use it, so a visitor in a town page can go straight
// to the page for the job they actually have.
export function ServiceMenu({ focus = "both" }: { focus?: "windows" | "doors" | "both" }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {order[focus].map((parent) => (
        <div key={parent} className="rounded-lg border border-line bg-paper p-6">
          <Link
            href={`/${parent}`}
            className="font-display text-lg font-semibold hover:text-gold transition-colors"
          >
            {PARENT_LABEL[parent]} →
          </Link>
          <ul className="mt-4 space-y-2 text-sm">
            {getCategoriesFor(parent).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/${parent}/${c.slug}`}
                  className="text-ink/75 underline decoration-line underline-offset-4 hover:text-gold"
                >
                  {c.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
