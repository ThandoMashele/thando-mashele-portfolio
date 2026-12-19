import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { labExperiments } from '../data/lab';

export function LabDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const experiment = labExperiments.find((exp) => exp.slug === slug);

  if (!experiment) {
    return (
      <section className="mx-auto max-w-4xl bg-transparent px-6 pt-36 pb-24 lg:px-8">
        <PageMeta title="Experiment Not Found | Thandolwami Mashele" />
        <h1 className="section-heading">Experiment not found.</h1>
        <p className="body-copy mt-4">
          This Lab entry has not been published yet.
        </p>
        <Link
          to="/lab"
          className="mt-8 inline-flex items-center gap-2 font-body text-sm font-semibold text-[#64CEFB] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to The Lab</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={`${experiment.title} | The Lab — Thandolwami Mashele`}
        description={experiment.description}
      />

      <article className="mx-auto max-w-4xl bg-transparent px-6 pt-32 pb-24 lg:px-8">
        <Link
          to="/lab"
          className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#E2E8F0]/80 hover:text-[#64CEFB]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to The Lab</span>
        </Link>

        <div className="mt-8 bg-black/30 p-4">
          <p className="font-tech text-[#64CEFB]">
            {experiment.category} · {experiment.status} · {experiment.date}
          </p>
          <h1 className="section-heading mt-4">{experiment.title}</h1>
          <p className="body-copy mt-6">{experiment.description}</p>
        </div>

        <div className="mt-10 border-t border-white/15 pt-8">
          <p className="font-tech text-[#A8B5C7]">Stack</p>
          <p className="mt-2 font-body text-base text-white">
            {experiment.stack.join(' · ')}
          </p>

          {(experiment.repositoryUrl || experiment.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {experiment.repositoryUrl && (
                <a
                  href={experiment.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-body text-sm font-semibold text-white hover:border-[#64CEFB]"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                </a>
              )}
              {experiment.liveUrl && (
                <a
                  href={experiment.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-body text-sm font-semibold text-white hover:border-[#64CEFB]"
                >
                  <span>Live Prototype</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </>
  );
}
