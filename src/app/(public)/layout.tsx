import NavbarGeneral from "@/components/NavbarGeneral";
import FooterGeneral from "@/components/FooterGeneral";
import { FooterContactInfo } from "@/types";

// ─── Fallback ─────────────────────────────────────────────────────────────────

const FOOTER_FALLBACK: FooterContactInfo = {
  email: "hasan.abid047@gmail.com",
  address: "Your Office Address, Area, City, Country",
  contactNumber: "+880 17345634543242",
  facebookLink: "https://facebook.com",
  instagramLink: "https://instagram.com",
  linkedinLink: "https://linkedin.com",
  youtubeLink: "https://youtube.com",
};

// ─── Data fetcher ─────────────────────────────────────────────────────────────

async function getFooterData(): Promise<FooterContactInfo> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    return FOOTER_FALLBACK;
  }

  try {
    const res = await fetch(`${baseUrl}/landing-pages/footer_general`, {
      // Revalidate every hour; adjust to your cache strategy
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    // Guard against unexpected API shapes
    const value = json?.data?.value;
    if (!json?.success || !value) {
      throw new Error(json?.message ?? "Unexpected API response shape");
    }

    // Merge with fallback so missing fields never produce undefined
    return {
      email: value.email ?? FOOTER_FALLBACK.email,
      address: value.address ?? FOOTER_FALLBACK.address,
      contactNumber: value.contactNumber ?? FOOTER_FALLBACK.contactNumber,
      facebookLink: value.facebookLink ?? FOOTER_FALLBACK.facebookLink,
      instagramLink: value.instagramLink ?? FOOTER_FALLBACK.instagramLink,
      linkedinLink: value.linkedinLink ?? FOOTER_FALLBACK.linkedinLink,
      youtubeLink: value.youtubeLink ?? FOOTER_FALLBACK.youtubeLink,
    };
  } catch {
    // Log server-side; render gracefully with fallback
    return FOOTER_FALLBACK;
  }
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerData = await getFooterData();

  return (
    <div>
      <main>
        <NavbarGeneral />
        <div className="-mt-18">{children}</div>
        <FooterGeneral data={footerData} />
      </main>
    </div>
  );
}
