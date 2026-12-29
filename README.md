**Site officiel : [stop-arnaques.be](https://stop-arnaques.be/)**

**29 décembre 2026 — Recherche :** [nouveaux résultats internes et limites](evidence/2026-12-29-research.md). Le relevé de production ci-dessous reste inchangé.

# StopArnaques · Transparence et engagements

[English](en/README.md) · [Nederlands](nl/README.md) · [Auteur](AUTHORS.md) · [Signaler un problème de sécurité](SECURITY.md)

**Biala Darlinshy Dave, auteur et fondateur de [StopArnaques](https://stop-arnaques.be).** Ce service citoyen indépendant est gratuit en Belgique. Il n’est pas le portail du SPF Économie. Pour vérifier un message, aucun compte n’est nécessaire.

**Que puis-je vérifier moi-même ?** Le site publie ses chiffres et un contact de sécurité. Le script ci-dessous compare ces chiffres à un relevé daté et contrôle les en-têtes HTTP. Il ne consulte pas vos messages et ne reproduit pas le banc privé.

## Vérifier les preuves

Relevé du **27 décembre 2026**, version belge **a185fd25abcf**, pilote privé **Protect 1.1.0**. [Données du relevé](evidence/2026-12-27.json) · [Faits publics en ligne](https://stop-arnaques.be/api/public/facts)

Avec Node.js 22 ou plus récent, sans dépendance : `node verify.mjs` vérifie les calculs hors ligne. `node verify.mjs --live` consulte trois ressources publiques du site belge. Une nouvelle version, un contact expiré ou une différence de chiffres exige une nouvelle revue. `node --test verify.test.mjs` vérifie les refus du script.

| Preuve | Portée |
|---|---|
| Vérifiable publiquement | Présence de cinq en-têtes, contact et échéance, chiffres du contrôle de la version en ligne. |
| Test interne | Classement des cas, délais du moteur, vérification du ZIP, essais simulés de consentement. Les cas privés ne sont pas publiés. |
| Non établi | Efficacité en population réelle, conformité juridique, disponibilité continue et audit indépendant. |

## Que signifie le résultat ?

Un résultat rassurant ne garantit pas la sécurité. « À vérifier » signifie que les éléments ne suffisent pas. « Suspect » et « dangereux » demandent de suspendre l’action et de vérifier auprès du service concerné par un canal connu. Une entrée refusée n’est pas un verdict. [Méthode](https://stop-arnaques.be/methodologie-et-fonctionnement) · [Résultats et limites](https://stop-arnaques.be/resultats-et-limites)

Le banc comporte **4 528 cas distincts** : 2 506 classés frauduleux et 2 022 légitimes. Sept passages, dont certains ciblés, ont produit **22 468 verdicts** sans violation des critères du banc. Ce n’est pas un taux de réussite. La partie réservée au test est distincte du réglage, mais ne constitue pas un échantillon indépendant représentatif.

Une alerte forte regroupe « suspect » et « dangereux ». Sur le passage de référence, **582 sur 791** fraudes réservées ont déclenché une alerte forte : rappel **73,6 %**. Les **209** autres n’ont pas déclenché d’alerte forte ; aucune n’a été classée sûre. Sur **589** cas légitimes réservés, **0** alerte forte. Précision observée : 582/582 ; taux de faux positifs : 0/589. Ces fractions ne prédisent pas les erreurs futures.

| Sous-ensemble réservé | Alertes fortes / cas |
|---|---:|
| Messages français historiques | 47/102 |
| Signalements historiques PhishTank | 11/29 |
| Avertissements FSMA | 110/110 |
| Liste AMF | 104/126 |
| Variantes synthétiques | 271/338 |

Ces groupes ne couvrent pas tout le banc. Les listes peuvent aussi alimenter le détecteur : leur résultat ne mesure pas la découverte de menaces inconnues. Le relevé du 22 décembre indiquait 321/791 sur une autre version. Comparer les résultats exige le même protocole et les mêmes entrées ; aucun gain causal n’est déduit ici.

## Vos choix et vos données

L’analyse nécessite le traitement du contenu envoyé. Ne communiquez jamais de code bancaire, de mot de passe ou de pièce d’identité. Les préférences du navigateur séparent la mesure d’audience facultative et la contribution au détecteur. Refuser ne bloque pas la vérification. Dans un navigateur simulé, le refus initial a donné **0 balise analytique chargée et 0 événement en attente**. Le retrait sur le site en ligne n’est pas validé par ce test.

La mesure serveur reste distincte. Un identifiant quotidien dérivé de l’adresse IP est pseudonyme, pas anonyme. Durées configurées : 30 jours pour les événements de fréquentation et 730 jours pour les agrégats journaliers. La politique annonce jusqu’à 90 jours pour une contribution volontaire ou un signalement, 30 jours pour la copie jointe avec accord. Les purges effectives et les journaux des prestataires ne sont pas certifiés ici.

Le site utilise des cookies de session pour les comptes. Google intervient si vous choisissez sa connexion ou la mesure facultative. Cloudflare assure notamment la diffusion du site. Consultez les [préférences et la politique de confidentialité](https://stop-arnaques.be/vie-privee-et-confidentialite) pour les destinataires, les droits et les demandes de suppression.

## Protect : pilote privé, pas une garantie

L’extension demande l’accès aux pages HTTP et HTTPS pour ses contrôles. Cette capacité n’équivaut pas à une collecte systématique. L’activation exige un accord. La lecture du message affiché dans la messagerie web et la vérification d’adresse par le serveur sont facultatives, désactivées par défaut. La vérification distante peut transmettre le domaine et le chemin à l’édition choisie, sans paramètres ni fragment. Un chemin peut lui-même contenir des informations sensibles. Les listes signées sont téléchargées depuis le site belge ; leur intégrité est vérifiée. En cas d’indisponibilité, les contrôles sur l’appareil restent distincts de la vérification distante.

| Permission Chrome | Utilité prévue |
|---|---|
| activeTab, contextMenus | Vérifier l’onglet ou le lien choisi. |
| storage | Conserver les préférences et l’historique limité sur l’appareil. |
| declarativeNetRequest | Appliquer les protections réseau autorisées ; la permission seule ne prouve pas un blocage actif. |
| alarms | Planifier le renouvellement des listes. |
| downloads | Examiner les métadonnées des téléchargements ; ce n’est pas une analyse antivirus. |
| notifications | Avertir l’utilisateur. |
| webNavigation | Réagir aux changements de page. |

[Présentation de Protect](https://stop-arnaques.be/technologie-protect-test-prive) · [Permissions Chrome](https://developer.chrome.com/docs/extensions/reference/permissions-list). L’archive 1.1.0 a été contrôlée en interne. Les tests isolés ne prouvent pas la sécurité de chaque navigation. Aucune mesure indépendante de faux positifs, de consommation ou de gain entre versions n’est revendiquée pour ce pilote.

## Sécurité, corrections et accessibilité

Le contrôle HTTPS constate HSTS, CSP, Permissions-Policy, Referrer-Policy et X-Content-Type-Options. Le code comporte des contrôles d’entrée, de session, d’accès et de débit. La présence de ces protections ne prouve pas l’absence de faille. [Contact de sécurité](https://stop-arnaques.be/.well-known/security.txt) · [Politique éditoriale](https://stop-arnaques.be/politique-editoriale) · [Journal des corrections](https://stop-arnaques.be/journal-des-corrections).

Un signalement ne devient pas automatiquement une accusation ou une règle. Pour contester un résultat, utilisez le retour associé ou le [contact du projet](https://stop-arnaques.be/mentions-et-contact) sans joindre de données sensibles. Les corrections factuelles sont distinguées des changements de forme.

Les 339 pages des deux plans de site belges ont répondu HTTP 200 lors d’un contrôle ponctuel. Le banc interne a mesuré 23,8 ms en médiane et 231,7 ms au 95e centile : ce ne sont pas des temps de chargement utilisateur. Les contrôles statiques des commandes du détecteur ne remplacent pas des essais au clavier, sur mobile ou avec un lecteur d’écran. Aucune certification WCAG n’est revendiquée.

## Mise à jour

Après une évolution importante, refaire les contrôles, dater le nouveau relevé, vérifier les trois traductions et faire relire les éléments publiables. Aucune publication automatique. [Licence](LICENSE) · [Citation](CITATION.cff)
