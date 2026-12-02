import React from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | Soul Space",
  description:
    "Read how Soul Space handles personal information and protects your privacy.",
  path: "/privacy-policy",
});

const lastUpdated = "August 17, 2026";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl md:text-2xl font-bold text-[#01292D]">{title}</h2>
      {children}
    </section>
  );
}

function PrivacyPolicyPage() {
  return (
    <div className="container py-32 space-y-10 page">
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-[#01292D]">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last updated: {lastUpdated}
        </p>
      </div>

      <Section title="1. Introduction">
        <p>
          Soul Space (“we”, “our”, “us”) is committed to protecting your privacy.
          This Privacy Policy explains how we collect, use, disclose, and
          safeguard your personal information when you use the Soul Space mobile
          application. Soul Space is a social communication platform designed for
          real-time audio and video interaction, community connection, and
          personal growth content. By using our services, you agree to the
          practices described in this policy.
        </p>
      </Section>

      <Section title="2. Information We Collect">
        <p>We may collect the following categories of information:</p>
        <ul>
          <li>
            <strong>Account information:</strong> your name, email address,
            phone number, and password when you register.
          </li>
          <li>
            <strong>Profile information:</strong> details you choose to provide
            in your profile, such as interests, bio, and preferences.
          </li>
          <li>
            <strong>Real-Time Communication Data:</strong> Our app uses audio
            and video signals to enable live communication between users. This
            data is processed in real-time and is not stored on our servers.
          </li>
          <li>
            <strong>Usage information:</strong> how you interact with the app,
            including rooms joined and content viewed.
          </li>
          <li>
            <strong>Device and technical data:</strong> IP address and device
            identifiers collected automatically for app functionality.
          </li>
        </ul>
      </Section>

      <Section title="3. How We Use Your Information">
        <p>We use your information to:</p>
        <ul>
          <li>Provide and personalize our social communication services.</li>
          <li>Facilitate high-quality audio and video connections.</li>
          <li>Communicate with you about your account and safety updates.</li>
          <li>Ensure the security of our platform and prevent fraud.</li>
          <li>Comply with legal obligations.</li>
        </ul>
      </Section>

      <Section title="4. How We Share Your Information">
        <p>
          We do not sell your personal information. We only share it in the
          following circumstances:
        </p>
        <ul>
          <li>With other users as part of your public social profile.</li>
          <li>
            With trusted service providers (such as Agora) to facilitate
            communication services.
          </li>
          <li>When required by law or to protect the safety of our users.</li>
        </ul>
      </Section>

      <Section title="5. Data Security">
        <p>
          We implement appropriate technical measures to protect your
          information. While we strive to safeguard your data, no method of
          electronic transmission is 100% secure.
        </p>
      </Section>

      <Section title="6. Data Retention">
        <p>
          We retain your personal information only for as long as necessary to
          provide our social services, resolve disputes, and enforce our
          agreements.
        </p>
      </Section>

      <Section title="7. Your Rights and Choices">
        <p>
          You have the right to access, update, or delete your personal
          information. You may also withdraw camera and microphone permissions
          at any time through your device settings.
        </p>
      </Section>

      <Section title="8. Children&apos;s Privacy">
        <p>
          Our services are not directed to children under the age of 13, and we
          do not knowingly collect personal information from children.
        </p>
      </Section>

      <Section title="9. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. We will notify
          you of any changes by updating the &quot;Last updated&quot; date.
        </p>
      </Section>

      <Section title="10. Contact Us">
        <p>If you have any questions, please contact us:</p>
        <ul>
          <li>Email: hasan.abid047@gmail.com</li>
          <li>Website: https://soulspaceltd.com</li>
        </ul>
      </Section>
    </div>
  );
}

export default PrivacyPolicyPage;
