
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { VerifyCertificatePageClient } from './VerifyCertificatePageClient';

export const metadata: Metadata = {
    title: 'Verify Certificate',
    description: 'Use the UKCAS verification tool to check whether a certificate record exists in the UKCAS system using its unique ID.',
};

export default function VerifyCertificatePage() {
    return (
        <Suspense fallback={null}>
            <VerifyCertificatePageClient />
        </Suspense>
    );
}
