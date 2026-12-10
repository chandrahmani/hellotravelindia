export const business = {
  name: "Hello Travel India",
  logo: "/brand/hello-travel-india.png",
  phones: ["+91 7006036459", "+91 9906755156"],
  email: "hellotravelsindia@gmail.com",
  googleBusinessUrl: "https://share.google/mg3q4YykoseulZx5O",
  address: "Nowgam, Near Railway Station, Srinagar, Jammu & Kashmir 190015",
  destinations: [
    "Dal Lake (Srinagar)",
    "Gulmarg",
    "Pahalgam",
    "Sonmarg",
    "Doodhpathri",
    "Gurez Valley",
  ],
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://hellotravelindia.com").replace(/\/$/, ""),
} as const;

export const primaryPhoneDigits = business.phones[0].replace(/\D/g, "");
export const primaryPhoneHref = `tel:${primaryPhoneDigits}`;
export const whatsappHref = `https://wa.me/${primaryPhoneDigits}`;
