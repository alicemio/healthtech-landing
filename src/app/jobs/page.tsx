import Link from "next/link";
import Image from "next/image";

export default function JobsPage() {
  const jobListings = [
    {
      id: 1,
      jobId: "100001",
      title: "Travel Sterile Processing Tech (SPT) - Surgical Services",
      location: "Syracuse, NY - Upstate University Hospital",
      type: "Travel Contract",
      salary: "$1,471 - $1,701 weekly",
      description: "Travel Sterile Processing Technician position at Upstate University Hospital in Syracuse, NY. Work in the Surgical Services department with 5x8 Mid shifts for 13 weeks.",
      requirements: [
        "Certified Sterile Processing Technician",
        "2+ years of sterile processing experience",
        "Surgical services experience preferred",
        "Ability to work 5x8 Mid shifts",
        "13-week travel commitment"
      ],
      posted: "September 22, 2025",
      openings: "2 Openings"
    },
    {
      id: 2,
      jobId: "2000001",
      title: "Travel LVN/LPN - Medical Surgical",
      location: "Rochester, NY - Rochester General Hospital",
      type: "Travel Contract",
      salary: "$1,741 - $1,971 weekly",
      description: "Travel Licensed Vocational Nurse/Licensed Practical Nurse position at Rochester General Hospital. Work in Medical Surgical unit with 4x12 Night shifts for 13 weeks.",
      requirements: [
        "Valid LVN/LPN license in New York",
        "2+ years of medical-surgical experience",
        "Night shift availability (4x12)",
        "BLS certification required",
        "13-week travel commitment"
      ],
      posted: "September 29, 2025",
      openings: "1 Opening"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb Navigation */}
      <div className="bg-surface border-b border-black/5 dark:border-white/10">
        <div className="container-px mx-auto max-w-content py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link 
              href="/" 
              className="text-muted hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <span className="text-muted">/</span>
            <span className="text-foreground font-medium">Job Listings</span>
          </nav>
        </div>
      </div>

      {/* Header Section */}
      <section className="section-y">
        <div className="container-px mx-auto max-w-content">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight" style={{ fontFamily: 'var(--font-poppins)' }}>
              Healthcare Job Opportunities
            </h1>
            <p className="mt-3 text-muted">
              Discover your next career opportunity in healthcare. Browse our current openings for Licensed Practical Nurses and Sterile Processing Technicians.
            </p>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="pb-20">
        <div className="container-px mx-auto max-w-content">
          <div className="grid gap-6">
            {jobListings.map((job) => (
              <div key={job.id} className="p-6 rounded-xl border border-black/5 dark:border-white/10 bg-surface hover:shadow-lg transition-shadow">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {job.title}
                    </h3>
                    <span className="text-sm text-muted font-mono bg-black/5 dark:bg-white/10 px-2 py-1 rounded">
                      Job ID: {job.jobId}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-3">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {job.location}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {job.type}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                      {job.salary}
                    </span>
                    {job.openings && (
                      <span className="flex items-center text-brand font-medium">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {job.openings}
                      </span>
                    )}
                    <span className="text-xs text-muted">Posted {job.posted}</span>
                  </div>
                  <p className="text-muted mb-4">{job.description}</p>
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-center text-sm text-muted">
                          <span className="w-1.5 h-1.5 bg-brand rounded-full mr-2"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-end">
                    <Link href="/application" className="w-32 h-11 rounded-md bg-brand text-white font-semibold hover:bg-brand/90 transition-colors flex items-center justify-center">
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Have Questions Section */}
          <div className="text-center mt-8">
            <p className="text-muted mb-2">
              Have questions?{" "}
              <Link href="/#contact" className="text-brand hover:text-brand/80 font-medium transition-colors">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
