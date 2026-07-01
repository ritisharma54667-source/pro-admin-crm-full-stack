export const mockKPIs = [
  { id:'leads',      label:'Total Leads',     displayValue:'1,284',  icon:'Users',      color:'blue',   trend:{ value:12.5, positive:true,  label:'vs last month' } },
  { id:'deals',      label:'Open Deals',      displayValue:'47',     icon:'TrendingUp', color:'purple', trend:{ value:8.2,  positive:true,  label:'vs last month' } },
  { id:'revenue',    label:'Revenue (MTD)',   displayValue:'$284.5K',icon:'DollarSign', color:'green',  trend:{ value:23.1, positive:true,  label:'vs last month' } },
  { id:'conversion', label:'Conversion Rate', displayValue:'24.8%',  icon:'BarChart3',  color:'amber',  trend:{ value:3.4,  positive:false, label:'vs last month' } },
  { id:'followups',  label:'Follow-ups Due',  displayValue:'18',     icon:'Bell',       color:'red',    trend:{ value:5,    positive:false, label:'need attention' } },
];
export const mockSalesTrend = [
  {month:'Jul',revenue:142000,leads:890,deals:28},{month:'Aug',revenue:168000,leads:920,deals:31},
  {month:'Sep',revenue:155000,leads:870,deals:26},{month:'Oct',revenue:195000,leads:1050,deals:38},
  {month:'Nov',revenue:182000,leads:980,deals:35},{month:'Dec',revenue:210000,leads:1120,deals:42},
  {month:'Jan',revenue:198000,leads:1080,deals:39},{month:'Feb',revenue:225000,leads:1150,deals:44},
  {month:'Mar',revenue:241000,leads:1190,deals:46},{month:'Apr',revenue:255000,leads:1220,deals:49},
  {month:'May',revenue:268000,leads:1260,deals:52},{month:'Jun',revenue:284500,leads:1284,deals:47},
];
export const mockLeadSources = [
  {name:'Email Campaign',value:31,count:398,color:'#3B82F6'},{name:'Social Media',value:22,count:282,color:'#8B5CF6'},
  {name:'Referral',value:18,count:231,color:'#22C55E'},{name:'Website',value:14,count:180,color:'#F59E0B'},
  {name:'Phone Call',value:9,count:116,color:'#EF4444'},{name:'Trade Show',value:6,count:77,color:'#06B6D4'},
];
export const mockActivities = [
  {id:1,icon:'UserPlus',  color:'blue',  message:'New lead added',      detail:'Arjun Sharma — TechStartup Inc.',     time:new Date(Date.now()-5*60000),      user:'Sarah Johnson'},
  {id:2,icon:'Trophy',    color:'green', message:'Deal closed — Won!',  detail:'Enterprise package — $45,000',        time:new Date(Date.now()-22*60000),     user:'Mike Chen'},
  {id:3,icon:'CheckCircle',color:'green',message:'Task completed',      detail:'Follow-up call with Priya Patel',     time:new Date(Date.now()-45*60000),     user:'You'},
  {id:4,icon:'Star',      color:'amber', message:'Lead qualified',      detail:'Raj Mehta marked as Qualified',       time:new Date(Date.now()-2*3600000),    user:'Aditya Roy'},
  {id:5,icon:'FileText',  color:'purple',message:'Note added',          detail:'Call notes for GlobalTech Ltd.',      time:new Date(Date.now()-3*3600000),    user:'Sarah Johnson'},
  {id:6,icon:'Briefcase', color:'blue',  message:'New deal created',    detail:'SMB package for CloudWave — $12K',   time:new Date(Date.now()-5*3600000),    user:'Mike Chen'},
];
export const mockDashTasks = [
  {id:1,title:'Follow-up call with Raj Mehta',dueDate:new Date(Date.now()+1*3600000),priority:'High',  owner:'You',          relatedTo:'FinanceHub',completed:false,overdue:false},
  {id:2,title:'Send proposal to NovaCorp',    dueDate:new Date(Date.now()+3*3600000),priority:'High',  owner:'Sarah Johnson',relatedTo:'NovaCorp',  completed:false,overdue:false},
  {id:3,title:'Review Q2 pipeline',          dueDate:new Date(Date.now()-2*3600000),priority:'Medium',owner:'You',          relatedTo:'Internal',  completed:false,overdue:true},
  {id:4,title:'Update notes for GlobalTech', dueDate:new Date(Date.now()+24*3600000),priority:'Low',  owner:'Aditya Roy',   relatedTo:'GlobalTech',completed:false,overdue:false},
];
export const mockPipelineSummary = [
  {stage:'Lead',count:4,value:0},{stage:'Proposal',count:3,value:151000},
  {stage:'Negotiation',count:3,value:198000},{stage:'Close',count:2,value:67000},
];
