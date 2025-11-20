import Image from "next/image";
import Link from "next/link";

export default function JobsSection() {
  return (
    <section className="section-y" id="jobs">
      <div className="container-px mx-auto max-w-content">
        <div className="text-center max-w-2xl mx-auto">
          <div className="eyebrow">Career Opportunities</div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight" style={{ fontFamily: 'var(--font-poppins)' }}>Find your next opportunity</h2>
          <p className="mt-3 text-muted">
            Connect with healthcare professionals and find the perfect match for your career or staffing needs.
          </p>
        </div>
        <div className="mt-10 flex justify-center">
        {/* Find Jobs Card */}
        <div className="rounded-xl border border-black/5 dark:border-white/10 bg-surface hover:shadow-lg transition-shadow flex flex-col sm:flex-row max-w-6xl w-full overflow-hidden">
          <div className="sm:w-1/2 h-64 sm:h-auto">
            <Image
              src="https://workforce.ahu.edu/wp-content/uploads/2022/12/woman_young_sterile_processing_technician_cleaning_medical_supplies-scaled-1-1536x1024-1.webp"
              alt="Young sterile processing technician cleaning medical supplies"
              width={600}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="pt-6 pl-10 pr-8 pb-8 sm:w-1/2 flex flex-col">
            <h3 className="font-semibold mb-3 text-xl" style={{ fontFamily: 'var(--font-poppins)' }}>Find Jobs</h3>
            <p className="text-muted mb-6">
              Discover healthcare opportunities that match your skills and career goals. Browse positions from top healthcare facilities.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-base text-muted">
                <span className="w-2 h-2 bg-brand rounded-full mr-3"></span>
                <span><strong>Licensed Practical Nurse</strong> positions</span>
              </div>
              <div className="flex items-center text-base text-muted">
                <span className="w-2 h-2 bg-brand rounded-full mr-3"></span>
                <span><strong>Travel Sterile Processing Technicians</strong></span>
              </div>
              <div className="flex items-center text-base text-muted">
                <span className="w-2 h-2 bg-brand rounded-full mr-3"></span>
                Flexible scheduling options
              </div>
              <div className="flex items-center text-base text-muted">
                <span className="w-2 h-2 bg-brand rounded-full mr-3"></span>
                Competitive compensation packages
              </div>
            </div>
            <Link href="/jobs" className="w-full sm:w-auto px-8 h-11 rounded-md bg-[#017399] text-white font-semibold hover:bg-[#017399]/90 transition-colors flex items-center justify-center">
              Browse Jobs
            </Link>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
