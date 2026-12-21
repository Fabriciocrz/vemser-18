import Link from "next/link";

export interface MenuLinkProps {
  href: string;
  label: string;
}

export default function MenuLink({ href, label }: MenuLinkProps) {
  return (
    <Link href={href} className="rounded px-3 py-2 text-slate-100 hover:bg-slate-700">
      {label}
    </Link>
  );
}