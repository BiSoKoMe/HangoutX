import Link from 'next/link';

const navLinks = [
  { href: '/explore', label: 'Explore' },
  { href: '/explore', label: 'Favorite' },
  { href: '/explore', label: 'Order' },
  { href: '/profile', label: 'Profile' },
  { href: '/admin', label: 'Admin' },
];

export const PrimaryNav = () => (
  <nav className="hidden items-center gap-8 text-sm font-light text-black md:flex">
    {navLinks.map((link) => (
      <Link
        key={link.href + link.label}
        href={link.href}
        className="transition-opacity duration-300 hover:opacity-70"
      >
        {link.label}
      </Link>
    ))}
  </nav>
);
