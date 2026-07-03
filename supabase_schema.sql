-- Crear tabla de participantes
CREATE TABLE IF NOT EXISTS participants (
  id SERIAL PRIMARY KEY,
  phone TEXT UNIQUE NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  country_code TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_winner BOOLEAN DEFAULT FALSE
);

-- Crear tabla de ganadores
CREATE TABLE IF NOT EXISTS winners (
  id SERIAL PRIMARY KEY,
  participant_id INTEGER REFERENCES participants(id),
  phone TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  country_code TEXT NOT NULL,
  drawn_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

-- Políticas para permitir lectura/escritura anónima (ajustar según necesidad)
CREATE POLICY "Allow anonymous insert" ON participants
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous select" ON participants
  FOR SELECT USING (true);

CREATE POLICY "Allow anonymous update" ON participants
  FOR UPDATE USING (true);

CREATE POLICY "Allow anonymous select winners" ON winners
  FOR SELECT USING (true);

CREATE POLICY "Allow anonymous insert winners" ON winners
  FOR INSERT WITH CHECK (true);
