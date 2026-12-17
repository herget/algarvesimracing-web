import type { Metadata } from "next";
import Link from "next/link";
import { Booking } from "@/components/booking";

export const metadata: Metadata = {
  title: "Pricing and booking",
  description: "Session prices and coaching at Algarve SimRacing in Portimão.",
};

export default function PricingPage() {
  return (
    <div className="frame home">
      <h1>Pricing and booking</h1>
      <div className="session">
        <Booking />
        <div className="description">
          <h2>Pro Experience</h2>
          <p>Book at least two hours for practice or race preparation. Up to two drivers can take turns on each simulator.</p>
          <p>Send your preferred date, time, number of drivers, race series and cars on WhatsApp. Let us know if you’re bringing a coach.</p>
          <Link href="/simulators" className="more">Compare simulators</Link>
          <h2>Coaching and telemetry</h2>
          <p><strong>AI coaching · €15 per hour</strong><br/>Get voice feedback on braking points and your racing line as you drive.</p>
          <p>Ask us about working with a coach or exporting telemetry to review your laps with an engineer.</p>
          <Link className="more" href="/faq">Session and cancellation questions</Link>
        </div>
      </div>
    </div>
  );
}
