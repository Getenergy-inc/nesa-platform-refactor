import { Navigate, useParams } from "react-router-dom";
import { AWARD_TIER_PAGES } from "@/config/awardDirectory2026";
import { getTierCluster, type TierSubpage } from "@/config/awards/tierCluster";
import { TierClusterLayout } from "@/components/awards/cluster/TierClusterLayout";
import {
  TierNomineesSection,
  TierNominateSection,
} from "@/components/awards/cluster/sections";

type Sub = Exclude<TierSubpage, "overview">;

const RENDERERS: Record<"nominees" | "nominate", (props: { tier: ReturnType<typeof getTierCluster> }) => JSX.Element> = {
  nominees: ({ tier }) => <TierNomineesSection tier={tier!} />,
  nominate: ({ tier }) => <TierNominateSection tier={tier!} />,
};

const PUBLIC_TIER_PAGES: Record<string, string> = {
  "africa-education-icon": AWARD_TIER_PAGES[1].href,
  "influencer-education-impact": AWARD_TIER_PAGES[2].href,
  "platinum-recognition": AWARD_TIER_PAGES[3].href,
  "gold-blue-garnet": AWARD_TIER_PAGES[4].href,
};

interface Props {
  subpage: Sub;
}

export default function TierClusterPage({ subpage }: Props) {
  const { tier: tierSlug } = useParams<{ tier: string }>();
  const tier = getTierCluster(tierSlug);

  if (!tier) return <Navigate to="/awards" replace />;

  if (subpage === "about" || subpage === "criteria") {
    return <Navigate to={PUBLIC_TIER_PAGES[tier.slug] ?? "/awards"} replace />;
  }

  const Renderer = RENDERERS[subpage];
  return (
    <TierClusterLayout tier={tier} subpage={subpage}>
      <Renderer tier={tier} />
    </TierClusterLayout>
  );
}
