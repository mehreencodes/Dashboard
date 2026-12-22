const MIN = 60000
const at = (m) => new Date(Date.now() + m * MIN).toISOString()
const i = (qty, name) => ({ qty, name })

// mk(number, customer, type, branch, stage, dueInMinutes, items, total, extra)
const mk = (n, customer, type, branch, stage, dueMin, items, total, extra = {}) => ({
  id: `ORD-${n}`,
  customer,
  type,
  branch,
  stage,
  dueAt: at(dueMin),
  items,
  total,
  urgent: false,
  note: '',
  ...extra,
})

export const seedOrders = () => [
  // New
  mk(1048, 'Ayesha Khan', 'WhatsApp', 'Branch 2', 'new', 95, [i(1, 'Chocolate Truffle Cake (2 lb)'), i(6, 'Cupcakes')], 3400, { urgent: true }),
  mk(1047, 'Hamza Ali', 'Walk-in', 'Branch 1', 'new', 40, [i(1, 'Chicken Patties (dozen)'), i(2, 'Cold Coffee')], 1650),
  mk(1046, 'Fatima Noor', 'Custom cake', 'Branch 3', 'new', 1500, [i(1, 'Birthday Cake (3 lb)')], 5200, { note: 'Write "Happy Birthday Sara" in pink' }),
  mk(1045, 'Usman Tariq', 'Phone', 'Branch 4', 'new', 200, [i(3, 'Cheese Rolls'), i(1, 'Brownie Box')], 1450),
  mk(1044, 'Sana Malik', 'WhatsApp', 'Branch 2', 'new', 320, [i(2, 'Fruit Tart'), i(1, 'Black Forest (1 lb)')], 2900),
  
  mk(1049, 'Rabia Aslam', 'Custom cake', 'Branch 4', 'confirmed', 3000, [i(1, 'Wedding Cake (6 lb)')], 14500, { note: 'Three tier, gold accents' }),
  mk(1050, 'Imran Sheikh', 'Phone', 'Branch 2', 'new', 4600, [i(3, 'Chicken Roll Tray')], 11400),
  mk(1051, 'Sana Malik', 'WhatsApp', 'Branch 1', 'confirmed', 6200, [i(24, 'Cupcakes')], 4800),
  mk(1052, 'Hira Aslam', 'Custom cake', 'Branch 3', 'new', 8000, [i(1, 'Engagement Cake (3 lb)')], 7200),
  
  // Confirmed
  mk(1043, 'Bilal Ahmed', 'Phone', 'Branch 1', 'confirmed', 150, [i(1, 'Chicken Roll Tray')], 3800),
  mk(1042, 'Zainab Raza', 'Custom cake', 'Branch 3', 'confirmed', -25, [i(1, 'Anniversary Cake (4 lb)')], 6800, { urgent: true, note: 'Two tier, white fondant' }),
  mk(1041, 'Hassan Iqbal', 'WhatsApp', 'Branch 4', 'confirmed', 600, [i(2, 'Pizza (Large)'), i(1, 'Garlic Bread')], 3200),
  mk(1040, 'Maryam Shah', 'Walk-in', 'Branch 2', 'confirmed', 75, [i(4, 'Donuts'), i(2, 'Latte')], 1900),

  // Preparing
  mk(1039, 'Ali Raza', 'Custom cake', 'Branch 1', 'preparing', 55, [i(1, 'Fondant Cake (5 lb)')], 9500, { urgent: true, note: 'Cartoon theme, home delivery' }),
  mk(1038, 'Noor Fatima', 'WhatsApp', 'Branch 3', 'preparing', -40, [i(24, 'Cupcakes')], 4800),
  mk(1037, 'Imran Sheikh', 'Phone', 'Branch 2', 'preparing', 110, [i(2, 'Chicken Patties (dozen)'), i(1, 'Samosa Pack')], 2600),
  mk(1036, 'Rabia Aslam', 'Walk-in', 'Branch 4', 'preparing', 30, [i(1, 'Chocolate Cake (1 lb)'), i(1, 'Tea')], 1250),

  // Ready
  mk(1035, 'Kashif Mehmood', 'Phone', 'Branch 1', 'ready', 20, [i(3, 'Brownie Box')], 2100),
  mk(1034, 'Amna Javed', 'WhatsApp', 'Branch 2', 'ready', 180, [i(1, 'Red Velvet Cake (2 lb)')], 3600),
  mk(1033, 'Danish Butt', 'Walk-in', 'Branch 3', 'ready', -15, [i(2, 'Pizza (Medium)')], 2200),

  // Delivered
  mk(1032, 'Saad Hussain', 'Phone', 'Branch 1', 'delivered', -120, [i(1, 'Cheese Cake (2 lb)')], 3300),
  mk(1031, 'Iqra Yasir', 'WhatsApp', 'Branch 4', 'delivered', -200, [i(12, 'Cupcakes')], 2400),
  mk(1030, 'Talha Mir', 'Walk-in', 'Branch 2', 'delivered', -260, [i(2, 'Zinger Burger'), i(2, 'Fries')], 1800),
  mk(1029, 'Hina Saleem', 'Custom cake', 'Branch 3', 'delivered', -380, [i(1, 'Engagement Cake (3 lb)')], 7200),
  mk(1028, 'Farhan Qureshi', 'Phone', 'Branch 1', 'delivered', -500, [i(2, 'Chicken Roll Tray')], 7600),
]