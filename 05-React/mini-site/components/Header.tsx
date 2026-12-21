import MenuLink, { type MenuLinkProps } from "./MenuLink";

const itensMenu: MenuLinkProps[] = [
  { href: "/", label: "Início" },
  { href: "/transpilacao", label: "Transpilação" },
  { href: "/react-vite", label: "React com Vite" },
  { href: "/nextjs", label: "Next.js" },
];

export default function Header() {
  return (
    <header className="bg-slate-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-semibold text-white">Mini site React</p>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-2">
            {itensMenu.map((item) => (
              <li key={item.href}>
                <MenuLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}