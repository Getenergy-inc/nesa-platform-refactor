import { LeanHero, LeanSection, LeanCtas, type LeanCta } from "@/components/lean/LeanPage";
import { NO_AUTHORISED_RECORDS, PROGRAMME } from "@/config/programme";
import { EMPTY_DIRECTORY_NOTICE } from "@/config/publicSiteNotices";

export function PublicInformationPage({ path, title, description, children, links }: {
  path: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  links?: LeanCta[];
}) {
  return (
    <>
      <LeanHero path={path} title={title} seoTitle={`${title} | ${PROGRAMME.name}`} description={description ?? title}>
        {description && <p>{description}</p>}
        {links && <LeanCtas ctas={links} />}
      </LeanHero>
      {children}
    </>
  );
}

export function EmptyPublicDirectory() {
  return <p>{NO_AUTHORISED_RECORDS} {EMPTY_DIRECTORY_NOTICE}</p>;
}
