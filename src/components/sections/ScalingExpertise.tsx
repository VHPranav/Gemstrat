import React from 'react';

// Who leads it: words only, set on the same four columns as the
// Advantage grid above
export default function ScalingExpertise() {
  return (
    <section
      id="leadership"
      aria-label="Leadership & Scaling Expertise"
      className="relative z-30 w-full bg-white px-[4vw] py-[clamp(72px,12svh,150px)] text-[#111]"
    >
      <div className="grid gap-4 lg:grid-cols-4 lg:gap-0">
        <p className="m-0 px-[1.4vw] text-[11px] uppercase tracking-[0.12em] text-[#777] lg:pt-3">Leadership</p>
        <h2 className="m-0 px-[1.4vw] font-frama text-[clamp(38px,5.4vw,92px)] font-normal leading-[0.98] tracking-[-0.055em] lg:col-span-3">
          Scaling <span className="text-[#a3a3a3]">expertise,</span>
          <br />
          building what lasts.
        </h2>
      </div>
      <div className="mt-[clamp(32px,6svh,72px)] grid gap-6 lg:grid-cols-4 lg:gap-0">
        <p className="m-0 px-[1.4vw] font-archivo text-[clamp(1.25rem,2vw,32px)] leading-[1.35] tracking-[-0.02em] lg:col-span-2 lg:col-start-2">
          Decades of experience and more than 500 projects helping businesses scale across enterprise architecture, marketing and technology, from startups to global enterprises.
        </p>
        <p className="m-0 px-[1.4vw] font-archivo text-[clamp(0.95rem,1.05vw,17px)] leading-[1.55] text-[#666]">
          Led by founder Deepak Suresh, Chief Enterprise Architect and the mind behind Webzgo and the Convergence Suite, bridging the gap between vision and execution.
        </p>
      </div>
    </section>
  );
}
