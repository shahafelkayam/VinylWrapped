// The legal pages in English. he.tsx holds the same pages, section for section.
import { CoverChoice } from '../components/Consent.tsx';
import { MINIMUM_AGE, OPERATOR } from '../lib/legal.ts';
import { href } from '../lib/router.ts';
import { Email, External, LegalTable, type LegalDocs } from './common.tsx';

export const en: LegalDocs = {
  privacy: {
    title: 'Privacy Policy',
    label: 'Privacy',
    intro: (
      <p>
        VinylWrapped is a free, non-commercial project run by {OPERATOR.name}. This page explains what personal data it collects, why, who else handles it and what you
        can do about it. In short: it collects what’s needed to run your account, shows your crate only to the people you choose, and has no ads, no analytics and no
        selling of data.
      </p>
    ),
    sections: [
      {
        heading: 'Who is responsible for your data',
        body: (
          <p>
            {OPERATOR.name}. For anything about your data, write to <Email />.
          </p>
        ),
      },
      {
        heading: 'What we collect',
        body: (
          <LegalTable
            head={['Data', 'Required?', 'What it’s for']}
            rows={[
              ['Username', 'Yes', 'Your public handle, and how you sign in.'],
              ['Email address', 'Yes', 'Our sign-in provider identifies accounts by email. It’s never shown to anyone. We use it only to confirm it’s you if you contact us, and for messages about your account. No newsletters or marketing.'],
              ['Password', 'Yes', 'Signing in. Stored only as a one-way hash by Supabase, so nobody at VinylWrapped can read it.'],
              ['Display name', 'No', 'Shown instead of your username, if you add one.'],
              ['Records and notes', 'Needed for the service', 'Your crate: the records you add and any notes you write.'],
              ['Spins', 'Needed for the service', 'Which record, the date and time with your time zone offset, and how it was logged (NFC sticker, website or added later). Your stats and Wrapped are calculated from these.'],
              ['Your choices', 'Yes', 'Who can see your crate, and which version of the Terms and this policy you agreed to and when.'],
              ['Security data', 'Automatic', 'Failed sign-in attempts per username, kept for about a day to stop password guessing. Supabase may log IP addresses and browser type when you sign in, and GitHub may log IP addresses when it serves the site.'],
            ]}
          />
        ),
      },
      {
        heading: 'Do you have to give us this data?',
        body: <p>No law requires you to. It’s your choice, but without a username, email and password we can’t open an account for you. A display name and notes are always optional.</p>,
      },
      {
        heading: 'What we don’t collect',
        body: (
          <p>
            No precise location, contacts, photos, payment details, advertising IDs or analytics. An NFC sticker only holds a link: tapping it opens that page, and nothing else on your phone is read.
          </p>
        ),
      },
      {
        heading: 'Why we use it',
        body: (
          <p>
            To run your account, calculate your stats (this happens in your browser), show your crate to the people you’ve chosen, keep the service secure, answer your requests and meet legal duties. If
            you’re in the EU or UK, our legal bases are performing our agreement with you, our legitimate interest in security, and your consent for album covers.
          </p>
        ),
      },
      {
        heading: 'Who can see your data',
        body: (
          <>
            <p>You choose when you sign up, and can change it any time in Settings:</p>
            <ul>
              <li>
                <strong>Public:</strong> anyone with the link, even without an account.
              </li>
              <li>
                <strong>Members:</strong> anyone signed in to VinylWrapped. Anyone can create a free account, so treat this as “people who bothered to register”, not as friends.
              </li>
              <li>
                <strong>Private:</strong> only you.
              </li>
            </ul>
            <p>
              On Public and Members profiles, others see your username, display name, crate, notes, spins with their exact times, stats and Wrapped. <strong>Exact spin times can reveal your routine, such as when you’re home.</strong> If that concerns you, choose Private. Your email is never shown to anyone.
            </p>
          </>
        ),
      },
      {
        heading: 'Who else handles it',
        body: (
          <>
            <LegalTable
              head={['Service', 'What it does', 'What it receives']}
              rows={[
                ['Supabase', 'Database and sign-in', 'All your account data, plus your IP address and browser type when you connect.'],
                ['GitHub Pages', 'Serves the website', 'Your IP address.'],
                ['MusicBrainz (MetaBrainz Foundation)', 'Finds record details', 'What you type in the record search, the record you pick, and your IP address. Only when you search for or add a record.'],
                ['Cover Art Archive and Internet Archive', 'Hosts album covers', 'Your IP address and which cover is requested. When you add a record, and to display covers if you’ve allowed them.'],
              ]}
            />
            <p>
              Links to other sites, such as Discogs, only contact them if you follow the link. We don’t sell your data or share it with advertisers. We’ll disclose it only if the law requires us to.
            </p>
          </>
        ),
      },
      {
        heading: 'Storage outside Israel',
        body: <p>These services run on servers outside Israel, including in the United States, so your data is transferred and stored there. You agree to this when you create an account.</p>,
      },
      {
        heading: 'How long we keep it',
        body: <p>Until you delete it or your account. Deleting your account immediately removes your profile, crate, spins and consent record from our database. Copies in our providers’ backups and logs are removed on their own schedules.</p>,
      },
      {
        heading: 'How it’s protected',
        body: <p>All connections use HTTPS. Rules inside the database mean an account can change only its own data and read other people’s only as their visibility setting allows. Passwords are hashed and repeated failed sign-ins are blocked. No website can promise perfect security; if a serious incident affects your data, we’ll act as the law requires.</p>,
      },
      {
        heading: 'Your rights',
        body: (
          <>
            <ul>
              <li>
                <strong>See and download your data:</strong> Settings › Your data › Download a backup.
              </li>
              <li>
                <strong>Correct it:</strong> your profile is in Settings, and each record can be edited on its page.
              </li>
              <li>
                <strong>Limit who sees it:</strong> change your visibility in Settings.
              </li>
              <li>
                <strong>Delete it:</strong> Settings › Account › Delete my account. This also withdraws your consent.
              </li>
            </ul>
            <p>
              For anything else, write to <Email />. You can also complain to the Israeli Privacy Protection Authority or, in the EU or UK, to your local data protection regulator.
            </p>
          </>
        ),
      },
      {
        heading: 'Children',
        body: <p>VinylWrapped is for people aged {MINIMUM_AGE} and over. If you believe a younger child has an account, tell us and we’ll remove it.</p>,
      },
      {
        heading: 'Changes to this policy',
        body: <p>The date on this page shows the latest version. If we change anything important, we’ll ask you to agree again the next time you use the site.</p>,
      },
    ],
  },

  cookies: {
    title: 'Cookie Policy',
    label: 'Cookies',
    intro: (
      <p>
        In short: VinylWrapped sets no cookies, and has no ads, analytics or tracking pixels. Your browser does store a few small items for the site, listed below.
      </p>
    ),
    sections: [
      {
        heading: 'What your browser stores',
        body: (
          <>
            <LegalTable
              head={['Name', 'What it’s for', 'How long', 'Type']}
              rows={[
                [<code key="a">vw.auth</code>, 'Keeps you signed in.', 'Until you sign out', 'Essential'],
                [<code key="c">vw.consent</code>, 'Remembers your album cover choice and when you made it.', 'Until you clear your browser data', 'Essential'],
                [<code key="s">vw.settings</code>, 'The weekend days you picked in Settings. Only created if you change them.', 'Until you clear your browser data', 'Your preference'],
              ]}
            />
            <p>These items live in your browser’s local storage rather than in cookies, but we list them because they work in a similar way. None of them is used for tracking or advertising. They’re either essential for what you asked for or set by your own action, so they don’t need separate consent.</p>
          </>
        ),
      },
      {
        heading: 'Album covers: your choice',
        body: (
          <>
            <p>
              Real album covers are hosted by the Cover Art Archive at the Internet Archive. When your browser loads one, those services can see your IP address, as with any website you visit. They stay off until you allow them, and you’ll see drawn sleeves instead. When we checked in November 2026, those image requests set no cookies, but we don’t control those services.
            </p>
            <CoverChoice lang="en" />
          </>
        ),
      },
      {
        heading: 'Trackers and embedded content',
        body: <p>There are no analytics, advertising or social media scripts, and no embedded videos, maps or “like” buttons. The fonts are hosted with the site. The site also has a security policy that blocks browsers from loading scripts or connecting to any service not named in our Privacy Policy, so nothing can be added by accident.</p>,
      },
      {
        heading: 'Clearing this data',
        body: <p>You can remove everything through your browser’s “clear site data” setting. You’ll be signed out and this choice will be asked again. Your account itself isn’t affected.</p>,
      },
    ],
  },

  terms: {
    title: 'Terms of Use',
    label: 'Terms',
    intro: <p>These terms apply to your use of VinylWrapped, a free, non-commercial website run by {OPERATOR.name}. Creating an account means you agree to them, so please read them first.</p>,
    sections: [
      {
        heading: 'Who can use VinylWrapped',
        body: <p>You must be at least {MINIMUM_AGE}. If you’re under 18, you need permission from a parent or guardian.</p>,
      },
      {
        heading: 'Your account',
        body: <p>Keep your password to yourself: you’re responsible for what happens under your account. Don’t choose a username that impersonates someone or uses a brand you don’t own. Password reset isn’t available yet, so if you lose your password, write to <Email /> from the address on the account.</p>,
      },
      {
        heading: 'Your content and who sees it',
        body: <p>What you add stays yours. You allow us to store it and show it as your visibility setting says, only so the service can work. On Public and Members profiles other people can see it, and we can’t control what they do with what they see. Don’t put private details in your notes, yours or anyone else’s.</p>,
      },
      {
        heading: 'Rules',
        body: (
          <ul>
            <li>Nothing illegal, hateful, harassing or that infringes someone’s rights.</li>
            <li>No sharing of other people’s personal details without their permission.</li>
            <li>No attacking the service, scraping it, overloading it, getting around its limits or accessing other accounts.</li>
            <li>Each account can hold up to 5,000 records and 100,000 spins.</li>
          </ul>
        ),
      },
      {
        heading: 'Album art and music data',
        body: (
          <p>
            Record details come from MusicBrainz, and album covers from the Cover Art Archive at the Internet Archive. Covers belong to their respective copyright owners. VinylWrapped doesn’t own them or copy them to its servers, and shows them only to identify the records in your crate. This information can be incomplete or wrong. See <a href={href('/credits')}>Credits</a> for details.
          </p>
        ),
      },
      {
        heading: 'Copyright complaints',
        body: (
          <p>
            If you hold rights in something shown here and want it removed, write to <Email /> with your name and contact details, what the work is, where it appears, and confirmation that you hold the rights. We’ll look into it promptly and remove what we should. Images stored at the Internet Archive can also be reported to <a href="mailto:info@archive.org">info@archive.org</a>, which removes them at the source.
          </p>
        ),
      },
      {
        heading: 'Not affiliated with anyone',
        body: <p>VinylWrapped is an independent project. It isn’t affiliated with, sponsored or endorsed by Spotify, MusicBrainz, Discogs, the Internet Archive, or any artist or label. Their names and trademarks belong to their owners.</p>,
      },
      {
        heading: 'NFC stickers',
        body: <p>VinylWrapped doesn’t sell stickers. Sticking anything on your records or sleeves is at your own risk, so choose a spot where it can’t cause damage.</p>,
      },
      {
        heading: 'The service comes as it is',
        body: <p>VinylWrapped is free and offered as is, without any guarantee. We may change, pause or end it at any time, and stats can contain mistakes. Keep your own copy of anything that matters to you: Settings › Your data › Download a backup.</p>,
      },
      {
        heading: 'Liability',
        body: <p>As far as the law allows, we aren’t liable for indirect damage or lost data arising from your use of the site. Nothing in these terms takes away rights you have by law that can’t be waived.</p>,
      },
      {
        heading: 'Closing accounts',
        body: <p>You can delete your account any time in Settings. We may suspend or close an account that breaks these terms or the law.</p>,
      },
      {
        heading: 'Changes to these terms',
        body: <p>We may update these terms. If a change is important, we’ll ask you to agree again the next time you use the site. If you don’t agree, you can delete your account.</p>,
      },
      {
        heading: 'Law and courts',
        body: <p>Israeli law applies, and the competent courts in Israel have jurisdiction, unless consumer protection law where you live gives you the right to go elsewhere.</p>,
      },
      {
        heading: 'Contact',
        body: (
          <p>
            {OPERATOR.name}: <Email />
          </p>
        ),
      },
    ],
  },

  accessibility: {
    title: 'Accessibility Statement',
    label: 'Accessibility',
    intro: <p>VinylWrapped should work for everyone, including people who use assistive technology, a keyboard or a phone. We aim to meet Israeli Standard 5568, which is based on the Web Content Accessibility Guidelines (WCAG) 2.0 at level AA.</p>,
    sections: [
      {
        heading: 'Current status',
        body: <p>We believe the site is partly conformant: we’ve fixed the problems we found, but it hasn’t been audited by a certified accessibility expert, and it hasn’t yet been tested with screen readers. The limitations we know about are listed below.</p>,
      },
      {
        heading: 'What we’ve done',
        body: (
          <ul>
            <li>The site can be used with a keyboard, with a visible focus indicator and a “Skip to main content” link.</li>
            <li>Each page has its own title, and headings, labels and landmarks are marked up for assistive technology.</li>
            <li>Images have text alternatives and purely decorative graphics are hidden from screen readers.</li>
            <li>Text colors were checked for contrast, and text can be enlarged with browser zoom.</li>
            <li>Every chart can be switched to a table of the same numbers.</li>
            <li>Wrapped slides can be paused, and don’t advance on their own if your device is set to reduce motion. Other animations are switched off too.</li>
            <li>The site works on phone and desktop screens.</li>
          </ul>
        ),
      },
      {
        heading: 'Known limitations',
        body: (
          <ul>
            <li>Album covers are described by their album and artist, not by what the artwork shows.</li>
            <li>Some charts contain many points that can each receive keyboard focus. The table view is quicker to navigate.</li>
            <li>The site’s interface is in English. The legal pages are in Hebrew and English.</li>
            <li>Tapping a sticker needs a phone with NFC. Without one, you can log a spin with the “Log a spin now” button on any record’s page.</li>
            <li>We can’t control the accessibility of other sites we link to, such as MusicBrainz and Discogs.</li>
          </ul>
        ),
      },
      {
        heading: 'How this was tested',
        body: <p>In November 2026, using automated checks (axe-core) on desktop and phone screen sizes, color contrast calculations, and scripted keyboard checks of the main flows in Chrome.</p>,
      },
      {
        heading: 'Physical accessibility',
        body: <p>VinylWrapped is an online service only. It has no offices or premises open to the public.</p>,
      },
      {
        heading: 'Found a problem? Tell us',
        body: (
          <>
            <p>
              Accessibility coordinator: <strong>{OPERATOR.name}</strong>, <Email />.
            </p>
            <p>Please tell us which page you were on, what happened, and which device and browser or assistive technology you use. We aim to reply within 14 days.</p>
          </>
        ),
      },
    ],
  },

  credits: {
    title: 'Credits and Copyright',
    label: 'Credits',
    intro: <p>Where everything on this site comes from, and who owns it.</p>,
    sections: [
      {
        heading: 'Design',
        body: <p>The logo, app icon, illustrations and drawn record sleeves were created for VinylWrapped.</p>,
      },
      {
        heading: 'Album covers',
        body: (
          <p>
            Covers come from the <External to="https://coverartarchive.org/">Cover Art Archive</External>, stored at the <External to="https://archive.org/">Internet Archive</External>. In the archive’s words: “All images are copyrighted by their respective copyright owners.” VinylWrapped doesn’t own them or copy them to its servers. It links to them only to identify the records in your crate, and only after you allow it. To have a cover removed, see the copyright complaints section of the <a href={href('/terms')}>Terms of Use</a>.
          </p>
        ),
      },
      {
        heading: 'Music data',
        body: (
          <p>
            Record details come from <External to="https://musicbrainz.org/">MusicBrainz</External>. Its core data is released under <External to="https://creativecommons.org/publicdomain/zero/1.0/">CC0</External>. Tags and genre associations are licensed under <External to="https://creativecommons.org/licenses/by-nc-sa/3.0/">CC BY-NC-SA 3.0</External>, which VinylWrapped uses non-commercially and passes on under the same license. See the <External to="https://musicbrainz.org/doc/About/Data_License">MusicBrainz data license</External>.
          </p>
        ),
      },
      {
        heading: 'Discogs',
        body: <p>Record pages may link to the same release on Discogs. VinylWrapped doesn’t use data or images from Discogs.</p>,
      },
      {
        heading: 'Fonts',
        body: <p>Shrikhand (Jonny Pinhorn), Monoton (Vernon Adams), Space Mono (the Space Mono Project Authors) and DM Sans (the DM Sans Project Authors), all under the SIL Open Font License 1.1 and hosted with the site.</p>,
      },
      {
        heading: 'Software',
        body: (
          <p>
            VinylWrapped is built with open-source software, including React and the Supabase client. Their license notices are in <a href="third-party-licenses.txt">this list</a>.
          </p>
        ),
      },
      {
        heading: 'Trademarks',
        body: <p>Names of artists, labels and services belong to their owners. VinylWrapped isn’t affiliated with or endorsed by any of them.</p>,
      },
    ],
  },
};
