# Revue critique du produit, 28 novembre 2026

Demandée par le propriétaire : « de proto stylé à quelque chose de réellement
fonctionnel ». Revue faite par le lead en lisant les données, le code et les
pages servies en local. Ce n'est pas un avis juridique.

## 1. Verdict en une phrase

Le site **impressionne en démo** mais **personne ne peut encore s'en servir
pour son vrai travail**. Il y a trois raisons à cela : rien n'est partagé ni
sauvegardé hors du navigateur, le registre ne couvre qu'une petite partie du
droit, et plusieurs moteurs (veille, risque pays) produisaient des résultats
faux sans que l'interface le laisse voir.

## 2. Ce que la revue a trouvé (avec preuves)

### Défauts de logique : corrigés aujourd'hui, sur branche, à fusionner

| Outil | Défaut | Preuve | Correctif |
|---|---|---|---|
| RegWatch | Les vieilles pages de référence BNB (dont « Brexit ») étaient datées du jour de leur première lecture (14 nov.) et présentées comme des nouveautés | 55 pages `nbb-aml-guidance` sans date de publication, classées « lignes directrices finales » | `max/regwatch-relevance` : une page sans date n'apparaît que si elle change |
| RegWatch | Le mot « CFSP » suffisait pour classer un acte en « sanctions » : missions militaires, Académie diplomatique, OIAC… | 20 premiers éléments du fil = actes PESC | Règle supprimée et sources réétiquetées. Les actes de sanctions passent derrière les textes AML. Résultat : le top 20 devient AMLA et textes AML de l'UE |
| Risque pays | Moyenne pondérée sans plancher légal : un pays de la liste européenne à haut risque pouvait sortir « Faible » | Vanuatu 3,45 = Faible ; Monaco, Trinité-et-Tobago, Îles Vierges britanniques = Moyen | `max/country-risk-floor` : liste UE ⇒ au moins Élevé (AMLR art. 29(4) : vigilance renforcée obligatoire) |
| Base Max | Une requête sans organisation faisait planter la base | test PGlite | `max/spine-postgres` |

### Défauts encore ouverts

**Risque pays**
1. **Listes périmées.** Les données datent de juillet 2026 et la plénière du
   GAFI d'octobre 2026 n'est pas appliquée. Selon plusieurs sources secondaires
   concordantes (le site du GAFI bloque la lecture automatique), quatre pays
   sont sortis de la liste grise : Bulgarie, Côte d'Ivoire, RD Congo et Monaco.
   Le script de mise à jour doit tourner sur le PC du propriétaire, et il n'a
   pas tourné depuis le 25 août.
2. **Deux indicateurs sont des notes « analyste »** (sanctions, opacité
   financière) sans source vérifiable. Un superviseur demandera d'où viennent
   ces chiffres.
3. **La méthode mélange obligation et appétit.** Être sur une liste officielle
   déclenche une obligation : ce n'est pas un facteur à pondérer. Proposition
   au § 4.

**RegWatch**
4. **Doublons** : le même acte remonte par deux sources (ex. 2026/2354).
5. **Les actes de sanctions** devraient être groupés (« 12 actes de sanctions
   cette semaine ») plutôt qu'affichés un par un.
6. **Le flux n'est pas lié au registre** : une nouvelle norme technique de
   l'AMLA sur la vigilance ne dit pas quelles obligations ou quels contrôles
   de la société elle touche. C'est pourtant la valeur promise.

**Max (registre, contrôles, tableau de bord, briefing, tableau de travail, risques, cas)**

7. **Registre : 21 obligations, uniquement l'AMLR.** Un responsable
   compliance belge doit aussi couvrir la loi belge du 18 septembre 2017, les
   règlements et circulaires BNB/FSMA, le règlement sur les transferts de
   fonds, le RGPD, DORA, MiCA… Tant que ces textes manquent, le registre ne
   peut pas remplacer son Excel. 417 unités sont déjà extraites en brouillon
   et attendent une revue.
8. **Stockage dans le navigateur** : pas d'équipe, pas de rôles, pas de
   sauvegarde serveur, pas de piste d'audit partagée. La base est prête
   (branche `max/spine-postgres`), pas l'hébergement.
9. **Pas de preuves** : on ne peut joindre ni un document ni une capture à un
   test de contrôle. Or un contrôle sans preuve ne vaut rien en inspection.
