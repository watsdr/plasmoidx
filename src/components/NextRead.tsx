import Link from "next/link";

type Props = {
  href: string;
  title: string;
  note?: string;
  className?: string;
};

/** Quiet end-of-page continuation. No motion. */
export default function NextRead({ href, title, note, className = "" }: Props) {
  return (
    <nav aria-label="Next read" className={`next-read ${className}`.trim()}>
      <p className="text-sm font-medium text-mist-50">Next read</p>
      <p className="mt-2 text-lg font-medium leading-snug tracking-tight">
        <Link href={href} className="link-aurora">
          {title}
        </Link>
      </p>
      {note ? (
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist-300">{note}</p>
      ) : null}
    </nav>
  );
}
