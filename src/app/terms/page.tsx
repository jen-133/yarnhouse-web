import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "Terms of Service | Yarn House",
  description: "Terms for playing Yarn House and buying in-game items.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service" effective="Effective December 21, 2026">
      <p>
        These terms apply to your use of Yarn House, the color sort puzzle game.
        If you contact us about the game or these terms, use the details below.
      </p>

      <h2>1. Playing Yarn House</h2>
      <p>
        You may install and play Yarn House for personal entertainment under
        these terms and the applicable app store terms. Please use the game
        lawfully and respect the rights of others. You may not redistribute
        the app or its artwork without permission, except as permitted by law.
      </p>

      <h2>2. In-app purchases and virtual items</h2>
      <p>
        Yarn House offers optional purchases of digital items, including coins.
        The app store shows the price before you confirm and processes payment
        through Google Play or the Apple App Store, depending on your device.
        Purchased coins and items can be used only in Yarn House. They cannot
        be transferred to other players or exchanged for cash.
      </p>
      <p>
        For a refund, use the purchase support process for the store where you
        bought the item. If a purchase is missing from the game, contact us so
        we can help. Your rights to refunds and other remedies under applicable
        consumer law continue to apply.
      </p>

      <h2>3. Game progress and updates</h2>
      <p>
        Yarn House does not require a game account. Progress is saved on your
        device. If you clear app data, uninstall the game or switch devices,
        saved progress may be lost unless it can be recovered from a backup.
        We may release updates with new puzzles, fixes or gameplay changes.
      </p>

      <h2>4. Privacy and consumer rights</h2>
      <p>
        See the <Link href="/privacy">Privacy Policy</Link> for information about
        data handling. These terms do not limit any mandatory consumer rights,
        including those available to players in the European Economic Area and
        the United Kingdom.
      </p>

      <h2>5. Contact</h2>
      <p>
        For help with Yarn House or questions about these terms, email{" "}
        <a href="mailto:jennie.appreview@gmail.com">jennie.appreview@gmail.com</a>.
      </p>
    </LegalShell>
  );
}
