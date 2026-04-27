// Minimal layout for the public preview and editor routes. Strips dashboard
// chrome — the root layout still provides <html>/<body>.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex min-h-screen flex-col">{children}</div>;
}
