#!/usr/bin/env node
/**
 * Hebdo shippe un build PWA complet dans dist/ (toutes les features).
 * Ce script vérifie que dist/ est prêt pour Capacitor sync.
 */
import { access, constants } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const index = join(root, 'dist', 'index.html')

try {
  await access(index, constants.R_OK)
  console.log('✓ dist/ prêt (index.html présent) — sync Capacitor OK')
} catch {
  console.error('✗ Manque dist/index.html. Restaure le dossier dist/ du dépôt.')
  process.exit(1)
}
