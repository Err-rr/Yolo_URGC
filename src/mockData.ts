import { Proposal, Metrics } from './types';

export const mockMetrics: Metrics = {
  hmScore: 0.847,
  tempDrop: 3.2,
  costEstimate: 2.4,
};

export const mockProposals: Proposal[] = [
  {
    id: 'prop-001',
    location: 'Sector 14 Corridor',
    author: 'UrbanPlanner_7821',
    summary: 'Proposed planting of Azadirachta indica to reduce local temp by 2.4°C',
    imageUrl: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800',
    dystopianImageUrl: 'https://images.pexels.com/photos/2157802/pexels-photo-2157802.jpeg?auto=compress&cs=tinysrgb&w=800',
    tempReduction: 2.4,
    netApproval: 127,
    userVote: null,
    replies: [
      {
        id: 'rep-001',
        author: 'EnviroEngineer_4532',
        content: 'The thermal modeling appears sound. Have we considered irrigation requirements during initial establishment phase?',
        timestamp: '2h ago',
      },
      {
        id: 'rep-002',
        author: 'CivicOversight_9012',
        content: 'Maintenance cost projections should include 10-year lifecycle analysis.',
        timestamp: '1h ago',
      },
    ],
  },
  {
    id: 'prop-002',
    location: 'Central Business District - Block 7',
    author: 'GreenArchitect_3341',
    summary: 'Green roof implementation on municipal buildings with Sedum species coverage to achieve 1.8°C ambient reduction',
    imageUrl: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800',
    dystopianImageUrl: 'https://images.pexels.com/photos/3617500/pexels-photo-3617500.jpeg?auto=compress&cs=tinysrgb&w=800',
    tempReduction: 1.8,
    netApproval: 89,
    userVote: null,
    replies: [
      {
        id: 'rep-003',
        author: 'StructuralEng_2190',
        content: 'Load-bearing capacity assessment required before implementation.',
        timestamp: '3h ago',
      },
    ],
  },
  {
    id: 'prop-003',
    location: 'Riverside Industrial Zone',
    author: 'ClimateAnalyst_6754',
    summary: 'Riparian buffer restoration with native species to create cooling corridor and improve air quality by 34%',
    imageUrl: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800',
    dystopianImageUrl: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    tempReduction: 3.1,
    netApproval: 203,
    userVote: null,
    replies: [],
  },
];
