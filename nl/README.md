**Officiële website: [stop-arnaques.be](https://stop-arnaques.be/)**

**29 december 2026 — Onderzoek:** [nieuwe interne resultaten en beperkingen](../evidence/2026-12-29-research.md). De productiemomentopname hieronder blijft ongewijzigd.

# StopArnaques · Transparantie en afspraken

[Français](../README.md) · [English](../en/README.md) · [Auteur](../AUTHORS.md) · [Een veiligheidsprobleem melden](../SECURITY.md)

**Biala Darlinshy Dave, auteur en oprichter van [StopArnaques](https://stop-arnaques.be).** Deze onafhankelijke dienst voor burgers is gratis in België. Het is niet het portaal van de FOD Economie. Je hebt geen account nodig om een bericht te controleren.

**Wat kan ik zelf controleren?** De site publiceert cijfers en een contactadres voor beveiliging. Het script vergelijkt die cijfers met een gedateerd overzicht en controleert HTTP-headers. Het leest je berichten niet en voert de private testreeks niet opnieuw uit.

## De bewijzen controleren

Overzicht van **27 december 2026**, Belgische versie **a185fd25abcf**, privétest **Protect 1.1.0**. [Meetgegevens](../evidence/2026-12-27.json) · [Actuele openbare cijfers](https://stop-arnaques.be/api/public/facts)

Met Node.js 22 of recenter, zonder extra pakketten: `node verify.mjs` controleert de berekeningen offline. `node verify.mjs --live` leest drie openbare bronnen van de Belgische site. Een nieuwe versie, een verlopen contact of afwijkende cijfers vereisen een nieuwe controle. `node --test verify.test.mjs` test wanneer het script een resultaat afwijst.

| Bewijs | Reikwijdte |
|---|---|
| Openbaar controleerbaar | Vijf headers, contact en vervaldatum, cijfers van de versie die online staat. |
| Interne test | Classificaties, verwerkingstijden, ZIP-controles en gesimuleerde toestemmingstests. Private gevallen worden niet gepubliceerd. |
| Niet vastgesteld | Doeltreffendheid in de praktijk, wettelijke naleving, continue beschikbaarheid of onafhankelijke audit. |

## Wat betekent het resultaat?

Een geruststellend resultaat garandeert geen veiligheid. ‘Te controleren’ betekent dat er onvoldoende informatie is. Bij ‘verdacht’ of ‘gevaarlijk’ stop je en controleer je via een gekend kanaal. Een geweigerde invoer is geen oordeel. [Methode](https://stop-arnaques.be/nl/methodologie-en-werking) · [Resultaten en grenzen](https://stop-arnaques.be/nl/resultaten-en-grenzen)

De testreeks bevat **4.528 afzonderlijke gevallen**: 2.506 als fraude aangeduid en 2.022 legitieme gevallen. Zeven testrondes, deels gericht, leverden **22.468 oordelen** op zonder overtreding van de testcriteria. Dat is geen nauwkeurigheidsscore. De aparte testgroep is niet gebruikt voor de afstelling, maar is geen onafhankelijke representatieve steekproef.

Een sterke waarschuwing omvat ‘verdacht’ en ‘gevaarlijk’. In de referentieronde kregen **582 van 791** apart gehouden fraudegevallen een sterke waarschuwing: detectiegraad **73,6%**. De overige **209** kregen geen sterke waarschuwing; geen ervan werd als veilig beoordeeld. Bij **589** apart gehouden legitieme gevallen waren er **0** sterke waarschuwingen. Gemeten precisie: 582/582; foutpositieven: 0/589. Deze verhoudingen voorspellen geen toekomstige fouten.

| Aparte testgroep | Sterke waarschuwingen / gevallen |
|---|---:|
| Historische Franse berichten | 47/102 |
| Historische PhishTank-meldingen | 11/29 |
| FSMA-waarschuwingen | 110/110 |
| AMF-lijst | 104/126 |
| Synthetische varianten | 271/338 |

Deze groepen omvatten niet de volledige testreeks. De detector kan ook die lijsten gebruiken: de resultaten meten niet de ontdekking van onbekende dreigingen. Op 22 december werd 321/791 gemeld voor een andere versie. Vergelijken vereist hetzelfde protocol en dezelfde invoer; we leiden hier geen oorzakelijke verbetering uit af.

## Je keuzes en gegevens

Een controle vereist verwerking van de inhoud die je verstuurt. Deel nooit bankcodes, wachtwoorden of identiteitsdocumenten. Je browser bewaart aparte keuzes voor de optionele bezoekersmeting en de bijdrage aan de detector. Weigeren verhindert de controle niet. In een gesimuleerde browser gaf een eerste weigering **0 geladen analysetags en 0 wachtende gebeurtenissen**. Deze test bevestigt niet dat de intrekking op de live site werkt.

Servermetingen staan hier los van. Een dagelijkse identificatie afgeleid van een IP-adres is gepseudonimiseerd, niet anoniem. Ingestelde termijnen: 30 dagen voor bezoekersgebeurtenissen en 730 dagen voor dagtotalen. Het beleid vermeldt maximaal 90 dagen voor een vrijwillige bijdrage of melding en 30 dagen voor een bijlage met toestemming. Werkelijke verwijdering en logboeken van dienstverleners zijn hier niet gecertificeerd.

De site gebruikt sessiecookies voor accounts. Google is betrokken als je kiest voor aanmelden via Google of optionele analyse. Cloudflare helpt de site beschikbaar te maken. Zie [privacyvoorkeuren en beleid](https://stop-arnaques.be/nl/privacy-en-vertrouwelijkheid) voor ontvangers, rechten en verwijderingsverzoeken.

## Protect: privétest, geen garantie

De extensie vraagt toegang tot HTTP- en HTTPS-pagina’s voor controles. Toegang betekent geen systematische verzameling. Activering vereist toestemming. Het lezen van het getoonde webmailbericht en de adrescontrole op de server zijn optioneel en standaard uitgeschakeld. Een externe controle kan het domein en pad naar de gekozen editie sturen, zonder parameters of fragment. Een pad kan zelf gevoelige informatie bevatten. Ondertekende lijsten komen van de Belgische site en worden op integriteit gecontroleerd. Als de server niet beschikbaar is, blijven controles op het apparaat onderscheiden van de externe controle.

| Chrome-toestemming | Beoogd gebruik |
|---|---|
| activeTab, contextMenus | Het gekozen tabblad of de gekozen link controleren. |
| storage | Voorkeuren en beperkte geschiedenis op het apparaat bewaren. |
| declarativeNetRequest | Toegestane netwerkbescherming toepassen; de toestemming bewijst geen actieve blokkering. |
| alarms | Lijstupdates plannen. |
| downloads | Metadata van downloads controleren; dit is geen antivirusscan. |
| notifications | De gebruiker waarschuwen. |
| webNavigation | Reageren op paginawijzigingen. |

[Over Protect](https://stop-arnaques.be/nl/technologie-protect-privetest) · [Chrome-toestemmingen](https://developer.chrome.com/docs/extensions/reference/permissions-list). Het archief 1.1.0 is intern gecontroleerd. Afzonderlijke tests bewijzen niet dat elke browsersessie veilig is. Voor deze proef claimen we geen onafhankelijke meting van foutpositieven, verbruik of verbetering tussen versies.

## Beveiliging, correcties en toegankelijkheid

De HTTPS-controle ziet HSTS, CSP, Permissions-Policy, Referrer-Policy en X-Content-Type-Options. De code controleert invoer, sessie, toegang en aanvraagfrequentie. Dat bewijst niet dat er geen kwetsbaarheden zijn. [Beveiligingscontact](https://stop-arnaques.be/.well-known/security.txt) · [Redactioneel beleid](https://stop-arnaques.be/nl/redactioneel-beleid) · [Correctielogboek](https://stop-arnaques.be/nl/correctielogboek).

Een melding wordt niet automatisch een beschuldiging of regel. Betwist een resultaat via de bijbehorende feedback of [neem contact op](https://stop-arnaques.be/nl/mentions-en-contact) zonder gevoelige gegevens mee te sturen. Feitelijke correcties worden onderscheiden van vormwijzigingen.

Alle 339 pagina’s in de twee Belgische sitemaps gaven HTTP 200 bij een momentopname. De interne test mat 23,8 ms als mediaan en 231,7 ms op het 95e percentiel; dat zijn geen laadtijden voor gebruikers. Statische controles vervangen geen tests met toetsenbord, mobiele apparaten of schermlezers. We claimen geen WCAG-certificering.

## Updates

Herhaal de controles na belangrijke wijzigingen, dateer het nieuwe overzicht, controleer de drie vertalingen en laat de publicatie nalezen. Geen automatische publicatie. [Licentie](../LICENSE) · [Citatie](../CITATION.cff)
