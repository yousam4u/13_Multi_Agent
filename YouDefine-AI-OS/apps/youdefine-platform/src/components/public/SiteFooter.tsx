import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.fullName}. {siteConfig.slogan}
        </p>
        <div className="flex gap-4">
          <a href={siteConfig.links.youtube} target="_blank" rel="noreferrer">YouTube</a>
          <a href={siteConfig.links.blog} target="_blank" rel="noreferrer">Blog</a>
          <a href={`mailto:${siteConfig.contactEmail}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
