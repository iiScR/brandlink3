"use client";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-[#1a1a1a]">
      <div className="container-custom py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <div>
            <a href="#" className="font-display text-2xl font-medium tracking-tight text-white">
              BrandLink
            </a>
            <p className="text-[#999999] text-sm mt-2">
              Premium digital experiences that convert.
            </p>
          </div>

          <nav className="flex flex-wrap gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#999999] text-sm hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-[#999999] text-sm hover:text-white transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row justify-between gap-4 text-[#999999] text-xs">
          <p>© {new Date().getFullYear()} BrandLink. All rights reserved.</p>
          <p>
            Crafted with care in the editorial canvas tradition.
          </p>
        </div>
      </div>
    </footer>
  );
}
