import { navigation } from "@/data/navigation";
import { NavLink } from "@/components/layout/NavLink";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white md:relative">
      <div className="container-page flex h-24 items-center justify-between md:h-auto md:py-16">
        <Logo tone="dark" eager />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-10.5">
            {navigation.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="nav-underline block text-nav text-dark-grey uppercase"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
