CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  company VARCHAR(100) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Yeni',
  value NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO customers (name, company, status, value) VALUES
  ('Ahmet Yılmaz', 'Anadolu A.Ş.', 'Kazanıldı', 50000),
  ('Zeynep Kaya', 'Ege Yazılım', 'Teklif', 30000),
  ('Mehmet Demir', 'Kuzey Lojistik', 'Görüşme', 20000);
