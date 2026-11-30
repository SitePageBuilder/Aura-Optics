import { Outlet } from "react-router-dom";
import NavbarSplitLinks from "@/components/navbars/NavbarSplitLinks";
import FooterDashedColumns from "@/components/sections/footer/FooterDashedColumns";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSplitLinks
          brand="AURA OPTICS"
          navItems={[
            {
              name: "Cameras",
              href: "#cameras",
              count: "3"
            },
            {
              name: "Specs",
              href: "#specs"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          secondaryButton={{
            text: "Pre-Order",
            href: "#contact"
          }}
          primaryButton={{
            text: "Reserve X1 Pro",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDashedColumns
          brand="AURA OPTICS CO."
          columns={[
            {
              title: "Cameras",
              links: [
                {
                  text: "AURA X1 Pro (102MP)",
                  href: "#cameras"
                },
                {
                  text: "AURA Cine-9 (6K RAW)",
                  href: "#cameras"
                },
                {
                  text: "AURA Air-3 (Rangefinder)",
                  href: "#cameras"
                }
              ]
            },
            {
              title: "Technology",
              links: [
                {
                  text: "Quantum BSI Sensor",
                  href: "#specs"
                },
                {
                  text: "AI Phase AF System",
                  href: "#specs"
                },
                {
                  text: "System Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "FAQ & Manuals",
                  href: "#faq"
                },
                {
                  text: "Pro Photographer Support",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="Copyright © 2026 AURA Optics Co. All rights reserved."
          rights="All rights reserved."
          socials={[
            {
              icon: "Facebook",
              href: "#",
              label: "Facebook"
            },
            {
              icon: "Instagram",
              href: "#",
              label: "Instagram"
            },
            {
              icon: "Linkedin",
              href: "#",
              label: "LinkedIn"
            },
            {
              icon: "Twitter",
              href: "#",
              label: "X"
            }
          ]}
        />
      </footer>
    </div>
  );
}
