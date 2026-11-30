import HeroCameraZoom from "@/components/sections/hero/HeroCameraZoom";
import ServicesDotCells from "@/components/sections/features/ServicesDotCells";
import MetricsGrowFrame from "@/components/sections/metrics/MetricsGrowFrame";
import PricingTiltColumns from "@/components/sections/pricing/PricingTiltColumns";
import TestimonialHalftoneLead from "@/components/sections/testimonial/TestimonialHalftoneLead";
import FaqCellRows from "@/components/sections/faq/FaqCellRows";
import ContactSplitCell from "@/components/sections/contact/ContactSplitCell";
import LoaderFrameDraw from "@/components/loaders/LoaderFrameDraw";

export default function HomePage() {
  return (
    <>
      <LoaderFrameDraw introDelay={1} />

      <div id="hero" data-webild-section="HeroCameraZoom" data-webild-section-id="HeroCameraZoom-1" data-section="hero" data-scene>
        <HeroCameraZoom
          tag={{
            text: "AURA OPTICS • FLAGSHIP 102MP SENSOR",
            href: "#cameras"
          }}
          title="Unrivaled Detail. Captured in 8K."
          description="Experience cinema-grade 102MP clarity. Initial landscape view zooms out to reveal the 3D camera display screen — demonstrating pure optical performance."
          primaryButton={{
            text: "Explore Camera Lineup",
            href: "#cameras"
          }}
          secondaryButton={{
            text: "Sensor Specifications",
            href: "#specs"
          }}
        />
      </div>

      <div id="cameras" data-webild-section="ServicesDotCells" data-webild-section-id="ServicesDotCells-1" data-section="cameras">
        <ServicesDotCells
          title="Flagship Mirrorless & Cinema Systems"
          items={[
            {
              title: "AURA X1 Pro (102MP)",
              description: "Full-frame Quantum BSI sensor, 8K 60P ProRes RAW, and 16-stop dynamic range engineered for fine-art photography and commercial cinema.",
              button: {
                text: "View X1 Pro Specs",
                href: "#contact"
              }
            },
            {
              title: "AURA Cine-9 (6K RAW)",
              description: "Super35 cinema camera with dual-native ISO 800/3200, integrated electronic ND filters, and active silent cooling for high-end productions.",
              button: {
                text: "View Cine-9 Specs",
                href: "#contact"
              }
            },
            {
              title: "AURA Air-3 (Rangefinder)",
              description: "Ultra-compact 45MP titanium rangefinder camera. Tactile shutter dials, optical viewfinder, and hyper-crisp street optics.",
              button: {
                text: "View Air-3 Specs",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="specs" data-webild-section="MetricsGrowFrame" data-webild-section-id="MetricsGrowFrame-1" data-section="specs">
        <MetricsGrowFrame
          label="Engineered for perfection"
          title="Benchmark Optical Capabilities"
          items={[
            {
              value: 102,
              suffix: "MP",
              label: "BSI Quantum Resolution"
            },
            {
              value: 16,
              suffix: "Stops",
              label: "Dynamic Range Latitude"
            },
            {
              value: 8,
              suffix: "K 60P",
              label: "Internal ProRes RAW"
            },
            {
              value: 0.02,
              suffix: "s",
              label: "Phase AF Lock Speed"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltColumns" data-webild-section-id="PricingTiltColumns-1" data-section="pricing">
        <PricingTiltColumns
          label="Camera Kits & Outfits"
          title="Select Your Camera Configuration"
          description="Every AURA camera body comes with a 3-year warranty, pro priority maintenance, and 100GB cloud sync."
          items={[
            {
              title: "AURA Air-3 Body",
              description: "Compact 45MP rangefinder outfit for street and travel documentary photography.",
              price: "$2,499",
              period: "/ kit",
              features: [
                "45MP Full-Frame Sensor",
                "Compact Titanium Body",
                "Hybrid Optical EVF",
                "35mm f/1.8 Prime Lens",
                "3-Year Pro Warranty"
              ],
              button: {
                text: "Pre-Order Air-3",
                href: "#contact"
              }
            },
            {
              title: "AURA X1 Pro Kit",
              description: "Flagship 102MP studio and landscape cinema mirrorless system.",
              price: "$4,899",
              period: "/ kit",
              features: [
                "102MP BSI Quantum Sensor",
                "8K 60P 16-Bit RAW Video",
                "5-Axis In-Body Stabilization",
                "50mm f/1.2 Cinema Lens",
                "Priority Pro Repair Service"
              ],
              button: {
                text: "Pre-Order X1 Pro",
                href: "#contact"
              }
            },
            {
              title: "AURA Cine-9 Master",
              description: "Complete 6K production cinema package with triple cine prime lenses.",
              price: "$8,999",
              period: "/ kit",
              features: [
                "6K Super35 Dual-ISO Sensor",
                "Internal Electronic Variable ND",
                "PL & EF Mount Swappable",
                "3x Cine Primes (24/50/85mm)",
                "24/7 VIP On-Set Support"
              ],
              button: {
                text: "Pre-Order Cine-9",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialHalftoneLead" data-webild-section-id="TestimonialHalftoneLead-1" data-section="testimonial">
        <TestimonialHalftoneLead
          title="Trusted by World-Class Photographers"
          items={[
            {
              quote: "The 102MP resolution on the AURA X1 Pro captures micro-textures in landscape mountain walls that no other camera can match.",
              name: "Marcus Vance",
              role: "National Geographic Landscape Photographer",
              imageSrc: "https://images.pexels.com/photos/5523688/pexels-photo-5523688.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of landscape photographer Marcus Vance"
            },
            {
              quote: "We filmed an entire commercial campaign in 8K RAW. Shadow detail recovery and natural skin tones are cinema perfection.",
              name: "Sarah Lin",
              role: "Director of Photography, Apex Studios",
              imageSrc: "https://images.pexels.com/photos/14621721/pexels-photo-14621721.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of DP Sarah Lin"
            },
            {
              quote: "Dual-pixel eye tracking locks onto subjects instantly even at f/1.2 in dark runway environments. It's a game changer.",
              name: "Elena Rostova",
              role: "Editorial Fashion Photographer",
              imageSrc: "https://images.pexels.com/photos/16763371/pexels-photo-16763371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of fashion photographer Elena Rostova"
            },
            {
              quote: "Tactile mechanical dial controls paired with zero noise at high ISOs make the AURA Air-3 my favorite street camera ever.",
              name: "David K.",
              role: "Documentary Photojournalist",
              imageSrc: "https://images.pexels.com/photos/30138529/pexels-photo-30138529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of photojournalist David K"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCellRows" data-webild-section-id="FaqCellRows-1" data-section="faq">
        <FaqCellRows
          title="Frequently Asked Questions"
          items={[
            {
              title: "What lens mount does AURA Optics use?",
              description: "AURA cameras feature the universal AURA-Z short flange mirrorless mount, with zero-loss adapters for EF, PL, and M mounts."
            },
            {
              title: "Does the X1 Pro support internal RAW recording?",
              description: "Yes. The X1 Pro records internal 8K 60P ProRes RAW and 16-bit uncompressed CinemaRAW directly to dual CFexpress Type-B cards."
            },
            {
              title: "What is the dynamic range of the 102MP Quantum sensor?",
              description: "The BSI Quantum sensor achieves 16 full stops of dynamic range, preserving highlights and deep shadow tones simultaneously."
            },
            {
              title: "Are AURA camera bodies weather-sealed?",
              description: "All AURA camera bodies are machined from solid magnesium-titanium alloy and feature full weather sealing against rain, dust, and freezing temperatures down to -10°C."
            },
            {
              title: "What is included with pre-orders?",
              description: "Pre-orders include a complimentary 50mm f/1.2 lens, custom hard transport case, 3-year Pro Care warranty, and free worldwide priority shipping."
            },
            {
              title: "How does the landscape zoom showcase feature work?",
              description: "Our high-density EVF and LCD screen display full 100% 1-to-1 crop detail, letting you inspect focus accuracy and grain texture directly on camera."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactSplitCell" data-webild-section-id="ContactSplitCell-1" data-section="contact">
        <ContactSplitCell
          title="Reserve Your AURA Camera System"
          submitText="Reserve Camera Outfit"
          successText="Thank you! An AURA Optics specialist will contact you within 24 hours to finalize your reservation."
          imageSrc="https://images.pexels.com/photos/13826499/pexels-photo-13826499.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="AURA Camera lens and optic precision manufacturing"
          sendingText="Processing reservation..."
          errorText="Unable to send reservation, please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Organization or Studio Name",
            message: "Desired Camera Model & Lenses"
          }}
        />
      </div>
    </>
  );
}
