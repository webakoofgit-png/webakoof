import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact/contact-page";
import { absoluteUrl, organizationId, seo } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const settings = match.context.content?.settings;
    return seo(
      "Contact Our Pune Website Development & SEO Team",
      "Contact Webakoof by Praavi Consultants in Pune to discuss your website, e-commerce or SEO project and share your goals.",
      "/contact",
      settings?.address && settings.phone
        ? {
            "@type": "ProfessionalService",
            "@id": absoluteUrl("/#local-business"),
            name: "Webakoof",
            url: absoluteUrl("/contact"),
            address: settings.address,
            telephone: settings.phone,
            ...(settings.email ? { email: settings.email } : {}),
            parentOrganization: { "@id": organizationId },
          }
        : undefined,
    );
  },
  component: ContactPage,
});
