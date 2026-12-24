import type { Metadata } from "next";
import LegalShell from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy · Yarn House",
  description: "How the Yarn House app handles your information.",
};

export default function PrivacyPolicy() {
  return (
    <LegalShell
      title="Privacy Policy"
      effective="Effective date: December 6, 2026"
    >
      <p>
        This Privacy Policy explains how the Yarn House app (&ldquo;the
        app&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles your
        information. Yarn House is operated by Darak (&ldquo;we&rdquo;).
      </p>

      <div className="legal-callout">
        <strong>In short</strong>
        <p>
          Yarn House has no sign-up and no login. We do not collect your name,
          email, or any information that identifies you. Your game progress is
          stored only on your device. The app shows ads through Google AdMob,
          which may use your device&rsquo;s advertising identifier to show and
          measure ads; personalized ads are shown only where you have given
          consent. Purchases are handled by the Apple App Store or Google Play.
        </p>
      </div>

      <h2>1. Information we collect</h2>
      <p>
        We do not collect any personally identifiable information such as your
        name, email address, or phone number. There is no account to create and
        no sign-in.
      </p>
      <p>
        The following data is stored on your device. We do not read it or keep
        it on our servers:
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Where it lives</th>
              <th>What it is</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Game progress</td>
              <td>On your device</td>
              <td>Levels you have cleared and the level you are playing</td>
            </tr>
            <tr>
              <td>Items</td>
              <td>On your device</td>
              <td>How many in-game tools you have</td>
            </tr>
            <tr>
              <td>Settings</td>
              <td>On your device</td>
              <td>Tips you have already seen and similar preferences</td>
            </tr>
            <tr>
              <td>Purchase status</td>
              <td>On your device / Apple / Google</td>
              <td>Whether you have bought ad removal</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>All of this data is removed when you delete the app.</p>

      <h2>2. Advertising</h2>
      <p>
        Yarn House is free to play and shows ads, including rewarded ads you
        can choose to watch and full-screen ads between levels. Ads are served
        by Google AdMob, operated by Google LLC (USA). To show ads, measure how
        they perform, and prevent fraud, AdMob may collect the following from
        your device:
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>What it is</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Advertising identifier</td>
              <td>
                The Identifier for Advertisers (IDFA) on iOS, only if you allow
                tracking, or the Android advertising ID
              </td>
            </tr>
            <tr>
              <td>Device / environment</td>
              <td>
                Device model, OS version, app version, language, IP address and
                the approximate location derived from it
              </td>
            </tr>
            <tr>
              <td>Ad interactions</td>
              <td>Which ads were shown, watched, or tapped</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          Consent: If you are in the European Economic Area, the United Kingdom,
          or Switzerland, the app asks for your consent through Google&rsquo;s
          consent message before ads are personalized. On iOS, the app asks for
          permission to track through Apple&rsquo;s App Tracking Transparency
          prompt. If you do not give consent or permission, you will still see
          ads, but they will not be personalized.
        </li>
        <li>
          We do not receive or store your advertising identifier ourselves, and
          we do not combine ad data with information that identifies you.
        </li>
        <li>
          To learn how Google uses this data, see{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from sites or apps that use its
            services
          </a>
          .
        </li>
      </ul>

      <h2>3. Purchases</h2>
      <p>
        You can buy ad removal inside the app. Payments are processed by the
        Apple App Store or Google Play. Payment details such as your card number
        are handled by Apple or Google and are never shared with us. Whether you
        have made a purchase is checked with the store so it can be restored
        after reinstalling the app.
      </p>

      <h2>4. Analytics</h2>
      <p>
        The app does not currently use a separate analytics service. If we add
        one to understand how the game is played, we will update this policy
        before doing so.
      </p>

      <h2>5. Data processed by our providers</h2>
      <p>
        The app works with the services below. In doing so, each provider may
        automatically process limited technical data such as your IP address or
        device identifiers under its own privacy policy.
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Purpose</th>
              <th>Data that may be processed</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Apple Inc.</td>
              <td>App distribution, in-app purchases</td>
              <td>
                Payment and transaction data (not visible to us), device and
                usage data
              </td>
              <td>USA</td>
            </tr>
            <tr>
              <td>Google LLC (AdMob)</td>
              <td>Showing and measuring ads, consent message</td>
              <td>
                Advertising identifier, IP address, device data, ad
                interactions
              </td>
              <td>USA</td>
            </tr>
            <tr>
              <td>Google LLC (Google Play)</td>
              <td>App distribution, in-app purchases (Android)</td>
              <td>
                Payment and transaction data (not visible to us), device and
                usage data
              </td>
              <td>USA</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>For more on how these providers handle data, see:</p>
      <ul>
        <li>
          Apple:{" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.apple.com/legal/privacy/
          </a>
        </li>
        <li>
          Google:{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://policies.google.com/privacy
          </a>
        </li>
      </ul>

      <h2>6. Data retention</h2>
      <p>
        We do not collect or store your personal data on any server. Game data
        kept on your device is deleted when you delete the app. Data processed
        by Google for advertising is retained under Google&rsquo;s policies.
      </p>

      <h2>7. Cookies and tracking</h2>
      <p>
        The app does not use cookies. Advertising identifiers are used by Google
        AdMob as described in Section 2, and only for personalized ads where you
        have given consent or permission.
      </p>

      <h2>8. Your choices</h2>
      <ul>
        <li>
          iOS: You can allow or stop tracking at any time in Settings &gt;
          Privacy &amp; Security &gt; Tracking.
        </li>
        <li>
          Android: You can reset or delete your advertising ID in your
          device&rsquo;s Google settings under Ads.
        </li>
        <li>
          You can erase all game data stored on your device by deleting the
          app.
        </li>
        <li>
          For any other privacy question, contact us at the address below.
        </li>
      </ul>

      <h2>9. Children</h2>
      <p>
        Yarn House is not directed to children under the age of 13 (14 in
        Korea), and we do not knowingly collect personal information from
        children.
      </p>

      <h2>10. Contact</h2>
      <p>For questions or requests about privacy, contact:</p>
      <ul>
        <li>Operator: Darak</li>
        <li>
          Email: <a href="mailto:jennie.appreview@gmail.com">jennie.appreview@gmail.com</a>
        </li>
      </ul>

      <h2>11. Changes to this policy</h2>
      <p>
        If we change this Privacy Policy, we will post the update on this page.
      </p>

      <hr />
      <p className="text-sm text-zinc-500">
        Published: December 6, 2026
        <br />
        Effective: December 6, 2026
      </p>
    </LegalShell>
  );
}
