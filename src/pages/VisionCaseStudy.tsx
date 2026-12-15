import { Link } from 'react-router-dom';

export default function VisionCaseStudy() {
  return (
    <article className="page-shell">
      <div className="container mx-auto px-4 sm:px-6">
        <p className="eyebrow">Case study / Production computer vision</p>
        <h1 className="display-title mt-7 max-w-4xl">Speeding up a multi-agent vision pipeline</h1>
        <p className="body-copy mt-8 max-w-3xl">By Sivagireeswaran S, Generative AI Software Engineer at LTIMindtree, Chennai.</p>
        <div className="mt-12 max-w-3xl space-y-10 border-t rule pt-10">
          <section>
            <h2 className="text-ink text-2xl font-semibold">The problem</h2>
            <p className="body-copy mt-4">The image-analysis workflow ran independent inference stages one after another. For a platform supporting more than 4,000 internal users, a workflow that took around three minutes slowed down day-to-day work.</p>
          </section>
          <section>
            <h2 className="text-ink text-2xl font-semibold">What I built</h2>
            <p className="body-copy mt-4">I used Python and LangGraph to run independent stages in parallel, then brought their outputs together before returning the result. AWS Bedrock ran the multimodal inference, and a FastAPI backend exposed the workflow. The service ran in Docker on Amazon EKS.</p>
          </section>
          <section>
            <h2 className="text-ink text-2xl font-semibold">The result</h2>
            <p className="body-copy mt-4">Processing time dropped from about 180 seconds to under 60 seconds. The improvement came from running independent work at the same time rather than treating every step as a dependency.</p>
          </section>
          <p className="body-copy text-sm">This summary omits client names, source code and internal data.</p>
          <Link className="editorial-link" to="/portfolio">Explore more projects</Link>
        </div>
      </div>
    </article>
  );
}
