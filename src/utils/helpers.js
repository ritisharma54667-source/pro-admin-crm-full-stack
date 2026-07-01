export const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
export const validatePassword = (p) => p && p.length >= 8;
export const getInitials = (name) => name?.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()).join('') || '?';
export const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '—';
export const debounce = (fn, wait) => { let t; return (...a) => { clearTimeout(t); t=setTimeout(()=>fn(...a),wait); }; };
