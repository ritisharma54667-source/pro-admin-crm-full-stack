/**
 * FILE: src/utils/mockAnalytics.js
 * PURPOSE: Mock data for analytics page
 * REPLACE WITH: GET /api/analytics/*
 */

// Revenue by month (last 12 months)
export const revenueData = [
  { month: 'Jul 23', revenue: 142000, target: 130000, deals: 28 },
  { month: 'Aug 23', revenue: 168000, target: 150000, deals: 31 },
  { month: 'Sep 23', revenue: 155000, target: 160000, deals: 26 },
  { month: 'Oct 23', revenue: 195000, target: 170000, deals: 38 },
  { month: 'Nov 23', revenue: 182000, target: 180000, deals: 35 },
  { month: 'Dec 23', revenue: 210000, target: 190000, deals: 42 },
  { month: 'Jan 24', revenue: 198000, target: 200000, deals: 39 },
  { month: 'Feb 24', revenue: 225000, target: 210000, deals: 44 },
  { month: 'Mar 24', revenue: 241000, target: 220000, deals: 46 },
  { month: 'Apr 24', revenue: 255000, target: 230000, deals: 49 },
  { month: 'May 24', revenue: 268000, target: 240000, deals: 52 },
  { month: 'Jun 24', revenue: 284500, target: 260000, deals: 47 },
];

// Conversion funnel stages
export const funnelData = [
  { stage: 'Leads',        count: 1284, percent: 100, color: '#3B82F6' },
  { stage: 'Contacted',    count: 847,  percent: 66,  color: '#8B5CF6' },
  { stage: 'Qualified',    count: 423,  percent: 33,  color: '#F59E0B' },
  { stage: 'Proposal',     count: 198,  percent: 15,  color: '#06B6D4' },
  { stage: 'Negotiation',  count: 94,   percent: 7,   color: '#F97316' },
  { stage: 'Won',          count: 47,   percent: 3.7, color: '#22C55E' },
];

// Lead source breakdown (detailed)
export const sourceData = [
  { source: 'Email Campaign', leads: 398, won: 18, revenue: 92400, convRate: 4.5, color: '#3B82F6' },
  { source: 'Social Media',   leads: 282, won: 11, revenue: 58300, convRate: 3.9, color: '#8B5CF6' },
  { source: 'Referral',       leads: 231, won: 22, revenue: 143800, convRate: 9.5, color: '#22C55E' },
  { source: 'Website',        leads: 180, won: 9,  revenue: 47200, convRate: 5.0, color: '#F59E0B' },
  { source: 'Phone Call',     leads: 116, won: 7,  revenue: 38900, convRate: 6.0, color: '#EF4444' },
  { source: 'Trade Show',     leads: 77,  won: 4,  revenue: 29500, convRate: 5.2, color: '#06B6D4' },
];

// Sales rep performance
export const repData = [
  { name: 'Sarah Johnson', avatar: 'SJ', leads: 42, deals: 18, revenue: 98400,  quota: 100000, convRate: 42.9 },
  { name: 'Mike Chen',     avatar: 'MC', leads: 38, deals: 15, revenue: 87200,  quota: 90000,  convRate: 39.5 },
  { name: 'Aditya Roy',    avatar: 'AR', leads: 35, deals: 11, revenue: 64500,  quota: 75000,  convRate: 31.4 },
  { name: 'Priya Nair',    avatar: 'PN', leads: 29, deals: 9,  revenue: 52300,  quota: 60000,  convRate: 31.0 },
];

// Summary KPIs for analytics page
export const analyticsKPIs = [
  { label: 'Total Revenue',    value: '$2.52M', change: +18.4, positive: true  },
  { label: 'Avg Deal Size',    value: '$42.8K', change: +6.2,  positive: true  },
  { label: 'Win Rate',         value: '24.8%',  change: -1.3,  positive: false },
  { label: 'Sales Cycle',      value: '28 days',change: -3.1,  positive: true  },
  { label: 'Total Leads',      value: '1,284',  change: +12.5, positive: true  },
  { label: 'Revenue / Lead',   value: '$1,963', change: +5.8,  positive: true  },
];
