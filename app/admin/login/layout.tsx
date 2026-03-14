// Login page has its own isolated layout — no sidebar, no header
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
