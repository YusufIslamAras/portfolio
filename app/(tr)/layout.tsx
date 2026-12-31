import SiteShell, { buildMetadata } from "../SiteShell";

export const metadata = buildMetadata("tr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="tr">{children}</SiteShell>;
}
