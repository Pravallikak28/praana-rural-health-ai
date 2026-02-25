/**
 * db.js — In-memory database (persisted to localStorage)
 */
const DB = (() => {
  const KEYS = {
    users: 'rh_users',
    patients: 'rh_patients',
    records: 'rh_records',
    prescriptions: 'rh_prescriptions',
    alerts: 'rh_alerts',
    currentUser: 'rh_current_user',
  };

  const seed = () => {
    if (!localStorage.getItem(KEYS.users)) {
      const users = [
        { id: 'u1', name: 'Priya Devi', age: 32, role: 'patient', village: 'Nandivada', phone: '9876543210', email: 'priya@demo.com', password: 'demo123', bloodGroup: 'B+', history: ['anemia', 'malaria'] },
        { id: 'u2', name: 'Raju Kumar', age: 45, role: 'patient', village: 'Gudivada', phone: '9876543211', email: 'raju@demo.com', password: 'demo123', bloodGroup: 'O+', history: ['diabetes'] },
        { id: 'u3', name: 'Lakshmi Asha', age: 28, role: 'asha', village: 'Pedaganjam', phone: '9876543212', email: 'asha@demo.com', password: 'demo123' },
        { id: 'u4', name: 'Dr. Admin', age: 40, role: 'admin', village: 'Krishna District', phone: '9876543213', email: 'admin@demo.com', password: 'demo123' },
      ];
      localStorage.setItem(KEYS.users, JSON.stringify(users));
    }
    if (!localStorage.getItem(KEYS.patients)) {
      const patients = [
        { id: 'p1', userId: 'u1', name: 'Priya Devi', age: 32, village: 'Nandivada', riskLevel: 'medium', lastVisit: '2026-02-10', conditions: ['Anemia', 'Low BP'] },
        { id: 'p2', userId: 'u2', name: 'Raju Kumar', age: 45, village: 'Gudivada', riskLevel: 'high', lastVisit: '2026-02-15', conditions: ['Type 2 Diabetes', 'Hypertension'] },
        { id: 'p3', name: 'Sunita Bai', age: 24, village: 'Pedana', riskLevel: 'low', lastVisit: '2026-02-20', conditions: ['Routine checkup'] },
        { id: 'p4', name: 'Venkat Rao', age: 58, village: 'Machilipatnam', riskLevel: 'high', lastVisit: '2026-02-18', conditions: ['Dengue Suspected', 'Fever'] },
        { id: 'p5', name: 'Meena Kumari', age: 30, village: 'Nandivada', riskLevel: 'medium', lastVisit: '2026-02-14', conditions: ['Anemia', 'Pregnancy'] },
      ];
      localStorage.setItem(KEYS.patients, JSON.stringify(patients));
    }
    if (!localStorage.getItem(KEYS.records)) {
      const records = [
        { id: 'r1', userId: 'u1', date: '2026-02-10', type: 'Consultation', doctor: 'Dr. Srinivas', notes: 'Iron supplements prescribed. Follow up in 1 month.', symptoms: ['fatigue', 'dizziness'] },
        { id: 'r2', userId: 'u1', date: '2026-01-20', type: 'Lab Test', doctor: 'Lab Tech', notes: 'Hemoglobin: 9.2 g/dL (Low). Ferritin: 8 ng/mL (Low).', symptoms: [] },
        { id: 'r3', userId: 'u2', date: '2026-02-15', type: 'Consultation', doctor: 'Dr. Padmavathi', notes: 'HBA1c: 8.4%. Metformin 500mg twice daily.', symptoms: ['fatigue', 'thirst'] },
      ];
      localStorage.setItem(KEYS.records, JSON.stringify(records));
    }
    if (!localStorage.getItem(KEYS.prescriptions)) {
      const prescriptions = [
        {
          id: 'pr1', userId: 'u1', date: '2026-02-10', medicines: [
            { name: 'Ferrous Sulfate', dose: '200mg', frequency: 'Twice daily', duration: '30 days' },
            { name: 'Folic Acid', dose: '5mg', frequency: 'Once daily', duration: '30 days' },
            { name: 'Vitamin C', dose: '500mg', frequency: 'Once daily', duration: '30 days' },
          ]
        },
        {
          id: 'pr2', userId: 'u2', date: '2026-02-15', medicines: [
            { name: 'Metformin', dose: '500mg', frequency: 'Twice daily', duration: '90 days' },
            { name: 'Amlodipine', dose: '5mg', frequency: 'Once daily', duration: '90 days' },
          ]
        },
      ];
      localStorage.setItem(KEYS.prescriptions, JSON.stringify(prescriptions));
    }
    if (!localStorage.getItem(KEYS.alerts)) {
      localStorage.setItem(KEYS.alerts, JSON.stringify([]));
    }
  };

  const get = key => JSON.parse(localStorage.getItem(key) || '[]');
  const set = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  const villages = [
    { id: 'v1', name: 'Nandivada', lat: 16.25, lng: 80.87, risk: 'medium', diseases: ['Anemia', 'Malaria'], population: 4200, cases: 34 },
    { id: 'v2', name: 'Gudivada', lat: 16.44, lng: 80.99, risk: 'low', diseases: ['Seasonal Fever'], population: 18000, cases: 12 },
    { id: 'v3', name: 'Pedana', lat: 16.25, lng: 81.13, risk: 'high', diseases: ['Dengue', 'Typhoid'], population: 6500, cases: 78 },
    { id: 'v4', name: 'Machilipatnam', lat: 16.17, lng: 81.13, risk: 'medium', diseases: ['Cholera Risk', 'Malaria'], population: 170000, cases: 45 },
    { id: 'v5', name: 'Avanigadda', lat: 16.00, lng: 80.92, risk: 'high', diseases: ['Dengue', 'Chikungunya'], population: 22000, cases: 91 },
    { id: 'v6', name: 'Gannavaram', lat: 16.53, lng: 80.80, risk: 'low', diseases: ['Respiratory'], population: 15000, cases: 8 },
    { id: 'v7', name: 'Pedaganjam', lat: 16.12, lng: 81.08, risk: 'medium', diseases: ['Anemia', 'Malnutrition'], population: 3100, cases: 22 },
    { id: 'v8', name: 'Bantumilli', lat: 16.31, lng: 81.22, risk: 'high', diseases: ['Dengue Cluster', 'Malaria'], population: 5400, cases: 66 },
  ];

  const doctors = [
    { id: 'd1', name: 'Dr. A. Srinivas', spec: 'General Physician', village: 'Machilipatnam', phc: 'Machilipatnam PHC', distance: 5, available: true, phone: '9800001111' },
    { id: 'd2', name: 'Dr. P. Padmavathi', spec: 'Internal Medicine', village: 'Gudivada', phc: 'Gudivada CHC', distance: 12, available: true, phone: '9800002222' },
    { id: 'd3', name: 'Dr. K. Ravi', spec: 'Paediatrics', village: 'Nandivada', phc: 'Nandivada PHC', distance: 3, available: false, phone: '9800003333' },
    { id: 'd4', name: 'Dr. S. Rani', spec: 'Gynaecology', village: 'Pedana', phc: 'Pedana PHC', distance: 8, available: true, phone: '9800004444' },
    { id: 'd5', name: 'Dr. M. Narayana', spec: 'General Surgeon', village: 'Gannavaram', phc: 'Gannavaram Hospital', distance: 18, available: true, phone: '9800005555' },
  ];

  seed();

  return {
    getUsers: () => get(KEYS.users),
    addUser: (u) => { const arr = get(KEYS.users); arr.push(u); set(KEYS.users, arr); },
    findUser: (phoneOrEmail, password) => {
      const clean = (phoneOrEmail || '').trim();
      // Phone: digits only match
      const digits = clean.replace(/\D/g, '');
      return get(KEYS.users).find(u =>
        u.password === password &&
        (u.email === clean || (digits.length >= 10 && u.phone && u.phone.replace(/\D/g, '').endsWith(digits.slice(-10))))
      );
    },

    getPatients: () => get(KEYS.patients),
    addPatient: (p) => { const arr = get(KEYS.patients); arr.push(p); set(KEYS.patients, arr); },
    getRecords: (userId) => get(KEYS.records).filter(r => r.userId === userId),
    addRecord: (r) => { const arr = get(KEYS.records); arr.push(r); set(KEYS.records, arr); },
    getPrescriptions: (userId) => get(KEYS.prescriptions).filter(p => p.userId === userId),
    addPrescription: (p) => { const arr = get(KEYS.prescriptions); arr.push(p); set(KEYS.prescriptions, arr); },
    getAlerts: () => get(KEYS.alerts),
    addAlert: (a) => { const arr = get(KEYS.alerts); arr.unshift(a); set(KEYS.alerts, arr); },
    getCurrentUser: () => JSON.parse(localStorage.getItem(KEYS.currentUser) || 'null'),
    setCurrentUser: (u) => localStorage.setItem(KEYS.currentUser, JSON.stringify(u)),
    clearCurrentUser: () => localStorage.removeItem(KEYS.currentUser),
    villages,
    doctors,
  };
})();
