import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Thandolwami Mashele"
        description="The requested page could not be found."
      />
      <section className="flex min-h-[75vh] items-center bg-transparent pt-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="font-tech text-[#64CEFB]">404</p>
          <h1 className="section-heading mt-4">
            Page not <span className="text-[#64CEFB]">found.</span>
          </h1>
          <p className="body-copy mt-5">
            The page you&apos;re looking for doesn&apos;t exist or may have
            been moved.
          </p>
          <Link
            to="/"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-6 py-3 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black"
          >
            <ArrowLeft className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
        </div>
      </section>
    </>
  );
}
