export function calculateKPIs(customers) {
  const total = customers.length;
  const won = customers.filter((c) => c.status === 'Kazanıldı');
  const open = customers.filter(
    (c) => c.status !== 'Kazanıldı' && c.status !== 'Kaybedildi'
  );

  const wonRevenue = won.reduce((sum, c) => sum + Number(c.value || 0), 0);
  const conversionRate = total === 0 ? 0 : Math.round((won.length / total) * 100);

  return { total, openCount: open.length, wonRevenue, conversionRate };
}

export function updateCustomerStatus(customers, id, newStatus) {
  return customers.map((c) => (c.id === id ? { ...c, status: newStatus } : c));
}

export function generateCSV(customers) {
  const headers = ['Ad Soyad', 'Şirket', 'Durum', 'Tutar'];
  const rows = customers.map((c) => [c.name, c.company, c.status, c.value].join(';'));
  return '\uFEFF' + [headers.join(';'), ...rows].join('\n');
}
