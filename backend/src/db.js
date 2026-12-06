
import { DatabaseSync } from 'node:sqlite'
import { randomUUID } from 'node:crypto'
import process from 'node:process'

import pets from './data/pets.js'
import medicalRecords from './data/medicalRecords.js'
import places from './data/places.js'
import alerts from './data/alerts.js'

import {
  hashPassword,
  validPassword
} from './utils/password.js'

// Base independiente para ECM.
const db = new DatabaseSync(
  process.env.DB_PATH || 'petpass-ecm.db'
)

db.exec('PRAGMA foreign_keys = ON')
db.exec('BEGIN IMMEDIATE')

try {
  // =====================================================
  // ECM - TABLAS DE USUARIOS Y SESIONES
  // =====================================================

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      phone TEXT NOT NULL,
      zone TEXT,
      emergencyContact TEXT,
      sharePhone INTEGER NOT NULL DEFAULT 0
        CHECK(sharePhone IN (0,1)),
      shareName INTEGER NOT NULL DEFAULT 0
        CHECK(shareName IN (0,1)),
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      tokenHash TEXT PRIMARY KEY,
      userId INTEGER NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,
      expiresAt TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ecm_migrations (
      name TEXT PRIMARY KEY
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user
      ON sessions(userId);

    CREATE INDEX IF NOT EXISTS idx_sessions_expiry
      ON sessions(expiresAt);
  `)

  // =====================================================
  // TABLA PETS
  // =====================================================

  db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      photo TEXT,
      species TEXT NOT NULL,
      breed TEXT,
      age TEXT,
      weight TEXT,
      sex TEXT,
      color TEXT,
      birthDate TEXT,
      status TEXT NOT NULL
    )
  `)

  // =====================================================
  // TABLA MEDICAL_RECORDS
  // =====================================================

  db.exec(`
    CREATE TABLE IF NOT EXISTS medical_records (
      id INTEGER PRIMARY KEY,
      petId INTEGER NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      nextDate TEXT,
      place TEXT,
      description TEXT,
      FOREIGN KEY (petId)
        REFERENCES pets(id)
        ON DELETE CASCADE
    )
  `)

  // =====================================================
  // TABLA PLACES
  // =====================================================

  db.exec(`
    CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY,
      category TEXT NOT NULL,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      address TEXT NOT NULL,
      schedule TEXT,
      description TEXT,
      photo TEXT,
      position TEXT NOT NULL
    )
  `)

  // Migración de coordenadas de EC4.

  const placeColumns = db
    .prepare('PRAGMA table_info(places)')
    .all()
    .map(column => column.name)

  if (!placeColumns.includes('latitude')) {
    db.exec('ALTER TABLE places ADD COLUMN latitude REAL')
  }

  if (!placeColumns.includes('longitude')) {
    db.exec('ALTER TABLE places ADD COLUMN longitude REAL')
  }

  if (!placeColumns.includes('verified')) {
    db.exec(`
      ALTER TABLE places
      ADD COLUMN verified INTEGER NOT NULL DEFAULT 0
    `)
  }

  // =====================================================
  // TABLA ALERTS
  // =====================================================

  db.exec(`
    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY,
      type TEXT NOT NULL,
      petId INTEGER,
      petName TEXT,
      photo TEXT,
      zone TEXT NOT NULL,
      location TEXT,
      date TEXT,
      description TEXT NOT NULL,
      contact TEXT,
      status TEXT NOT NULL,
      FOREIGN KEY (petId)
        REFERENCES pets(id)
        ON DELETE SET NULL
    )
  `)

  // =====================================================
  // ECM - MIGRACIÓN DE COLUMNAS
  // =====================================================

  function addColumn(table, name, definition) {
    const exists = db
      .prepare(`PRAGMA table_info(${table})`)
      .all()
      .some(column => column.name === name)

    if (!exists) {
      db.exec(`
        ALTER TABLE ${table}
        ADD COLUMN ${name} ${definition}
      `)
    }
  }

  addColumn(
    'pets',
    'ownerId',
    'INTEGER REFERENCES users(id)'
  )

  addColumn(
    'pets',
    'publicId',
    'TEXT'
  )

  addColumn(
    'alerts',
    'authorId',
    'INTEGER REFERENCES users(id)'
  )

  // Índices para las consultas de ECM.

  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_pets_public
      ON pets(publicId);

    CREATE INDEX IF NOT EXISTS idx_pets_owner
      ON pets(ownerId);

    CREATE INDEX IF NOT EXISTS idx_alerts_author
      ON alerts(authorId);

    CREATE INDEX IF NOT EXISTS idx_history_pet
      ON medical_records(petId);
  `)

  // Asignar UUID únicamente a mascotas que todavía
  // no tienen identificador público.

  const setPublic = db.prepare(`
    UPDATE pets
    SET publicId = ?
    WHERE id = ?
  `)

  const petsWithoutPublicId = db
    .prepare(`
      SELECT id
      FROM pets
      WHERE publicId IS NULL
    `)
    .all()

  for (const pet of petsWithoutPublicId) {
    setPublic.run(randomUUID(), pet.id)
  }

  // Las mascotas y alertas antiguas sin propietario
  // conservan ownerId y authorId en NULL.
  // Su acceso se controlará en la Parte 4.

  // =====================================================
  // ECM - CONTROL DE INICIALIZACIÓN
  // =====================================================

  const hasMarker = name => db
    .prepare(`
      SELECT 1
      FROM ecm_migrations
      WHERE name = ?
    `)
    .get(name)

  const mark = name => db
    .prepare(`
      INSERT INTO ecm_migrations (name)
      VALUES (?)
    `)
    .run(name)

  // =====================================================
  // SEED PLACES
  // =====================================================

  if (!hasMarker('places-ecm-v1')) {
    const { n } = db
      .prepare('SELECT COUNT(*) AS n FROM places')
      .get()

    if (n === 0) {
      const insertPlace = db.prepare(`
        INSERT INTO places (
          id,
          category,
          type,
          name,
          address,
          schedule,
          description,
          photo,
          position,
          latitude,
          longitude,
          verified
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)

      for (const place of places) {
        insertPlace.run(
          place.id,
          place.category,
          place.type,
          place.name,
          place.address,
          place.schedule ?? null,
          place.description ?? null,
          place.photo ?? null,
          JSON.stringify(place.position ?? {}),
          Number.isFinite(place.latitude)
            ? place.latitude
            : null,
          Number.isFinite(place.longitude)
            ? place.longitude
            : null,
          place.verified === 1 ? 1 : 0
        )
      }
    }

    mark('places-ecm-v1')
  }

  // =====================================================
  // ECM - DATOS FICTICIOS OPCIONALES
  // =====================================================

  if (!hasMarker('demo-ecm-v1')) {
    if (process.env.DEMO_SEED === '1') {

      // Solo permitir semillas en una base nueva.
      // Nunca asignar registros antiguos a un tutor
      // sin conocer su propietario real.

      for (const table of [
        'users',
        'pets',
        'medical_records',
        'alerts'
      ]) {
        const { n } = db
          .prepare(`SELECT COUNT(*) AS n FROM ${table}`)
          .get()

        if (n !== 0) {
          throw new Error(
            'DEMO_SEED necesita una base nueva sin usuarios, mascotas, historial ni alertas'
          )
        }
      }

      const email = (process.env.DEMO_EMAIL || '')
        .trim()
        .toLowerCase()

      const password = process.env.DEMO_PASSWORD

      if (
        !/^[^\s@]+@example\.test$/.test(email) ||
        !validPassword(password)
      ) {
        throw new Error(
          'Define DEMO_EMAIL ficticio @example.test y DEMO_PASSWORD de 8–128 caracteres'
        )
      }

      const now = new Date().toISOString()

      // Crear tutor ficticio de demostración.

      const ownerId = Number(
        db.prepare(`
          INSERT INTO users (
            name,
            email,
            passwordHash,
            phone,
            zone,
            emergencyContact,
            createdAt,
            updatedAt
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          'Tutor de prueba',
          email,
          hashPassword(password),
          '+59100000000',
          '',
          '',
          now,
          now
        ).lastInsertRowid
      )

      // =================================================
      // SEED PETS
      // =================================================

      const insertPet = db.prepare(`
        INSERT INTO pets (
          id,
          name,
          photo,
          species,
          breed,
          age,
          weight,
          sex,
          color,
          birthDate,
          status,
          ownerId,
          publicId
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)

      for (const pet of pets) {
        insertPet.run(
          pet.id,
          pet.name,
          pet.photo,
          pet.species,
          pet.breed,
          pet.age,
          pet.weight,
          pet.sex,
          pet.color,
          pet.birthDate,
          pet.status,
          ownerId,
          randomUUID()
        )
      }

      // =================================================
      // SEED MEDICAL_RECORDS
      // =================================================

      const insertHistory = db.prepare(`
        INSERT INTO medical_records (
          id,
          petId,
          type,
          title,
          date,
          nextDate,
          place,
          description
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)

      for (const record of medicalRecords) {
        insertHistory.run(
          record.id,
          record.petId,
          record.type,
          record.title,
          record.date,
          record.nextDate,
          record.place,
          record.description
        )
      }

      // =================================================
      // SEED ALERTS
      // =================================================

      const insertAlert = db.prepare(`
        INSERT INTO alerts (
          id,
          type,
          petId,
          petName,
          photo,
          zone,
          location,
          date,
          description,
          contact,
          status,
          authorId
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)

      for (const alert of alerts) {
        insertAlert.run(
          alert.id,
          alert.type,
          alert.petId ?? null,
          alert.petName ?? null,
          alert.photo ?? null,
          alert.zone,
          alert.location ?? null,
          alert.date ?? null,
          alert.description,
          '',
          alert.status,
          ownerId
        )
      }
    }

    // No volver a insertar datos después de que
    // el usuario elimine sus registros.

    mark('demo-ecm-v1')
  }

  // =====================================================
  // VERIFICACIÓN DE INTEGRIDAD
  // =====================================================

  // ECM P4: excluir vínculos antiguos incoherentes sin adjudicar propiedad.
  db.exec(`CREATE INDEX IF NOT EXISTS idx_alerts_pet ON alerts(petId);
    UPDATE alerts SET petId=NULL WHERE petId IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM pets p WHERE p.id=alerts.petId AND p.ownerId=alerts.authorId
    );
    UPDATE pets SET status=CASE WHEN EXISTS (
      SELECT 1 FROM alerts a WHERE a.petId=pets.id AND a.authorId=pets.ownerId AND a.type='lost' AND a.status='active'
    ) THEN 'lost' ELSE 'normal' END WHERE ownerId IS NOT NULL;
  `)

  const violations = db
    .prepare('PRAGMA foreign_key_check')
    .all()

  if (violations.length > 0) {
    throw new Error(
      'Referencias inválidas en SQLite'
    )
  }

  db.exec('COMMIT')

} catch (error) {
  db.exec('ROLLBACK')
  db.close()
  throw error
}

export default db
