import { ArrowUpRight } from "lucide-react";
import { contactDetails } from "@/data/site";

export function Booking() {
  return (
    <aside className="booking" id="booking" aria-label="Session prices">
      <div><span>2 hours minimum</span><span>from <strong>€250</strong></span></div>
      <a className="action" href={contactDetails.whatsapp} target="_blank" rel="noopener noreferrer">
        Enquire on WhatsApp <ArrowUpRight size={18} />
      </a>
      <p>We’ll confirm your date and price by message.</p>
    </aside>
  );
}
