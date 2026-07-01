export const PIPELINE_STAGES = [
  {id:'Lead',        label:'Lead',        color:'#3B82F6',bgColor:'bg-blue-accent/10',      borderColor:'border-blue-accent/30',      textColor:'text-blue-accent'},
  {id:'Proposal',    label:'Proposal',    color:'#8B5CF6',bgColor:'bg-purple-highlight/10', borderColor:'border-purple-highlight/30', textColor:'text-purple-highlight'},
  {id:'Negotiation', label:'Negotiation', color:'#F59E0B',bgColor:'bg-amber-warning/10',    borderColor:'border-amber-warning/30',    textColor:'text-amber-warning'},
  {id:'Close',       label:'Close',       color:'#22C55E',bgColor:'bg-green-success/10',    borderColor:'border-green-success/30',    textColor:'text-green-success'},
];
export const mockDeals = [
  {id:1, title:'Enterprise CRM Package', company:'GlobalTech Ltd.',   contact:'Raj Mehta',    value:92000,probability:80,stage:'Negotiation',closeDate:'2024-06-30',owner:'Sarah Johnson',notes:'Legal review in progress.'},
  {id:2, title:'SMB Starter Plan',       company:'CloudWave',         contact:'Vikram Singh', value:12000,probability:90,stage:'Close',       closeDate:'2024-06-10',owner:'Mike Chen',    notes:'Ready to sign.'},
  {id:3, title:'Annual Enterprise Deal', company:'NovaCorp',          contact:'Rohan Verma',  value:78000,probability:65,stage:'Proposal',    closeDate:'2024-07-15',owner:'Aditya Roy',   notes:'Proposal sent. Demo next week.'},
  {id:4, title:'Pro Plan Upgrade',       company:'FinTech 360',       contact:'Amit Sharma',  value:42000,probability:55,stage:'Proposal',    closeDate:'2024-07-01',owner:'Mike Chen',    notes:'API integration key.'},
  {id:5, title:'Healthcare CRM Suite',   company:'MedCare Solutions', contact:'Kavya Pillai', value:68000,probability:75,stage:'Negotiation',closeDate:'2024-06-20',owner:'Aditya Roy',   notes:'Compliance addressed.'},
  {id:6, title:'Logistics Platform',     company:'LogisticsPro',      contact:'Divya Menon',  value:55000,probability:95,stage:'Close',       closeDate:'2024-06-05',owner:'Aditya Roy',   notes:'Annual contract done.'},
  {id:7, title:'Startup Growth Package', company:'DataSoft AI',       contact:'Ananya Iyer',  value:35000,probability:40,stage:'Lead',        closeDate:'2024-08-01',owner:'Sarah Johnson',notes:'Initial interest.'},
  {id:8, title:'E-commerce CRM',         company:'E-Commerce Hub',    contact:'Nisha Gupta',  value:31000,probability:60,stage:'Proposal',    closeDate:'2024-07-10',owner:'Mike Chen',    notes:'Multi-year deal possible.'},
  {id:9, title:'PropTech CRM',           company:'PropTech Solutions',contact:'Ritika Saxena',value:38000,probability:70,stage:'Negotiation',closeDate:'2024-06-25',owner:'Mike Chen',    notes:'Demo went great.'},
  {id:10,title:'Insurance Digital Suite',company:'InsuranceWorld',    contact:'Dev Kapoor',   value:27000,probability:45,stage:'Lead',        closeDate:'2024-08-20',owner:'Aditya Roy',   notes:'Evaluating 3 vendors.'},
];
