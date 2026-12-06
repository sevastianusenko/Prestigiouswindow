"use client";

import { startTransition, useActionState, useEffect, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { submitQuote, type QuoteState } from "@/lib/quote-action";
import { track } from "@/lib/track";

const initialState: QuoteState = { status: "idle" };

const labelClass = "font-sans text-xs tracking-wide uppercase text-ink/60";
const inputClass =
  "mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm focus:border-gold outline-none";

const services = [
  "Window replacement",
  "Window repair",
  "Door replacement",
  "Door repair",
  "Windows & doors",
];
const scopes = ["1", "2 to 5", "6 to 10", "More than 10", "Whole house"];
const callTimes = ["Morning", "Afternoon", "Evening"];

const MAX_PHOTOS = 4;
// The whole request has to fit the host's body limit, so every photo is
// shrunk in the browser before it is sent.
const PHOTO_BUDGET = 700 * 1024;

async function compressPhoto(file: File): Promise<Blob | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    // Normal photos fit on the first pass. Very busy ones step down in size.
    for (const edge of [1600, 1200, 800]) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.75, 0.55, 0.35]) {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", quality),
        );
        if (blob && blob.size <= PHOTO_BUDGET) return blob;
      }
    }
    return null;
  } catch {
    // A format the browser cannot decode (some HEIC files, for example).
    return null;
  }
}

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);
  const pathname = usePathname();
  const [preparing, setPreparing] = useState(false);
  const [photoNote, setPhotoNote] = useState("");

  useEffect(() => {
    if (state.status === "sent") track("quote_submit", { page: pathname });
  }, [state.status, pathname]);

  // Submitting through onSubmit instead of <form action> keeps what the visitor
  // typed if the send fails — React resets the form after an action otherwise.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const picked = data
      .getAll("photos")
      .filter((p): p is File => p instanceof File && p.size > 0)
      .slice(0, MAX_PHOTOS);
    data.delete("photos");
    if (picked.length) {
      setPreparing(true);
      const shrunk = await Promise.all(picked.map(compressPhoto));
      shrunk.forEach((blob, i) => {
        if (blob) data.append("photos", blob, `photo-${i + 1}.jpg`);
      });
      setPreparing(false);
    }
    startTransition(() => formAction(data));
  }

  function handlePhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const count = e.currentTarget.files?.length ?? 0;
    if (count === 0) setPhotoNote("");
    else if (count > MAX_PHOTOS) setPhotoNote(`Only the first ${MAX_PHOTOS} photos will be sent.`);
    else setPhotoNote(`${count} photo${count === 1 ? "" : "s"} attached.`);
  }

  const busy = pending || preparing;

  if (state.status === "sent") {
    return (
      <div className="rounded-lg border border-line p-8 bg-fog">
        <p className="font-display text-xl text-ink">Request received.</p>
        <p className="mt-2 text-sm text-ink/70">
          We&apos;ll call you back within one business day. For anything urgent, call{" "}
          <a href={site.phoneHref} className="text-gold underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-line p-6 sm:p-8 bg-fog space-y-5">
      <input type="hidden" name="page" value={pathname} />
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="font-sans text-xs tracking-wide uppercase text-ink/60">
            Name
          </span>
          <input
            required
            name="name"
            type="text"
            className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm focus:border-gold outline-none"
          />
        </label>
        <label className="block">
          <span className="font-sans text-xs tracking-wide uppercase text-ink/60">
            Phone
          </span>
          <input
            required
            name="phone"
            type="tel"
            className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm focus:border-gold outline-none"
          />
        </label>
      </div>
      {compact ? (
        <label className="block">
          <span className={labelClass}>Town</span>
          <input
            name="town"
            type="text"
            placeholder="East Earl, New Holland, Terre Hill…"
            className={inputClass}
          />
        </label>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>
                Email <span className="normal-case tracking-normal text-ink/60">(optional)</span>
              </span>
              <input name="email" type="email" autoComplete="email" className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Town</span>
              <input
                name="town"
                type="text"
                placeholder="East Earl, New Holland…"
                className={inputClass}
              />
            </label>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            <label className="block">
              <span className={labelClass}>Service</span>
              <select name="service" defaultValue="" className={inputClass}>
                <option value="">Not sure yet</option>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>How many?</span>
              <select name="scope" defaultValue="" className={inputClass}>
                <option value="">Select</option>
                {scopes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Best time to call</span>
              <select name="callTime" defaultValue="" className={inputClass}>
                <option value="">Anytime</option>
                {callTimes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
        </>
      )}
      {!compact && (
        <label className="block">
          <span className="font-sans text-xs tracking-wide uppercase text-ink/60">
            What needs doing?
          </span>
          <textarea
            name="message"
            rows={3}
            placeholder="A few windows, a full replacement, a door that won't latch. Whatever it is, tell us here."
            className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm focus:border-gold outline-none resize-none"
          />
        </label>
      )}
      <label className="block">
        <span className={labelClass}>
          Photos <span className="normal-case tracking-normal text-ink/60">(optional, up to {MAX_PHOTOS})</span>
        </span>
        <input
          name="photos"
          type="file"
          accept="image/*"
          multiple
          onChange={handlePhotos}
          className="mt-1.5 block w-full text-sm text-ink/70 file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-white hover:file:bg-gold hover:file:text-ink file:cursor-pointer"
        />
        <span className="mt-1.5 block text-xs text-ink/60" aria-live="polite">
          {photoNote || "A photo of the window or door helps us give you a real answer faster."}
        </span>
      </label>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-ink text-white px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-gold hover:text-ink transition-colors disabled:opacity-60 disabled:pointer-events-none"
      >
        {busy ? "Sending…" : "Request a Free Estimate"}
      </button>
      <p className="text-xs text-ink/60">
        No pressure, no obligation. Or call {site.phoneDisplay} directly.
      </p>
    </form>
  );
}
