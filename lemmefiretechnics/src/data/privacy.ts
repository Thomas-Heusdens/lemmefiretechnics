import type { Lang } from '../lib/locale';

// Text of the privacy policy page (/confidentialite, /nl/privacy, /en/privacy).
// A block is a paragraph (string) or a bullet list (string[]). E-mail addresses and
// www. addresses become links. Change `updated` whenever the content changes.

export type PrivacyBlock = string | string[];
export interface PrivacyPage {
  seoTitle: string;
  seoDescription: string;
  title: string;
  updated: string;
  intro: string;
  sections: { title: string; blocks: PrivacyBlock[] }[];
}

const EMAIL = 'david.leemans@fire.brussels';

export const privacy: Record<Lang, PrivacyPage> = {
  fr: {
    seoTitle: 'Politique de confidentialité',
    seoDescription:
      "Quelles données personnelles Lemme Fire Technics traite quand vous visitez le site ou remplissez le formulaire de contact, pourquoi, combien de temps, et vos droits.",
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 4 décembre 2026',
    intro:
      "Cette page explique quelles données personnelles sont traitées quand vous visitez lemmefiretechnics.be ou nous écrivez, pourquoi, et quels sont vos droits.",
    sections: [
      {
        title: 'Qui est responsable de vos données ?',
        blocks: [
          `Lemme Fire Technics BV, numéro d'entreprise (BCE) 0803.889.973, représentée par David Leemans. Pour toute question sur vos données : ${EMAIL}.`,
        ],
      },
      {
        title: 'Le formulaire de contact',
        blocks: [
          'Quand vous remplissez le formulaire, nous recevons :',
          ['votre nom ;', 'votre adresse e-mail ;', 'votre numéro de téléphone ;', 'la formation qui vous intéresse ;', 'votre message.'],
          "Ces données servent uniquement à répondre à votre demande et, si vous le souhaitez, à organiser la formation (devis, planning, facturation). Base légale : les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).",
          "Le message nous est transmis par le service d'envoi EmailJS, puis arrive dans notre boîte e-mail. Nous ne l'utilisons pas pour de la publicité, et nous ne le vendons ni ne le cédons à personne.",
          "Nous conservons ces échanges 3 ans après notre dernier contact. Si une formation est commandée, les documents comptables (devis, factures) sont conservés pendant la durée imposée par la loi.",
        ],
      },
      {
        title: 'Statistiques et mesure publicitaire, avec votre accord',
        blocks: [
          'Si vous les acceptez dans la bannière cookies, nous utilisons :',
          [
            'Google Analytics : pages consultées, provenance des visiteurs et type d’appareil, en chiffres globaux. Cookies _ga et _ga_*, conservés 2 ans.',
            'Google Ads : savoir si nos annonces Google mènent à une demande de contact. Cookies _gcl_*, conservés 90 jours.',
          ],
          "Ces outils sont fournis par Google Ireland Ltd. Base légale : votre consentement (article 6.1.a du RGPD). Sans votre accord, aucun de ces outils n'est chargé. Vous pouvez changer d'avis à tout moment avec le lien « Cookies » en bas de chaque page ; refuser supprime aussi les cookies déjà déposés.",
        ],
      },
      {
        title: 'Ce qui reste sur votre appareil',
        blocks: [
          "Votre choix de langue (lft_lang) et votre choix de cookies (lft_consent) sont enregistrés dans le stockage local de votre navigateur. Ce ne sont pas des cookies et ils ne quittent pas votre appareil. Votre choix de cookies vous est redemandé après 6 mois.",
        ],
      },
      {
        title: 'Hébergement du site',
        blocks: [
          "Le site est hébergé par Vercel Inc. Comme tout serveur web, il reçoit votre adresse IP et des informations techniques sur votre navigateur, pour afficher les pages et protéger le site contre les abus. Base légale : notre intérêt légitime à faire fonctionner un site sûr (article 6.1.f du RGPD).",
        ],
      },
      {
        title: 'Vidéos YouTube',
        blocks: [
          "Certaines pages proposent une vidéo hébergée sur YouTube. Elle ne se charge que si vous cliquez dessus ; YouTube (Google) peut alors déposer ses propres cookies, selon sa propre politique de confidentialité.",
        ],
      },
      {
        title: "Transferts hors de l'Union européenne",
        blocks: [
          "Vercel, EmailJS et Google peuvent traiter des données hors de l'Union européenne, notamment aux États-Unis. Ces transferts reposent sur le EU-U.S. Data Privacy Framework ou sur les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        title: 'Vos droits',
        blocks: [
          `Vous pouvez à tout moment demander l'accès à vos données, leur rectification, leur effacement ou leur portabilité, limiter leur traitement ou vous y opposer, et retirer votre consentement. Écrivez-nous à ${EMAIL} : nous répondons dans un délai d'un mois.`,
          "Si vous estimez que vos données ne sont pas traitées correctement, vous pouvez introduire une plainte auprès de l'Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles (www.autoriteprotectiondonnees.be).",
        ],
      },
      {
        title: 'Modifications',
        blocks: ['Si nous changeons la façon dont nous traitons vos données, cette page sera mise à jour et sa date modifiée.'],
      },
    ],
  },

  nl: {
    seoTitle: 'Privacybeleid',
    seoDescription:
      'Welke persoonsgegevens Lemme Fire Technics verwerkt wanneer u de site bezoekt of het contactformulier invult, waarom, hoe lang, en wat uw rechten zijn.',
    title: 'Privacybeleid',
    updated: 'Laatst bijgewerkt: 4 december 2026',
    intro:
      'Deze pagina legt uit welke persoonsgegevens worden verwerkt wanneer u lemmefiretechnics.be bezoekt of ons schrijft, waarom, en wat uw rechten zijn.',
    sections: [
      {
        title: 'Wie is verantwoordelijk voor uw gegevens?',
        blocks: [
          `Lemme Fire Technics BV, ondernemingsnummer (KBO) 0803.889.973, vertegenwoordigd door David Leemans. Voor elke vraag over uw gegevens: ${EMAIL}.`,
        ],
      },
      {
        title: 'Het contactformulier',
        blocks: [
          'Wanneer u het formulier invult, ontvangen wij:',
          ['uw naam;', 'uw e-mailadres;', 'uw telefoonnummer;', 'de opleiding die u interesseert;', 'uw bericht.'],
          'Deze gegevens dienen enkel om uw aanvraag te beantwoorden en, als u dat wenst, de opleiding te organiseren (offerte, planning, facturatie). Rechtsgrond: precontractuele maatregelen op uw verzoek (artikel 6.1.b AVG).',
          'Het bericht wordt via de verzenddienst EmailJS naar onze mailbox gestuurd. We gebruiken het niet voor reclame en verkopen of geven het aan niemand door.',
          'We bewaren deze uitwisselingen 3 jaar na ons laatste contact. Wordt er een opleiding besteld, dan worden de boekhoudkundige documenten (offertes, facturen) bewaard zolang de wet dat oplegt.',
        ],
      },
      {
        title: 'Statistieken en advertentiemeting, met uw toestemming',
        blocks: [
          'Als u ze aanvaardt in de cookiebanner, gebruiken we:',
          [
            "Google Analytics: bekeken pagina's, herkomst van bezoekers en type toestel, in totaalcijfers. Cookies _ga en _ga_*, 2 jaar bewaard.",
            'Google Ads: nagaan of onze Google-advertenties tot een contactaanvraag leiden. Cookies _gcl_*, 90 dagen bewaard.',
          ],
          'Deze tools worden geleverd door Google Ireland Ltd. Rechtsgrond: uw toestemming (artikel 6.1.a AVG). Zonder uw toestemming wordt geen enkele van deze tools geladen. U kunt op elk moment van gedachten veranderen via de link "Cookies" onderaan elke pagina; weigeren verwijdert ook de cookies die al geplaatst waren.',
        ],
      },
      {
        title: 'Wat op uw toestel blijft',
        blocks: [
          'Uw taalkeuze (lft_lang) en uw cookiekeuze (lft_consent) worden opgeslagen in de lokale opslag van uw browser. Het zijn geen cookies en ze verlaten uw toestel niet. Uw cookiekeuze wordt na 6 maanden opnieuw gevraagd.',
        ],
      },
      {
        title: 'Hosting van de site',
        blocks: [
          'De site wordt gehost door Vercel Inc. Zoals elke webserver ontvangt die uw IP-adres en technische informatie over uw browser, om de pagina\'s te tonen en de site tegen misbruik te beschermen. Rechtsgrond: ons gerechtvaardigd belang om een veilige site te laten werken (artikel 6.1.f AVG).',
        ],
      },
      {
        title: "YouTube-video's",
        blocks: [
          "Sommige pagina's bevatten een video die op YouTube staat. Die wordt pas geladen als u erop klikt; YouTube (Google) kan dan eigen cookies plaatsen, volgens zijn eigen privacybeleid.",
        ],
      },
      {
        title: 'Doorgifte buiten de Europese Unie',
        blocks: [
          'Vercel, EmailJS en Google kunnen gegevens buiten de Europese Unie verwerken, met name in de Verenigde Staten. Deze doorgiften steunen op het EU-U.S. Data Privacy Framework of op de standaardcontractbepalingen van de Europese Commissie.',
        ],
      },
      {
        title: 'Uw rechten',
        blocks: [
          `U kunt op elk moment inzage, verbetering, wissing of overdracht van uw gegevens vragen, de verwerking laten beperken of er bezwaar tegen maken, en uw toestemming intrekken. Schrijf ons op ${EMAIL}: we antwoorden binnen een maand.`,
          'Vindt u dat uw gegevens niet correct worden verwerkt, dan kunt u een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel (www.gegevensbeschermingsautoriteit.be).',
        ],
      },
      {
        title: 'Wijzigingen',
        blocks: ['Als we de manier waarop we uw gegevens verwerken veranderen, wordt deze pagina bijgewerkt en de datum aangepast.'],
      },
    ],
  },

  en: {
    seoTitle: 'Privacy Policy',
    seoDescription:
      'What personal data Lemme Fire Technics processes when you visit the site or fill in the contact form, why, for how long, and what your rights are.',
    title: 'Privacy Policy',
    updated: 'Last updated: 4 December 2026',
    intro:
      'This page explains what personal data is processed when you visit lemmefiretechnics.be or write to us, why, and what your rights are.',
    sections: [
      {
        title: 'Who is responsible for your data?',
        blocks: [
          `Lemme Fire Technics BV, company number (KBO/BCE) 0803.889.973, represented by David Leemans. For any question about your data: ${EMAIL}.`,
        ],
      },
      {
        title: 'The contact form',
        blocks: [
          'When you fill in the form, we receive:',
          ['your name;', 'your email address;', 'your phone number;', 'the course you are interested in;', 'your message.'],
          'This data is only used to answer your request and, if you wish, to organise the course (quote, schedule, invoicing). Legal basis: steps taken at your request before entering into a contract (Article 6(1)(b) GDPR).',
          'The message reaches our mailbox through the EmailJS sending service. We do not use it for advertising, and we do not sell or pass it on to anyone.',
          'We keep these exchanges for 3 years after our last contact. If a course is ordered, the accounting documents (quotes, invoices) are kept for as long as the law requires.',
        ],
      },
      {
        title: 'Statistics and ad measurement, with your consent',
        blocks: [
          'If you accept them in the cookie banner, we use:',
          [
            'Google Analytics: pages viewed, where visitors come from and device type, as overall figures. Cookies _ga and _ga_*, kept for 2 years.',
            'Google Ads: whether our Google ads lead to a contact request. Cookies _gcl_*, kept for 90 days.',
          ],
          'These tools are provided by Google Ireland Ltd. Legal basis: your consent (Article 6(1)(a) GDPR). Without your consent, none of these tools is loaded. You can change your mind at any time with the "Cookies" link at the bottom of every page; refusing also deletes cookies already set.',
        ],
      },
      {
        title: 'What stays on your device',
        blocks: [
          'Your language choice (lft_lang) and your cookie choice (lft_consent) are saved in your browser\'s local storage. They are not cookies and they never leave your device. You are asked for your cookie choice again after 6 months.',
        ],
      },
      {
        title: 'Hosting',
        blocks: [
          'The site is hosted by Vercel Inc. Like any web server, it receives your IP address and technical information about your browser, to show the pages and protect the site against abuse. Legal basis: our legitimate interest in running a secure site (Article 6(1)(f) GDPR).',
        ],
      },
      {
        title: 'YouTube videos',
        blocks: [
          'Some pages offer a video hosted on YouTube. It only loads when you click it; YouTube (Google) may then set its own cookies, under its own privacy policy.',
        ],
      },
      {
        title: 'Transfers outside the European Union',
        blocks: [
          'Vercel, EmailJS and Google may process data outside the European Union, in particular in the United States. These transfers rely on the EU-U.S. Data Privacy Framework or on the European Commission\'s standard contractual clauses.',
        ],
      },
      {
        title: 'Your rights',
        blocks: [
          `You can at any time ask to access, correct, delete or receive a copy of your data, restrict or object to its processing, and withdraw your consent. Write to us at ${EMAIL}: we reply within one month.`,
          'If you believe your data is not handled correctly, you can lodge a complaint with the Belgian Data Protection Authority, Rue de la Presse 35, 1000 Brussels (www.dataprotectionauthority.be).',
        ],
      },
      {
        title: 'Changes',
        blocks: ['If we change the way we process your data, this page will be updated and its date changed.'],
      },
    ],
  },
};
