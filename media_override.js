/* ALISON LOW — wires generated high-resolution campaign photography onto the primary hero plates. */
(function () {
  var M = window.MEDIA;
  if (!M) return;
  var OVERRIDES = {
    "sere-hero": {
      "imageUrl": "./src/assets/images/alison_maison_sere_1798468994068.jpg",
      "alt": "Maison Séré serum bottle on matte black obsidian plinth with champagne gold dropper and cream silk drapery"
    },
    "harbour-hero": {
      "imageUrl": "./src/assets/images/alison_harbour_house_1798468994208.jpg",
      "alt": "Harbour House boutique suite lounge at dusk with honed black marble, champagne recessed lighting and travertine seating"
    },
    "roast-hero": {
      "imageUrl": "./src/assets/images/alison_nordic_roast_1798468993798.jpg",
      "alt": "Nordic Roast matte black coffee tin and ceramic espresso cup with brushed champagne brass spoon on cream travertine"
    },
    "velour-hero": {
      "imageUrl": "./src/assets/images/alison_velour_realty_1798468995845.jpg",
      "alt": "Velour double-height penthouse with cream bouclé seating, matte black steel frames and warm champagne chandelier light"
    },
    "kinetix-hero": {
      "imageUrl": "./src/assets/images/alison_kinetix_cloud_1798468995721.jpg",
      "alt": "Kinetix minimalist matte black laptop and brushed champagne gold sculpture resting on a sunlit cream limestone desk"
    },
    "aurea-hero": {
      "imageUrl": "./src/assets/images/alison_aurea_studio_1798468992232.jpg",
      "alt": "Aurea Pilates studio interior with cream limewash arches, matte black oak reformer and brushed champagne wall sconce"
    }
  };
  Object.keys(OVERRIDES).forEach(function (k) {
    if (!M[k]) return;
    M[k].imageUrl = OVERRIDES[k].imageUrl;
    if (OVERRIDES[k].alt) M[k].alt = OVERRIDES[k].alt;
  });
})();
