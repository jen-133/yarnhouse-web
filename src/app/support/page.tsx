import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "Support · Yarn House",
  description: "Get help with the Yarn House app.",
};

export default function Support() {
  return (
    <LegalShell title="Support" effective="Last updated: December 6, 2026">
      <p>
        Need help with Yarn House, have a question, or want to report a bug?
        We&rsquo;re happy to help.
      </p>

      <h2>Contact us</h2>
      <p>
        Email us at{" "}
        <a href="mailto:jennie.appreview@gmail.com">jennie.appreview@gmail.com</a>
        {" "}
        and we&rsquo;ll get back to you as soon as we can.
      </p>

      <h2>Before you write in</h2>
      <p>
        To help us resolve your issue faster, please include the following
        where relevant:
      </p>
      <ul>
        <li>Your device model and iOS or Android version</li>
        <li>The level number you were playing</li>
        <li>Steps to reproduce the issue, if it&rsquo;s a bug</li>
        <li>A screenshot or screen recording, if possible</li>
      </ul>

      <h2>Purchases</h2>
      <p>
        Purchases are handled by the Apple App Store or Google Play. If you
        reinstall the app or switch devices, you can restore a purchase from the
        app. Refunds follow Apple&rsquo;s or Google&rsquo;s refund policy.
      </p>

      <h2>Other resources</h2>
      <ul>
        <li>
          <Link href="/privacy">Privacy Policy</Link>
        </li>
      </ul>
    </LegalShell>
  );
}
