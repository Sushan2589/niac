'use client';

import AppointmentForm from '@/app/components/AppointmentForm';
import PageHero from '@/app/components/PageHero';

export default function AppointmentsPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        eyebrow="Case Filing & Secretariat"
        title="Schedule a Consultation"
        subtitle="Book a consultation with the Nepal International ADR Center Secretariat for institutional arbitration, mediation, or neutral appointment inquiries."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Appointments' },
        ]}
      />
      <div className="py-12 sm:py-16">
        <AppointmentForm />
      </div>
    </div>
  );
}
