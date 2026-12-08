import { HomeLayout } from "fumadocs-ui/layouts/home";
import { SiteHeader } from "@/components/home/site-header";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  const options = baseOptions();
  return (
    <HomeLayout {...options} slots={{ ...options.slots, header: SiteHeader }}>
      {children}
    </HomeLayout>
  );
}
