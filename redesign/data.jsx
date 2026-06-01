/* Mock domain data + FR/EN strings. FR is source of truth (per repo i18n convention). */

// ---------- i18n ----------
const STRINGS = {
  fr: {
    appName: 'MobiSoins', adminSuffix: 'Console admin',
    search: 'Rechercher…', commandHint: 'pour les commandes',
    notifications: 'Notifications', profile: 'Profil', logout: 'Deconnexion',
    comingSoon: 'Bientot', future: 'A venir',
    // sections
    secOverview: 'Vue d\'ensemble', secPeople: 'Personnes', secOperations: 'Operations', secFinance: 'Finance', secGovernance: 'Gouvernance',
    // common
    all: 'Tous', approve: 'Approuver', reject: 'Refuser', back: 'Retour', viewAll: 'Tout voir',
    online: 'En ligne', offline: 'Hors ligne', flagged: 'Signalee', today: 'Aujourd\'hui',
    visits: 'visites', rating: 'Note', pending: 'En attente', approved: 'Approuvee', rejected: 'Refusee',
  },
  en: {
    appName: 'MobiSoins', adminSuffix: 'Admin console',
    search: 'Search…', commandHint: 'for commands',
    notifications: 'Notifications', profile: 'Profile', logout: 'Sign out',
    comingSoon: 'Soon', future: 'Roadmap',
    secOverview: 'Overview', secPeople: 'People', secOperations: 'Operations', secFinance: 'Finance', secGovernance: 'Governance',
    all: 'All', approve: 'Approve', reject: 'Reject', back: 'Back', viewAll: 'View all',
    online: 'Online', offline: 'Offline', flagged: 'Flagged', today: 'Today',
    visits: 'visits', rating: 'Rating', pending: 'Pending', approved: 'Approved', rejected: 'Rejected',
  },
};

const STATUS_LABEL = {
  fr: { PENDING: 'En attente', PRE_AUTHORIZED: 'Pre-autorise', EN_ROUTE: 'En route', IN_PROGRESS: 'En cours', COMPLETED: 'Termine', CANCELLED: 'Annule' },
  en: { PENDING: 'Pending', PRE_AUTHORIZED: 'Pre-authorized', EN_ROUTE: 'En route', IN_PROGRESS: 'In progress', COMPLETED: 'Completed', CANCELLED: 'Cancelled' },
};

const STATUS_COLOR = {
  PENDING: { bg: '#FFF3E0', text: '#B25E00', dot: '#FF9A01' },
  PRE_AUTHORIZED: { bg: '#DBF1F8', text: '#16607A', dot: '#7EC8E3' },
  EN_ROUTE: { bg: '#E7EDF5', text: '#2B4C7E', dot: '#2B4C7E' },
  IN_PROGRESS: { bg: '#DEF2EC', text: '#1F7A4D', dot: '#52CBB0' },
  COMPLETED: { bg: '#DEF2EC', text: '#0E4913', dot: '#45B39D' },
  CANCELLED: { bg: '#FCE4E8', text: '#B0102E', dot: '#FF183F' },
};

