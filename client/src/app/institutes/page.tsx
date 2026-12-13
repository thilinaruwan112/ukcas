
import type { Metadata } from 'next';
import InstituteSearch from '@/components/institutes/InstituteSearch';

export const metadata: Metadata = {
    title: 'UKCAS Partner Directory',
    description: 'Search the UKCAS Partner Directory for education and training providers that have completed a UKCAS quality review under the UKCAS private quality assurance framework.',
};

export default function InstitutesPage() {
    return <InstituteSearch />;
}
