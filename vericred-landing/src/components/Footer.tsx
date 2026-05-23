export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} VeriCred. Built for transparent digital credentials.
    </footer>
  );
}
