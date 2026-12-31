import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateKPIs, updateCustomerStatus, generateCSV } from './crmLogic.js';

const mockCustomers = [
  { id: 1, name: 'Ahmet Yılmaz', company: 'Anadolu A.Ş.', status: 'Kazanıldı', value: 50000 },
  { id: 2, name: 'Zeynep Kaya', company: 'Ege Yazılım', status: 'Teklif', value: 30000 },
  { id: 3, name: 'Mehmet Demir', company: 'Kuzey Lojistik', status: 'Kaybedildi', value: 20000 },
];

test('KPI metriklerini doğru hesaplar', () => {
  const kpis = calculateKPIs(mockCustomers);
  assert.equal(kpis.total, 3);
  assert.equal(kpis.openCount, 1);
  assert.equal(kpis.wonRevenue, 50000);
  assert.equal(kpis.conversionRate, 33);
});

test('müşteri durumunu doğru günceller', () => {
  const updated = updateCustomerStatus(mockCustomers, 2, 'Kazanıldı');
  assert.equal(updated.find((c) => c.id === 2).status, 'Kazanıldı');
});

test('Excel uyumlu UTF-8 BOM içeren CSV üretir', () => {
  const csv = generateCSV(mockCustomers);
  assert.equal(csv.startsWith('\uFEFF'), true);
  assert.equal(csv.includes('Ahmet Yılmaz;Anadolu A.Ş.;Kazanıldı;50000'), true);
});
