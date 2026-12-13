'use client';

import { useI18n } from '@/context/i18n-provider';
import { partnerStatusLabel } from '@/lib/status-label';

export function StatusLabel({ status }: { status: string | null | undefined }) {
  const { t } = useI18n();
  if (!status) return <>-</>;
  const key = `Status.${status}`;
  const translated = t(key);
  return <>{translated === key ? partnerStatusLabel(status) : translated}</>;
}
