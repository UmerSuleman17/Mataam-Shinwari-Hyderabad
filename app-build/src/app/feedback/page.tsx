import type { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import FeedbackForm from '@/components/feedback/FeedbackForm';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Share feedback | Mataam Shinwari', robots: { index: false, follow: false }, referrer: 'no-referrer' };

export default async function FeedbackPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  const allowed = !!process.env.FEEDBACK_ACCESS_CODE && code === process.env.FEEDBACK_ACCESS_CODE;
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="site-shell max-w-2xl pb-14 pt-[calc(var(--site-header-height)+2.5rem)] sm:pb-20">
        <h1 className="font-playfair text-3xl text-charcoal sm:text-4xl">Share your experience</h1>
        <p className="mt-3 mb-7 text-main/80 sm:mb-9">Your feedback helps us make every visit better.</p>
        {allowed ? <FeedbackForm accessCode={code!} /> : <p>To leave feedback, please scan the QR code at the restaurant.</p>}
      </main>
      <Footer />
    </div>
  );
}
