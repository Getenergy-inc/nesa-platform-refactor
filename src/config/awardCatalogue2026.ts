/** Presentation labels and existing route slugs. Nomination keys remain in their own registry. */
export const AWARD_TIERS = [
  {
    tier: 1,
    slug: "africa-education-icon",
    name: "Africa Education Icon",
    awards: [
      { slug: "africa-education-philanthropy-icon", name: "Education Philanthropy Icon" },
      { slug: "literary-new-curriculum-advocate-icon", name: "Literary and New Curriculum Advocate Icon" },
      { slug: "africa-technical-educator-icon", name: "Technical Educator Icon" },
    ],
  },
  {
    tier: 2,
    slug: "influencer-education-impact",
    name: "Influencers Education Impact",
    awards: [
      { slug: "social-media", name: "Social Media Influencers Supporting Education" },
      { slug: "sports", name: "Sports Icons Supporting Education" },
      { slug: "music", name: "Music Icons Supporting Education" },
    ],
  },
  {
    tier: 3,
    slug: "platinum",
    name: "Platinum Certificate",
    awards: [
      { slug: "library-nigeria", name: "Best Tertiary Institution Library - Nigeria" },
      { slug: "rd-nigeria", name: "Excellence in Research and Development for Education - Nigeria" },
      { slug: "christian-education-africa", name: "Excellence in Christian Education - Africa" },
      { slug: "islamic-education-africa", name: "Excellence in Islamic Education - Africa" },
      { slug: "political-leaders-nigeria", name: "Excellence in Political Leadership for Education - Nigeria" },
      { slug: "international-education", name: "Excellence in International Partnership for Education - Africa" },
      { slug: "diaspora-impact", name: "Excellence in Diaspora Educational Impact - International" },
    ],
  },
  {
    tier: 4,
    slug: "gold-blue-garnet",
    name: "Gold-Blue Garnet",
    awards: [
      { slug: "csr-education-africa", name: "Best CSR for Education - Africa" },
      { slug: "csr-education-nigeria", name: "Best CSR for Education - Nigeria" },
      { slug: "edutech-africa", name: "Best EduTech Innovation - Africa" },
      { slug: "media-advocacy-nigeria", name: "Best Media Organisation for Education Advocacy - Nigeria" },
      { slug: "ngo-education-nigeria", name: "Best NGO for Education Advancement - Nigeria" },
      { slug: "ngo-education-africa", name: "Best NGO for Education Advancement - Africa" },
      { slug: "stem-education-africa", name: "Best STEM Education Programme or Project - Africa" },
      { slug: "creative-arts-nigeria", name: "Best Creative Arts Contribution to Education - Nigeria" },
      { slug: "education-state-nigeria", name: "Best Education Policy and Implementation State - Nigeria" },
    ],
  },
] as const;

export const AWARD_TIER_PATHS = {
  1: "/awards/africa-education-icon",
  2: "/awards/influencers-education-impact",
  3: "/awards/platinum-certificate-categories",
  4: "/awards/blue-garnet-categories",
} as const;

export const INFLUENCER_FIELD_ALIASES: Readonly<Record<string, string>> = {
  "music": "music",
  "music-for-education": "music",
  "african-music-icons-supporting-education": "music",
  "sports": "sports",
  "sports-for-education": "sports",
  "african-sports-icons-supporting-education": "sports",
  "social-media": "social-media",
  "social-media-for-education": "social-media",
  "african-social-media-influencers": "social-media",
};
