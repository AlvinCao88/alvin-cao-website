import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ac-alvin-cao", icon: FaLinkedin },
  { name: "GitHub", href: "https://www.github.com/AlvinCao88", icon: FaGithub },
  { name: "Instagram", href: "https://www.instagram.com/alvin_sp974/", icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
        <p className="text-muted">© {new Date().getFullYear()} Alvin Cao</p>
        <div className="flex gap-6">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-2xl hover:text-primary"
            >
              <Icon aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
