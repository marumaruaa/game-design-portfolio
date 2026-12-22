export type Media = { type: 'image' | 'video' | 'youtube'; src: string; alt: string; caption?: string; poster?: string };
export type Section = { id: string; title: string; subtitle: string; text: string; items?: string[]; groups?: { title: string; items: string[] }[]; media?: Media; images?: Media[]; visible?: boolean };
export type Project = { slug: string; title: string; subtitle: string; genre: string; engine: string; platform: string; status: string; year: string; period: string; team: string; role: string; description: string; featured?: boolean; visible?: boolean; mediaComingSoon?: boolean; screenshots?: { src: string; alt: string }[]; thumbnail?: string; youtube?: string; cover?: Media; trailer?: Media; steam: string; appStore?: string; github?: string; sections: Section[]; gallery: Media[]; otherContributions?: string[]; teamContributions: string[]; myContributions: string[] };
export type CaseStudy = { id: string; projectSlug: string; title: string; visible?: boolean; steps: { title: string; text: string }[]; media?: Media; before?: Media; after?: Media };




