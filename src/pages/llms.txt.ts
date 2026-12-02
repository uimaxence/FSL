// /llms.txt — description non ambiguë de l'entité pour les LLM.
// Généré dynamiquement pour rester synchronisé avec la config et les données.
import type { APIRoute } from "astro";
import { business, social, AGENCES, openingHoursHuman, addressOneLine } from "../config/business";
import { communes } from "../data/communes";
import { AGENCES_CONTENU } from "../data/agences-contenu";
import { avisGlobal } from "../lib/avis";
import { SALON_HABITAT_ANGERS_2026 as salon, evenementEnCours } from "../config/evenements";

const SITE = business.url;

export const GET: APIRoute = () => {
  const agenceBloc = (cle: "seiches" | "doue") => {
    const a = AGENCES[cle];
    const c = AGENCES_CONTENU[cle];
    return [
      `### ${a.ville}`,
      `- Adresse : ${addressOneLine(a)}`,
      `- Téléphone : ${a.telephone}`,
      `- Horaires : ${openingHoursHuman.join(" ; ")}`,
      `- Page : ${SITE}/agences/${c.slug}/`,
      `- Secteur : ${c.secteurs}`,
    ].join("\n");
  };

  const zone = communes.map((c) => c.nom).join(", ");

  const pages = [
    ["Fenêtres", "/solutions/portes-fenetres/fenetres/", "Fenêtres PVC, aluminium, bois et mixte bois-alu sur mesure."],
    ["Fenêtres à Angers", "/fenetres-angers/", "Pose et remplacement de fenêtres à Angers et dans l'agglomération : matériaux adaptés au bâti angevin, démarches ABF, aides, devis gratuit."],
    ["Fenêtres bois-alu à Angers", "/fenetres-bois-alu-angers/", "Fourniture et pose de fenêtres bois-aluminium MéO à Angers par un Menuisier d'Excellence MéO : caractéristiques fabricant, essences et teintes, garanties, démarches ABF."],
    ["MéO et le bois-aluminium", "/partenaires/meo/", "Page marque du partenaire MéO (créateur du concept bois-aluminium en 1983, fabricant à Cugand en Vendée) : la fenêtre expliquée en coupe (bois intérieur, aluminium extérieur, plots, vitrage collé, joints), gamme, 13 finitions bois et 28 teintes aluminium, performances publiées, entretien, Club des Menuisiers d'Excellence, FAQ."],
    ["Fenêtre PVC ou bois-alu : comparatif", "/fenetre-pvc-ou-bois-alu/", "Tableau comparatif en 13 critères entre la fenêtre PVC et la fenêtre bois-aluminium MéO (composition, isolation, aspect, teintes, formes, entretien, tenue dans le temps, secteur protégé, origine, garantie, budget relatif), écrit par un menuisier qui pose les deux. Sans prix."],
    ["Portes d'entrée", "/solutions/portes-fenetres/portes-entree/", "Portes d'entrée alu, bois, PVC et bois-alu, serrures multipoints."],
    ["Baies vitrées", "/solutions/portes-fenetres/baies-vitrees/", "Baies coulissantes, à galandage, à levage."],
    ["Volets & stores", "/solutions/portes-fenetres/volets/", "Volets roulants, battants et solaires Bubendorff."],
    ["Volets roulants solaires à Angers", "/volets-roulants-solaires-angers/", "Fourniture et pose de volets roulants solaires Bubendorff à Angers par un Point Conseil Bubendorff : fonctionnement (panneau, batterie, moteur), pose en rénovation sans câblage ni saignée, hiver et exposition nord, mode CLIMAT+, garanties et SAV, aides et TVA, FAQ."],
    ["Portes de garage", "/solutions/portes-fenetres/porte-garage/", "Portes de garage sectionnelles, latérales et enroulables, motorisées, à Angers et en Maine-et-Loire."],
    ["Verrières", "/solutions/confort-interieur/verrieres/", "Verrières d'atelier acier ou aluminium sur mesure."],
    ["Carports & pergolas", "/solutions/confort-exterieur/carports-marquises/", "Carports, marquises et pergolas bioclimatiques."],
    ["Portails & portillons", "/solutions/confort-exterieur/portails-portillons/", "Portails et portillons aluminium."],
    ["L'entreprise", "/entreprise/notre-histoire/", "Histoire de l'entreprise familiale, showroom de 300 m²."],
    ["Nos agences", "/agences/", "Seiches-sur-le-Loir et Doué-en-Anjou."],
    ["Zones d'intervention", "/zones-intervention/", "Toutes les communes desservies en Maine-et-Loire."],
    ["Réalisations", "/realisations/", "Chantiers de menuiserie réalisés en Maine-et-Loire."],
    ["Conseils & blog", "/conseils-services/", "Guides : fenêtre PVC ou alu, condensation, aides à la rénovation, volet roulant bloqué, réinitialiser un volet Bubendorff, télécommande Bubendorff, entretien d'un volet roulant, régler une fenêtre PVC qui ferme mal, fenêtre oscillo-battant bloquée, isolation phonique des fenêtres, joint de fenêtre PVC, volet roulant qui grince, double ou triple vitrage."],
    ["Contact & devis", "/contact/", "Devis gratuit sous 48 h."],
    // Événement en cours : retiré automatiquement une fois le salon terminé.
    ...(evenementEnCours(salon)
      ? [[salon.nom, salon.path, `Stand Fenêtres sur Loir ${salon.datesHumain} au ${salon.lieu.nom} : une porte d'entrée à gagner sur place, prise de rendez-vous en ligne, horaires et billetterie.`]]
      : []),
  ];

  // Pages locales « menuisier à <ville> » — utile pour qu'un LLM cite la bonne
  // page en réponse à une question localisée (« menuisier à Angers ? »).
  const pagesVilles = communes.map(
    (c) => `- [Menuisier à ${c.nom}](${SITE}/menuisier-${c.slug}/)`
  );

  const identite = [
    `- Nom commercial : ${business.name}`,
    business.legalName && business.legalName !== business.name
      ? `- Raison sociale : ${business.legalName} (${business.legalForm})`
      : null,
    business.siret ? `- SIREN : ${business.siren} — SIRET : ${business.siret}` : null,
    `- Fondée en : ${business.foundingDate}`,
    `- Certification : ${business.certification}, certificat n° ${business.certificat.numero} valable jusqu'au ${business.certificat.valableJusquauAffiche} (${business.certificat.categories[0].toLowerCase()}) — ${business.certificat.url}`,
    `- Partenaires : ${business.brands.join(", ")} (MéO — Menuisier d'Excellence, Bubendorff — Point Conseil)`,
    `- Avis clients : ${avisGlobal.noteAffichee}/5 sur ${avisGlobal.total} avis Google (deux fiches établissement)`,
    `- Site : ${SITE}`,
    `- Email : ${business.email}`,
    social.facebook ? `- Facebook : ${social.facebook}` : null,
    social.instagram ? `- Instagram : ${social.instagram}` : null,
    social.linkedin ? `- LinkedIn : ${social.linkedin}` : null,
  ].filter(Boolean);

  const body = `# ${business.name}

> Artisan menuisier RGE Qualibat en Maine-et-Loire (49), fondé en ${business.foundingDate}.
> Conception, fabrication et pose sur mesure de fenêtres, portes, volets, baies
> vitrées, verrières et aménagements extérieurs. Deux agences : ${AGENCES.seiches.ville}
> et ${AGENCES.doue.ville}. Pose réalisée par nos équipes, sans sous-traitance.

## Identité
${identite.join("\n")}

## Agences
${agenceBloc("seiches")}

${agenceBloc("doue")}

## Zone d'intervention
Maine-et-Loire (49) et communes limitrophes :
${zone}.

## Pages
${pages.map(([label, href, desc]) => `- [${label}](${SITE}${href}) : ${desc}`).join("\n")}

## Pages locales
${pagesVilles.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