// ---------- nurses ----------
const NURSES = [
  { id: 'n1', firstName: 'Amelie', lastName: 'Tremblay', oiiq: '1-234-567', status: 'PENDING', online: false, rating: null, visits: 0, flagged: false, exp: 6, address: 'Rosemont, Montreal', expertises: ['Soins infirmiers', 'Vaccination'], submitted: '2026-05-30T09:12:00', avatar: 'assets/nurse-avatar-1.svg', payoutBalance: '0.00', tips: '0.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n2', firstName: 'Jean-Philippe', lastName: 'Gagnon', oiiq: '1-902-145', status: 'PENDING', online: false, rating: null, visits: 0, flagged: false, exp: 11, address: 'Ville-Marie, Montreal', expertises: ['Soins de plaies', 'Prelevements'], submitted: '2026-05-30T11:40:00', avatar: 'assets/nurse-avatar-2.svg', payoutBalance: '0.00', tips: '0.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n3', firstName: 'Sophie', lastName: 'Bouchard', oiiq: '1-455-088', status: 'PENDING', online: false, rating: null, visits: 0, flagged: true, flagReason: 'Diplome OIIQ illisible', exp: 3, address: 'Laval', expertises: ['Vaccination'], submitted: '2026-05-29T16:05:00', avatar: 'assets/nurse-avatar-3.svg', payoutBalance: '0.00', tips: '0.00', ce: 'Manquant', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n4', firstName: 'Maxime', lastName: 'Roy', oiiq: '1-771-303', status: 'PENDING', online: false, rating: null, visits: 0, flagged: false, exp: 8, address: 'Longueuil', expertises: ['Soins infirmiers', 'Suivi chronique'], submitted: '2026-05-29T08:22:00', avatar: 'assets/nurse-avatar-1.svg', payoutBalance: '0.00', tips: '0.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n5', firstName: 'Catherine', lastName: 'Lavoie', oiiq: '1-338-921', status: 'PENDING', online: false, rating: null, visits: 0, flagged: false, exp: 14, address: 'Outremont, Montreal', expertises: ['Soins palliatifs', 'Injections'], submitted: '2026-05-28T14:50:00', avatar: 'assets/nurse-avatar-2.svg', payoutBalance: '0.00', tips: '0.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n6', firstName: 'Olivier', lastName: 'Cote', oiiq: '1-119-674', status: 'APPROVED', online: true, rating: 4.9, visits: 312, flagged: false, exp: 12, address: 'Le Plateau, Montreal', expertises: ['Soins infirmiers', 'Soins de plaies'], submitted: '2025-11-02T10:00:00', avatar: 'assets/nurse-avatar-3.svg', payoutBalance: '482.50', tips: '128.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n7', firstName: 'Genevieve', lastName: 'Fortin', oiiq: '1-556-210', status: 'APPROVED', online: true, rating: 4.8, visits: 198, flagged: false, exp: 9, address: 'Verdun, Montreal', expertises: ['Vaccination', 'Prelevements'], submitted: '2025-12-14T10:00:00', avatar: 'assets/nurse-avatar-1.svg', payoutBalance: '356.00', tips: '94.50', ce: 'Expire dans 21 j', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n8', firstName: 'Lucas', lastName: 'Bergeron', oiiq: '1-823-447', status: 'APPROVED', online: false, rating: 4.6, visits: 87, flagged: true, flagReason: '2 plaintes ce mois-ci', exp: 5, address: 'Brossard', expertises: ['Soins infirmiers'], submitted: '2026-01-20T10:00:00', avatar: 'assets/nurse-avatar-2.svg', payoutBalance: '210.00', tips: '32.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n9', firstName: 'Isabelle', lastName: 'Morin', oiiq: '1-447-882', status: 'APPROVED', online: true, rating: 5.0, visits: 421, flagged: false, exp: 16, address: 'Westmount, Montreal', expertises: ['Soins palliatifs', 'Suivi chronique'], submitted: '2025-09-08T10:00:00', avatar: 'assets/nurse-avatar-3.svg', payoutBalance: '598.00', tips: '203.00', ce: 'A jour', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
  { id: 'n10', firstName: 'Thomas', lastName: 'Girard', oiiq: '1-290-556', status: 'REJECTED', online: false, rating: null, visits: 0, flagged: false, exp: 2, address: 'Gatineau', expertises: ['Vaccination'], submitted: '2026-05-12T10:00:00', rejectionReason: 'Licence OIIQ non valide', avatar: 'assets/nurse-avatar-1.svg', payoutBalance: '0.00', tips: '0.00', ce: '-', docs: ['idFront', 'idBack', 'oiiq', 'selfie'] },
];

// ---------- bookings ----------
const PATIENTS_NAMES = [
  ['Marie', 'Lefebvre'], ['Robert', 'Dubois'], ['Helene', 'Caron'], ['Pierre', 'Belanger'],
  ['Nicole', 'Pelletier'], ['Andre', 'Leblanc'], ['Suzanne', 'Gauthier'], ['Michel', 'Simard'],
  ['Diane', 'Ouellet'], ['Claude', 'Bedard'],
];
const SERVICES = ['Injection IM', 'Soin de plaie', 'Vaccination grippe', 'Prelevement sanguin', 'Suivi tension', 'Soin post-op'];

function mins(n) { return new Date(Date.now() - n * 60000).toISOString(); }
const BOOKINGS = [
  { id: 'b1', patient: 'Robert Dubois', nurse: 'Olivier Cote', nurseId: 'n6', status: 'EN_ROUTE', services: ['Soin de plaie'], total: '78.00', created: mins(38), addr: '4521 Rue Sherbrooke E, Montreal', lat: 0.62, lng: 0.48, risk: 'low', recurring: false, stuck: true },
  { id: 'b2', patient: 'Helene Caron', nurse: 'Isabelle Morin', nurseId: 'n9', status: 'IN_PROGRESS', services: ['Injection IM', 'Suivi tension'], total: '112.00', created: mins(64), addr: '210 Av Greene, Westmount', lat: 0.44, lng: 0.30, risk: 'low', recurring: true, stuck: false },
  { id: 'b3', patient: 'Pierre Belanger', nurse: null, status: 'PRE_AUTHORIZED', services: ['Vaccination grippe'], total: '45.00', created: mins(18), addr: '88 Rue Wellington, Verdun', lat: 0.36, lng: 0.66, risk: 'med', recurring: false, stuck: true },
  { id: 'b4', patient: 'Nicole Pelletier', nurse: 'Genevieve Fortin', nurseId: 'n7', status: 'EN_ROUTE', services: ['Prelevement sanguin'], total: '52.00', created: mins(12), addr: '1140 Rue de l\'Eglise, Verdun', lat: 0.30, lng: 0.58, risk: 'low', recurring: false, stuck: false },
  { id: 'b5', patient: 'Andre Leblanc', nurse: 'Olivier Cote', nurseId: 'n6', status: 'PRE_AUTHORIZED', services: ['Soin post-op'], total: '95.00', created: mins(6), addr: '3700 Rue Saint-Denis, Montreal', lat: 0.55, lng: 0.40, risk: 'high', recurring: false, stuck: false },
  { id: 'b6', patient: 'Suzanne Gauthier', nurse: 'Isabelle Morin', nurseId: 'n9', status: 'COMPLETED', services: ['Suivi tension'], total: '40.00', created: mins(140), addr: '55 Av Mont-Royal, Montreal', lat: 0.50, lng: 0.52, risk: 'low', recurring: true, stuck: false },
  { id: 'b7', patient: 'Michel Simard', nurse: 'Lucas Bergeron', nurseId: 'n8', status: 'CANCELLED', services: ['Vaccination grippe'], total: '45.00', created: mins(200), addr: '900 Bd Taschereau, Brossard', lat: 0.72, lng: 0.74, risk: 'low', recurring: false, stuck: false },
  { id: 'b8', patient: 'Diane Ouellet', nurse: 'Genevieve Fortin', nurseId: 'n7', status: 'IN_PROGRESS', services: ['Injection IM'], total: '48.00', created: mins(52), addr: '2200 Rue Wellington, Verdun', lat: 0.34, lng: 0.62, risk: 'low', recurring: false, stuck: false },
];

// recent bookings shown on nurse detail (for n6 Olivier)
const NURSE_RECENT = [
  { id: 'r1', patient: 'Robert Dubois', date: '2026-05-31T08:30:00', status: 'EN_ROUTE', total: '78.00' },
  { id: 'r2', patient: 'Andre Leblanc', date: '2026-05-30T14:00:00', status: 'COMPLETED', total: '95.00' },
  { id: 'r3', patient: 'Claude Bedard', date: '2026-05-29T10:15:00', status: 'COMPLETED', total: '60.00' },
  { id: 'r4', patient: 'Marie Lefebvre', date: '2026-05-28T16:45:00', status: 'COMPLETED', total: '52.00' },
  { id: 'r5', patient: 'Nicole Pelletier', date: '2026-05-27T09:00:00', status: 'CANCELLED', total: '45.00' },
];

const NURSE_RATINGS = [
  { patient: 'A. Leblanc', stars: 5, text: 'Tres professionnelle, ponctuelle. Soin de plaie impeccable.', date: '30 mai' },
  { patient: 'C. Bedard', stars: 5, text: 'Excellente communication, m\'a tout explique.', date: '29 mai' },
  { patient: 'M. Lefebvre', stars: 4, text: 'Bon service, un peu en retard.', date: '28 mai' },
];

// sparkline series (last 14 pts)
const SPARK = {
  bookings: [12, 14, 11, 18, 16, 21, 19, 24, 22, 27, 25, 31, 28, 34],
  gmv: [820, 910, 880, 1040, 990, 1180, 1130, 1290, 1240, 1410, 1360, 1520, 1480, 1640],
  revenue: [120, 138, 130, 156, 148, 178, 170, 194, 186, 212, 204, 230, 222, 252],
  completion: [88, 90, 89, 91, 92, 90, 93, 94, 92, 95, 94, 96, 95, 97],
};

// activity heatmap (7 days x 12 two-hour blocks) intensity 0-4
const HEATMAP = [
  [0,0,1,2,3,3,2,3,4,3,2,1],
  [0,0,1,2,3,4,3,3,4,4,2,1],
  [0,1,1,3,3,3,2,4,4,3,3,1],
  [0,0,2,2,4,3,3,3,4,4,2,2],
  [0,1,2,3,4,4,3,4,4,3,3,2],
  [1,1,2,3,3,2,2,3,3,2,2,1],
  [1,0,1,2,2,2,1,2,3,2,1,1],
];

const STUCK = [
  { id: 'b1', label: 'Robert Dubois', detail: 'EN_ROUTE depuis 38 min', sev: 'high' },
  { id: 'b3', label: 'Pierre Belanger', detail: 'PRE_AUTHORIZED depuis 18 min, non assigne', sev: 'med' },
];

Object.assign(window, {
  STRINGS, STATUS_LABEL, STATUS_COLOR, NURSES, BOOKINGS, SERVICES,
  NURSE_RECENT, NURSE_RATINGS, SPARK, HEATMAP, STUCK,
});
