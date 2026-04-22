import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Awards } from "@/components/Awards";
import { Philosophy } from "@/components/Philosophy";
import { Menu } from "@/components/Menu";
import { WhyUs } from "@/components/WhyUs";
import { Partners } from "@/components/Partners";
import { Testimonials } from "@/components/Testimonials";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Location } from "@/components/Location";

export function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Awards />
      <Philosophy />
      <Menu preview />
      <WhyUs />
      <Partners />
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-4">
          <p className="text-ink-muted text-sm uppercase tracking-wider font-semibold">
            Lo que dicen nuestros comensales
          </p>
          <GoogleReviewsBadge />
        </div>
      </section>
      <Testimonials />
      <Location />
      <FAQ />
      <Contact />
    </>
  );
}
