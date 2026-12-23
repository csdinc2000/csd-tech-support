/**
 * Technician assignment for CRM jobs. Adds `crm_jobs.assigned_user_id`, a real
 * foreign key to `users`, so a job's technician is a verifiable account rather
 * than free text. The legacy `assigned_to` text column is kept for history.
 * Idempotent: safe to re-run on every boot.
 */
import { pool } from "../db";

export const CRM_JOB_ASSIGNEE_MIGRATION_SQL = `
ALTER TABLE crm_jobs ADD COLUMN IF NOT EXISTS assigned_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_crm_jobs_assigned_user ON crm_jobs(assigned_user_id) WHERE assigned_user_id IS NOT NULL;
`;

export async function applyCrmJobAssigneeMigration(): Promise<void> {
  await pool.query(CRM_JOB_ASSIGNEE_MIGRATION_SQL);
}