10. **Pas d'import de l'existant** (Excel des contrôles, politiques Word) :
    chaque client devrait tout ressaisir.
11. **Risque client et alertes/cas** reproduisent des outils de KYC et de
    monitoring, mais interdisent les vraies données personnelles. Ils ne
    peuvent servir qu'en démo, et ils concurrencent des fournisseurs
    spécialisés.

**Ensemble du site**

12. **38 pages, 7 familles d'outils.** L'Academy à elle seule en compte
    environ 15 (desk, casefile, laundromat, ownership, shift, triage,
    workstation, ubo, films…), avec du recouvrement. Pour un acheteur, c'est
    flou : on ne sait pas ce qu'on achète.
13. **Des pages internes sont publiques** : `max-preview`, `rr-ui-guide`,
    `extractor`, `labs/`.
14. **La dette s'accumule** : 23 constats d'audit ouverts, 10 importants, et
    57 branches non fusionnées (voir les nouvelles règles des agents, 28 nov.).

## 3. L'écart entre l'outil d'aujourd'hui et un outil vendable

Un outil « vendable et utilisable » pour une première société pilote
(établissement de paiement ou de monnaie électronique, Belgique) remplit
quatre conditions :

| Condition | Aujourd'hui | Ce qu'il faut |
|---|---|---|
| A. **Contenu complet et juste** pour son périmètre | 21 obligations AMLR | AMLR complet + loi belge + règlements et circulaires BNB clés, chaque citation vérifiée, revue datée |
| B. **Ses données, à plusieurs, en sécurité** | navigateur, une personne | comptes, rôles, base UE, sauvegarde, export, journal |
| C. **Entrer et sortir facilement** | ressaisie | import Excel des contrôles et des politiques ; export « dossier d'inspection » |
| D. **Des moteurs fiables et expliqués** | corrigés partiellement aujourd'hui | tests sur données réelles, sources datées, alertes quand une source est périmée |

Le reste (films, jeux, cas, risque client) est du bonus et ne fait pas
l'achat.

**Estimation honnête :** A demande plusieurs semaines de travail des agents
plus vos validations. B demande quelques jours une fois l'hébergeur choisi. C
prend une à deux semaines, D est continu.

## 4. Proposition : risque pays en deux étages

Votre idée « agréger automatiquement plusieurs listes » est la bonne base.

1. **Étage 1, obligations (automatique, non modifiable).** Pour chaque pays,
   les listes qui déclenchent une obligation, avec leur date et le lien
   officiel :
   - liste UE des pays à haut risque : vigilance renforcée obligatoire ;
   - appel à l'action du GAFI : contre-mesures ;
   - régime de sanctions UE ou ONU : filtrage obligatoire, le pays n'est pas
     interdit pour autant ;
   - liste grise du GAFI et liste UE des juridictions fiscales non
     coopératives : facteurs de risque élevé.

   Résultat : un plancher de notation imposé et une phrase « pourquoi ».
2. **Étage 2, appétit de la société (optionnel).** Indices publics avec
   source et licence (IPC de Transparency, indice du crime organisé GI-TOC,
   Financial Secrecy Index de Tax Justice Network). Ils servent de contexte,
   et une pondération simple au-dessus du plancher. On supprime les notes
   « analyste » non sourcées.

Plus deux garde-fous : une **mise à jour automatique** après chaque plénière
du GAFI (février, juin, octobre) et chaque acte délégué de l'UE, avec une
alerte si une liste a plus de 120 jours. Et une **revue datée** par la
personne responsable.

## 5. Plan proposé (à valider)

1. **Cette semaine :** fusionner les 3 branches de correction ; mettre à jour
   les listes GAFI/UE (le propriétaire confirme sur le site officiel) ;
   cacher les pages internes ; regrouper le menu en 3 produits (Max,
   Academy, Veille).
2. **Décembre :** registre AMLR complet (revue des 417 brouillons), puis la
   loi belge et les circulaires BNB clés ; risque pays en deux étages ;
   RegWatch relié au registre.
3. **Janvier :** hébergement et comptes dès qu'un pilote est d'accord ;
   import Excel ; dossier d'inspection ; preuves jointes.
4. **Ensuite seulement :** démos aux pilotes (point 4 des todos).
