import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/introduction',
        'getting-started/why',
        'getting-started/features',
        'getting-started/history',
        'getting-started/regenesis',
        'getting-started/roadmap',
        'getting-started/tokenomics',
      ],
    },
    {
      type: 'category',
      label: 'Lessons Learned',
      items: [
        'lessons-learned/community-moderation',
        'lessons-learned/index-event-log',
        'lessons-learned/prevent-debasement',
      ],
    },
    {
      type: 'category',
      label: 'Proposals',
      items: [
        'proposals/pallet-content',
        'proposals/kusama-forum-mvp',
      ],
    },
  ],
};

export default sidebars;
