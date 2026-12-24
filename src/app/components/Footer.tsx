import Logo from "@/themes/Logo";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ground text-gray-400">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm">
      <Logo className="h-9 w-auto" />
      <p>
        &copy; {new Date().getFullYear()} Divyansh Prakash Sharma. Made in
        India.
      </p>
    </div>
  </footer>
);

export default Footer;
