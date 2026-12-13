// Display labels for institute status values stored in the database.
// The DB keeps `accreditation_status`; public text uses quality-review wording.
const LABELS: Record<string, string> = {
  Accredited: 'Quality Reviewed Partner',
  Conditional: 'Conditional Partner',
  Pending: 'Review Pending',
  Rejected: 'Not Approved',
};

export function partnerStatusLabel(status: string | null | undefined): string {
  if (!status) return '-';
  return LABELS[status] ?? status;
}
