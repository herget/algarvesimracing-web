import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, MapPin } from "lucide-react";
import { Booking } from "@/components/booking";
import { StudioPhotos } from "@/components/studio-photos";
import { bp } from "@/lib/utils";

const stories = [
  { title: "Sérgio Sette Câmara", detail: "Coaching for a GT3 race weekend", image: "sette-camara-coaching.jpg", href: "https://www.instagram.com/p/DUYQGXAjDvP/" },
  { title: "Noah Killion", detail: "Preparing for Formula Winter Series", image: "noah-killion-algarve-simracing.png", href: "/community" },
  { title: "From simulator to circuit", detail: "How drivers use practice laps", image: "005-1-scaled-900x900-1.jpg", href: "/stories/why-sim-racing-helps-real-drivers" },
];

export default function HomePage() {
  return (
    <div className="frame home">
      <div className="headline">
        <h1>Sim racing in Portimão</h1>
        <Link className="location" href="/contact"><MapPin size={17}/> Algarve, Portugal</Link>
      </div>
      <StudioPhotos />
      <div className="session">
        <Booking />
        <div className="description">
          <h2>Inside the studio</h2>
          <p>Drive on one of two Simucube rigs, 15 minutes from the Algarve circuit. We’ll set up your seat and pedals before your first lap. Bring a friend and take turns, or book both rigs to race together.</p>
          <Link className="more" href="/simulators">Compare simulators <ChevronRight size={17}/></Link>
          <h2>Plan your session</h2>
          <p>Run iRacing with your own account, or try Assetto Corsa Competizione or rFactor 2. For race prep, bring your coach or ask us about coaching and telemetry. Simulator 1 also supports livestreams and podcasts.</p>
          <Link className="more" href="/pricing">Pricing and coaching <ChevronRight size={17}/></Link>
          <p>Planning a private event or team race? Tell us how many drivers are coming and when you’d like to visit.</p>
          <Link className="more" href="/contact">Contact the studio <ChevronRight size={17}/></Link>
        </div>
      </div>
      <section className="stories">
        <h2>Drivers at Algarve SimRacing</h2>
        <div>
          {stories.map(story => (
            <Link key={story.href} href={story.href}>
              <Image src={bp("/assets/" + story.image)} width={600} height={450} alt="" />
              <h3>{story.title} <ArrowUpRight size={18}/></h3>
              <p>{story.detail}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
