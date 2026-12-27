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
      effective="Effective date: December 27, 2026"
    >
      <p>
        This Privacy Policy explains how the Yarn House app (&ldquo;the
        app&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles your
        information. Yarn House is operated by Darak (&ldquo;we&rdquo;).
      </p>

      <div className="legal-callout">
        <strong>In short</strong>
        <p>
          Yarn House has no sign-up and no login, and we do not ask for your
          name, email, or phone number. Your game progress is saved on your
          device and, where available, in your own iCloud or Google backup. We
          use Google Analytics for Firebase to understand how the game is
          played and Firebase Crashlytics to fix crashes. The app shows ads
          through Google AdMob, which may use your device&rsquo;s advertising
          identifier. Purchases are handled by the Apple App Store or Google
          Play.
        </p>
      </div>

      <h2>1. Information we collect</h2>
      <p>
        There is no account to create and no sign-in, and the app does not ask
        for your name, email address, or phone number. The app does send
        technical and gameplay data, described in Sections 2 to 5, to the
        services that provide ads, analytics, and crash reports.
      </p>
      <p>
        The following game data is saved on your device. We do not keep a copy
        of it on servers of our own:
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
              <td>How many coins and in-game tools you have</td>
            </tr>
            <tr>
              <td>Settings</td>
              <td>On your device</td>
              <td>Language, sound, tips you have already seen, and similar preferences</td>
            </tr>
            <tr>
              <td>Purchase status</td>
              <td>On your device / Apple / Google</td>
              <td>Which one-time purchases you have made, such as ad removal</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          iOS: If iCloud is on for Yarn House, a copy of this game data is saved
          in your own iCloud account so you can continue after reinstalling or
          on another device. We cannot see it.
        </li>
        <li>
          Android: If device backup is on, Android may include this game data
          in your own Google backup. We cannot see it.
        </li>
        <li>
          Deleting the app removes the data on your device. Copies in your
          iCloud or Google backup are managed in your Apple or Google account
          settings.
        </li>
      </ul>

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
          prompt. If you do not give consent or permission where it is asked for,
          you will still see ads, but they will not be personalized.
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
        You can buy coins, item bundles, and the removal of ads between levels
        inside the app. Payments are processed by the Apple App Store or Google
        Play. Payment details such as your card number
        are handled by Apple or Google and are never shared with us. The app
        checks with the store which one-time purchases you have made so they can
        be restored after reinstalling the app.
      </p>
      <p>
        When a purchase is completed, the app records the product, price,
        currency, and the store&rsquo;s transaction number in Google Analytics
        (Section 4) so we can understand sales.
      </p>

      <h2>4. Analytics and crash reports</h2>
      <p>
        We use Google Analytics for Firebase to see how the game is played and
        where it is too hard, and Firebase Crashlytics to find and fix crashes.
        Both are operated by Google LLC (USA). They collect the following:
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
              <td>Gameplay</td>
              <td>
                Levels started, finished, or restarted, time played, tools and
                coins earned or used, ads watched, shop visits, and purchases
              </td>
            </tr>
            <tr>
              <td>App settings and status</td>
              <td>
                Language, highest level reached, and whether ads between levels
                have been removed
              </td>
            </tr>
            <tr>
              <td>App identifiers</td>
              <td>
                A random ID created for each installation of the app and, on
                iOS, the Identifier for Vendors (IDFV)
              </td>
            </tr>
            <tr>
              <td>Device / environment</td>
              <td>
                Device model, OS version, app version, and general location
                (such as country or city) derived from the IP address
              </td>
            </tr>
            <tr>
              <td>Crash reports</td>
              <td>
                What went wrong in the app, the level being played, and device
                state such as memory and storage size
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We do not use your advertising identifier for analytics, and we do not
        attach your name, email, or any account to this data.
      </p>
      <p>
        In the European Economic Area, the United Kingdom, and Switzerland:
      </p>
      <ul>
        <li>
          Analytics stays off until you have answered Google&rsquo;s consent
          message.
        </li>
        <li>
          App identifiers are used for analytics only if you consent. If you do
          not, the app may still send gameplay events to Google Analytics, but
          without app identifiers.
        </li>
        <li>We do not collect crash reports.</li>
      </ul>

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
              <td>App distribution, in-app purchases, iCloud saves</td>
              <td>
                Payment details (not visible to us), transaction data, device
                and usage data, game data saved in your iCloud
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
              <td>Google LLC (Firebase, Google Analytics)</td>
              <td>Analytics and crash reports</td>
              <td>
                Gameplay data, app identifiers, device data, general location,
                purchase records, crash reports
              </td>
              <td>USA</td>
            </tr>
            <tr>
              <td>Google LLC (Google Play)</td>
              <td>App distribution, in-app purchases, backup (Android)</td>
              <td>
                Payment details (not visible to us), transaction data, device
                and usage data, game data in your Google backup
              </td>
              <td>USA</td>
            </tr>
            <tr>
              <td>GitHub, Inc.</td>
              <td>Hosting new levels the app downloads, and this website</td>
              <td>IP address and basic request data</td>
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
        <li>
          Firebase:{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://firebase.google.com/support/privacy
          </a>
        </li>
        <li>
          GitHub:{" "}
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub General Privacy Statement
          </a>
        </li>
      </ul>

      <h2>6. Data retention</h2>
      <ul>
        <li>
          Game data on your device: until you delete the app. See Section 1 for
          copies in iCloud or Google backup.
        </li>
        <li>
          Analytics data linked to app identifiers: up to 14 months in Google
          Analytics. Combined statistics that do not identify a device may be
          kept longer.
        </li>
        <li>Crash reports: 90 days in Firebase Crashlytics.</li>
        <li>
          Advertising data: kept by Google under Google&rsquo;s policies.
        </li>
      </ul>

      <h2>7. Cookies and tracking</h2>
      <p>
        The app does not use cookies. Advertising identifiers are used by Google
        AdMob as described in Section 2. On iOS, the advertising identifier is
        available only if you allow tracking.
      </p>

      <h2>8. Your choices</h2>
      <ul>
        <li>
          European Economic Area, United Kingdom, and Switzerland: You can
          change your answer to the consent message at any time in the app,
          under Settings &gt; Privacy choices.
        </li>
        <li>
          iOS: You can allow or stop tracking at any time in Settings &gt;
          Privacy &amp; Security &gt; Tracking.
        </li>
        <li>
          Android: You can reset or delete your advertising ID in your
          device&rsquo;s Google settings under Ads.
        </li>
        <li>
          You can erase the game data stored on your device by deleting the
          app.
        </li>
        <li>
          iOS: You can stop saving to iCloud by turning Yarn House off in your
          iCloud settings.
        </li>
        <li>
          You can ask us about access to or deletion of analytics data by
          email. Because we do not know who you are, we may need details from
          you to find it, and may not always be able to.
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
        First published: December 6, 2026
        <br />
        Last updated and effective: December 27, 2026
      </p>
    </LegalShell>
  );
}
