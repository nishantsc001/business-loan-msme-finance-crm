// Strictly server-side CRM access control configuration.
// Only emails explicitly listed here are permitted to authenticate into the CRM.
export const AUTHORIZED_CRM_EMAILS: string[] = [
  'goikant77@gmail.com',
];

export const CRM_ACCESS_PASSWORD = process.env.CRM_ADMIN_PASSWORD || '110me007';

export function isAuthorizedCrmEmail(email: string): boolean {
  const normalized = (email || '').toLowerCase().trim();
  return AUTHORIZED_CRM_EMAILS.includes(normalized);
}
