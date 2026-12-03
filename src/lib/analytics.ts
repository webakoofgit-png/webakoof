type ConversionEvent =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "generate_lead"
  | "consultation_click"
  | "portfolio_interaction"
  | "service_enquiry_click";

export function trackConversion(event: ConversionEvent) {
  (window as Window & { gtag?: (command: "event", name: ConversionEvent) => void }).gtag?.(
    "event",
    event,
  );
}

export function trackPublicLinkClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;
  const url = new URL(link.href);
  if (url.protocol === "tel:") trackConversion("phone_click");
  else if (url.protocol === "mailto:") trackConversion("email_click");
  else if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname))
    trackConversion("whatsapp_click");
  else if (url.origin === window.location.origin) {
    if (url.pathname.startsWith("/portfolio/")) trackConversion("portfolio_interaction");
    if (url.pathname === "/contact") {
      if (link.hasAttribute("data-consultation")) trackConversion("consultation_click");
      else if (
        link.classList.contains("action") &&
        window.location.pathname.startsWith("/services/")
      )
        trackConversion("service_enquiry_click");
    }
  }
}
