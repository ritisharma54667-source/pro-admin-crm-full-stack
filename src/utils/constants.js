export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const ROUTES = { LOGIN:'/login', REGISTER:'/register', DASHBOARD:'/dashboard', LEADS:'/leads', PIPELINE:'/pipeline', TASKS:'/tasks', ANALYTICS:'/analytics', SETTINGS:'/settings' };
export const SIDEBAR_MENU = [
  { id:'dashboard', label:'Dashboard', icon:'LayoutDashboard', href:'/dashboard', badge:null },
  { id:'leads',     label:'Leads',     icon:'Users',           href:'/leads',     badge:null },
  { id:'pipeline',  label:'Pipeline',  icon:'TrendingUp',      href:'/pipeline',  badge:null },
  { id:'tasks',     label:'Tasks',     icon:'CheckSquare',     href:'/tasks',     badge:null },
  { id:'analytics', label:'Analytics', icon:'BarChart3',       href:'/analytics', badge:null },
  { id:'settings',  label:'Settings',  icon:'Settings',        href:'/settings',  badge:null },
];
