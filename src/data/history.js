// Purane delivered orders (Customers, Branches aur Overview ke charts ke liye).
// Ye Live Board par nahi aate.
const DAY = 864e5
const HOURS = [10, 13, 17, 19, 12, 18, 20, 11, 16, 14]

export const historyOrders = () => {
  const now = Date.now()
  let n = 900

  const h = (daysAgo, customer, phone, branch, type, items, total) => {
    const k = ++n
    const when = new Date(now - daysAgo * DAY)
    when.setHours(HOURS[k % HOURS.length], 0, 0, 0)
    return {
      id: `HIS-${k}`,
      customer,
      phone,
      branch,
      type,
      stage: 'delivered',
      dueAt: when.toISOString(),
      items,
      total,
      urgent: false,
      note: '',
    }
  }
  const i = (qty, name) => ({ qty, name })

  return [
    // Ayesha Khan
    h(9, 'Ayesha Khan', '03001234567', 'Branch 2', 'WhatsApp', [i(1, 'Red Velvet Cake (2 lb)')], 3600),
    h(24, 'Ayesha Khan', '03001234567', 'Branch 2', 'WhatsApp', [i(12, 'Cupcakes')], 2400),
    h(48, 'Ayesha Khan', '03001234567', 'Branch 2', 'Custom cake', [i(1, 'Birthday Cake (3 lb)')], 5200),

    // Zainab Raza
    h(15, 'Zainab Raza', '03211234567', 'Branch 3', 'Custom cake', [i(1, 'Engagement Cake (3 lb)')], 7200),
    h(70, 'Zainab Raza', '03211234567', 'Branch 3', 'WhatsApp', [i(2, 'Brownie Box')], 2100),

    // Fatima Noor
    h(20, 'Fatima Noor', '', 'Branch 3', 'Custom cake', [i(1, 'Anniversary Cake (4 lb)')], 6800),
    h(55, 'Fatima Noor', '', 'Branch 3', 'WhatsApp', [i(6, 'Cupcakes')], 1500),

    // Hamza Ali
    h(6, 'Hamza Ali', '03121234567', 'Branch 1', 'Walk-in', [i(2, 'Chicken Patties (dozen)')], 2600),

    // Ali Raza
    h(32, 'Ali Raza', '', 'Branch 1', 'Custom cake', [i(1, 'Fondant Cake (4 lb)')], 8200),

    // Bilal Ahmed
    h(12, 'Bilal Ahmed', '', 'Branch 1', 'Phone', [i(1, 'Chicken Roll Tray')], 3800),

    // Sana Malik
    h(18, 'Sana Malik', '', 'Branch 2', 'WhatsApp', [i(1, 'Black Forest (1 lb)')], 1700),
    h(41, 'Sana Malik', '', 'Branch 2', 'WhatsApp', [i(2, 'Fruit Tart')], 1400),

    // Mehwish Arif
    h(4, 'Mehwish Arif', '03331234567', 'Branch 2', 'WhatsApp', [i(1, 'Chocolate Truffle Cake (2 lb)')], 3400),
    h(19, 'Mehwish Arif', '03331234567', 'Branch 2', 'WhatsApp', [i(1, 'Cheese Cake (2 lb)')], 3300),
    h(37, 'Mehwish Arif', '03331234567', 'Branch 2', 'Walk-in', [i(6, 'Donuts'), i(2, 'Latte')], 1900),
    h(60, 'Mehwish Arif', '03331234567', 'Branch 2', 'WhatsApp', [i(12, 'Cupcakes')], 2400),

    // Kamran Butt
    h(11, 'Kamran Butt', '', 'Branch 4', 'Phone', [i(2, 'Pizza (Large)'), i(1, 'Garlic Bread')], 3200),
    h(29, 'Kamran Butt', '', 'Branch 4', 'Phone', [i(3, 'Cheese Rolls')], 1200),
  ]
}