import Image from "next/image";
import Link from "next/link";
import { Divider, Eyebrow, SectionHeading } from "@/components/ui/Type";
import { ButtonLink } from "@/components/ui/Button";
import { formatPostDate, getPost, getRelatedPosts, type BlogPost } from "@/lib/blog";
import { serviceCategories } from "@/lib/services";

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-lg border border-line bg-paper overflow-hidden hover:border-gold transition-colors"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.heroImage}
          alt={post.heroAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <div className="font-sans text-xs text-ink/45">{formatPostDate(post.date)}</div>
        <h3 className="mt-2 font-display text-base font-semibold leading-snug">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

export function PostFooterNav({ currentSlug }: { currentSlug: string }) {
  const others = getRelatedPosts(currentSlug);
  const covered = (getPost(currentSlug)?.services ?? [])
    .map((path) => serviceCategories.find((c) => `${c.parent}/${c.slug}` === path))
    .filter((c) => c !== undefined);

  return (
    <>
      {covered.length > 0 && (
        <>
          <Divider className="max-w-7xl mx-auto" />
          <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
            <Eyebrow>The work behind this guide</Eyebrow>
            <SectionHeading as="h2" className="text-xl sm:text-2xl max-w-2xl">
              If this is what your house needs, here is how we handle it
            </SectionHeading>
            <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {covered.map((c) => (
                <li key={`${c.parent}/${c.slug}`}>
                  <Link
                    href={`/${c.parent}/${c.slug}`}
                    className="group block h-full rounded-lg border border-line bg-paper p-6 hover:border-gold transition-colors"
                  >
                    <span className="font-display text-lg font-semibold leading-snug group-hover:text-gold transition-colors">
                      {c.h1}
                    </span>
                    <p className="mt-2 text-sm text-ink/65">{c.cardDetail}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
      <Divider className="max-w-7xl mx-auto" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <Eyebrow>Keep reading</Eyebrow>
        <SectionHeading as="h2" className="text-xl sm:text-2xl mb-8">
          More from the blog
        </SectionHeading>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/contact">Get a Free Estimate</ButtonLink>
          <ButtonLink href="/blog" variant="ghost-dark">
            See all posts
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
