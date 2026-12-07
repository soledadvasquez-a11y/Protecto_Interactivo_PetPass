import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const dir=mkdtempSync(join(tmpdir(),'petpass-p4-'))
const cwd=fileURLToPath(new URL('../',import.meta.url))
function boot(path,seed='0'){
 const result=spawnSync(process.execPath,['--input-type=module','-e',"import db from './src/db.js'; db.close()"],{cwd,env:{...process.env,DB_PATH:path,DEMO_SEED:seed,DEMO_EMAIL:'qa-seed@example.test',DEMO_PASSWORD:'PruebaECM-2026!'},encoding:'utf8'})
 assert.equal(result.status,0,result.stderr)
}
try{
 const legacy=join(dir,'legacy.db');let db=new DatabaseSync(legacy)
 db.exec(`CREATE TABLE pets(id INTEGER PRIMARY KEY,name TEXT NOT NULL,photo TEXT,species TEXT NOT NULL,breed TEXT,age TEXT,weight TEXT,sex TEXT,color TEXT,birthDate TEXT,status TEXT NOT NULL); INSERT INTO pets(id,name,species,status) VALUES(42,'Legacy ficticio','Perro','normal')`);db.close()
 boot(legacy);db=new DatabaseSync(legacy);const row=db.prepare('SELECT ownerId,publicId FROM pets WHERE id=42').get();assert.equal(row.ownerId,null);assert.match(row.publicId,/^[0-9a-f-]{36}$/);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);db.close()
 boot(legacy);db=new DatabaseSync(legacy);assert.equal(db.prepare('SELECT publicId FROM pets WHERE id=42').get().publicId,row.publicId);assert.equal(db.prepare('SELECT ownerId FROM pets WHERE id=42').get().ownerId,null);db.close();console.log('PASS migración incremental: legado sin dueño, UUID estable y FK válidas')
 const seeded=join(dir,'seeded.db');boot(seeded,'1');db=new DatabaseSync(seeded);db.exec('PRAGMA foreign_keys=ON');assert.ok(db.prepare('SELECT COUNT(*) n FROM pets WHERE ownerId IS NOT NULL').get().n>0);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);db.exec('DELETE FROM pets; DELETE FROM alerts;');db.close();boot(seeded,'1');db=new DatabaseSync(seeded);assert.equal(db.prepare('SELECT COUNT(*) n FROM pets').get().n,0);assert.equal(db.prepare('SELECT COUNT(*) n FROM alerts').get().n,0);db.close();console.log('PASS seed ficticio explícito: no reaparece tras borrar y reiniciar')
}finally{rmSync(dir,{recursive:true,force:true})}
