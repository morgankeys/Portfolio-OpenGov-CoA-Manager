export interface TaxonomyItem {
  id: string;
  name: string;
  rank: string;
  parentId?: string;
  children?: TaxonomyItem[];
  description?: string;
  code?: string; // Unique code for leaf nodes identifying the complete lineage
}

export interface Taxonomy {
  id: string;
  name: string;
  description: string;
  ranks: string[];
  items: TaxonomyItem[];
}

// Helper function to find all leaf nodes (nodes with no children)
export function findLeafNodes(taxonomy: Taxonomy): TaxonomyItem[] {
  const parentIds = new Set(taxonomy.items.map(item => item.parentId).filter(Boolean));
  return taxonomy.items.filter(item => !parentIds.has(item.id));
}

// Helper function to check if an item is a leaf node
export function isLeafNode(item: TaxonomyItem, taxonomy: Taxonomy): boolean {
  return !taxonomy.items.some(otherItem => otherItem.parentId === item.id);
}

// Helper function to get the full lineage path for an item
export function getLineagePath(itemId: string, taxonomy: Taxonomy): TaxonomyItem[] {
  const path: TaxonomyItem[] = [];
  let currentId: string | undefined = itemId;
  
  while (currentId) {
    const item = taxonomy.items.find(i => i.id === currentId);
    if (!item) break;
    path.unshift(item);
    currentId = item.parentId;
  }
  
  return path;
}

// Helper function to get a formatted lineage string
export function getLineageString(itemId: string, taxonomy: Taxonomy): string {
  const path = getLineagePath(itemId, taxonomy);
  return path.map(item => item.name).join(' → ');
}

export const mockTaxonomies: Taxonomy[] = [
  {
    id: "biological",
    name: "Biological Classification",
    description:
      "Standard biological taxonomy for living organisms with leaf node codes",
    ranks: [
      "Kingdom",
      "Phylum",
      "Class",
      "Order",
      "Family",
      "Genus",
      "Species",
    ],
    items: [
      {
        id: "animalia",
        name: "Animalia",
        rank: "Kingdom",
        description: "Animals",
      },
      {
        id: "chordata",
        name: "Chordata",
        rank: "Phylum",
        parentId: "animalia",
        description: "Vertebrates and related animals",
      },
      {
        id: "arthropoda",
        name: "Arthropoda",
        rank: "Phylum",
        parentId: "animalia",
        description: "Insects, spiders, crustaceans",
      },
      {
        id: "mollusca",
        name: "Mollusca",
        rank: "Phylum",
        parentId: "animalia",
        description: "Mollusks including snails, clams, octopi",
      },
      {
        id: "cnidaria",
        name: "Cnidaria",
        rank: "Phylum",
        parentId: "animalia",
        description: "Jellyfish, corals, sea anemones",
      },
      {
        id: "echinodermata",
        name: "Echinodermata",
        rank: "Phylum",
        parentId: "animalia",
        description: "Starfish, sea urchins, sea cucumbers",
      },
      {
        id: "mammalia",
        name: "Mammalia",
        rank: "Class",
        parentId: "chordata",
        description: "Mammals",
      },
      {
        id: "aves",
        name: "Aves",
        rank: "Class",
        parentId: "chordata",
        description: "Birds",
      },
      {
        id: "reptilia",
        name: "Reptilia",
        rank: "Class",
        parentId: "chordata",
        description: "Reptiles",
      },
      {
        id: "amphibia",
        name: "Amphibia",
        rank: "Class",
        parentId: "chordata",
        description: "Amphibians",
      },
      {
        id: "actinopterygii",
        name: "Actinopterygii",
        rank: "Class",
        parentId: "chordata",
        description: "Ray-finned fishes",
      },
      {
        id: "insecta",
        name: "Insecta",
        rank: "Class",
        parentId: "arthropoda",
        description: "Insects",
      },
      {
        id: "arachnida",
        name: "Arachnida",
        rank: "Class",
        parentId: "arthropoda",
        description: "Spiders, scorpions, and relatives",
      },
      {
        id: "crustacea",
        name: "Crustacea",
        rank: "Class",
        parentId: "arthropoda",
        description:
          "Crustaceans including crabs, lobsters, shrimp",
      },
      {
        id: "gastropoda",
        name: "Gastropoda",
        rank: "Class",
        parentId: "mollusca",
        description: "Snails and slugs",
      },
      {
        id: "bivalvia",
        name: "Bivalvia",
        rank: "Class",
        parentId: "mollusca",
        description: "Clams, mussels, oysters",
      },
      {
        id: "cephalopoda",
        name: "Cephalopoda",
        rank: "Class",
        parentId: "mollusca",
        description: "Octopuses, squids, cuttlefish",
      },
      {
        id: "anthozoa",
        name: "Anthozoa",
        rank: "Class",
        parentId: "cnidaria",
        description: "Corals and sea anemones",
      },
      {
        id: "asteroidea",
        name: "Asteroidea",
        rank: "Class",
        parentId: "echinodermata",
        description: "Starfish",
      },
      {
        id: "primates",
        name: "Primates",
        rank: "Order",
        parentId: "mammalia",
        description: "Primates including humans, apes, monkeys",
      },
      {
        id: "carnivora",
        name: "Carnivora",
        rank: "Order",
        parentId: "mammalia",
        description: "Carnivorous mammals",
      },
      {
        id: "rodentia",
        name: "Rodentia",
        rank: "Order",
        parentId: "mammalia",
        description: "Rodents",
      },
      {
        id: "chiroptera",
        name: "Chiroptera",
        rank: "Order",
        parentId: "mammalia",
        description: "Bats",
      },
      {
        id: "artiodactyla",
        name: "Artiodactyla",
        rank: "Order",
        parentId: "mammalia",
        description: "Even-toed ungulates",
      },
      {
        id: "passeriformes",
        name: "Passeriformes",
        rank: "Order",
        parentId: "aves",
        description: "Perching birds",
      },
      {
        id: "falconiformes",
        name: "Falconiformes",
        rank: "Order",
        parentId: "aves",
        description: "Birds of prey",
      },
      {
        id: "squamata",
        name: "Squamata",
        rank: "Order",
        parentId: "reptilia",
        description: "Lizards and snakes",
      },
      {
        id: "anura",
        name: "Anura",
        rank: "Order",
        parentId: "amphibia",
        description: "Frogs and toads",
      },
      {
        id: "perciformes",
        name: "Perciformes",
        rank: "Order",
        parentId: "actinopterygii",
        description: "Perch-like fishes",
      },
      {
        id: "lepidoptera",
        name: "Lepidoptera",
        rank: "Order",
        parentId: "insecta",
        description: "Butterflies and moths",
      },
      {
        id: "coleoptera",
        name: "Coleoptera",
        rank: "Order",
        parentId: "insecta",
        description: "Beetles",
      },
      {
        id: "araneae",
        name: "Araneae",
        rank: "Order",
        parentId: "arachnida",
        description: "Spiders",
      },
      {
        id: "decapoda",
        name: "Decapoda",
        rank: "Order",
        parentId: "crustacea",
        description: "Crabs, lobsters, shrimp",
      },
      {
        id: "neogastropoda",
        name: "Neogastropoda",
        rank: "Order",
        parentId: "gastropoda",
        description: "Advanced snails",
      },
      {
        id: "veneroida",
        name: "Veneroida",
        rank: "Order",
        parentId: "bivalvia",
        description: "Veneroid bivalves",
      },
      {
        id: "octopoda",
        name: "Octopoda",
        rank: "Order",
        parentId: "cephalopoda",
        description: "Octopuses",
      },
      {
        id: "scleractinia",
        name: "Scleractinia",
        rank: "Order",
        parentId: "anthozoa",
        description: "Stony corals",
      },
      {
        id: "forcipulatida",
        name: "Forcipulatida",
        rank: "Order",
        parentId: "asteroidea",
        description: "Forcipulate starfish",
      },
      {
        id: "hominidae",
        name: "Hominidae",
        rank: "Family",
        parentId: "primates",
        description: "Great apes including humans",
      },
      {
        id: "cercopithecidae",
        name: "Cercopithecidae",
        rank: "Family",
        parentId: "primates",
        description: "Old World monkeys",
      },
      {
        id: "felidae",
        name: "Felidae",
        rank: "Family",
        parentId: "carnivora",
        description: "Cats",
      },
      {
        id: "canidae",
        name: "Canidae",
        rank: "Family",
        parentId: "carnivora",
        description: "Dogs, wolves, foxes",
      },
      {
        id: "muridae",
        name: "Muridae",
        rank: "Family",
        parentId: "rodentia",
        description: "Rats, mice, gerbils",
      },
      {
        id: "vespertilionidae",
        name: "Vespertilionidae",
        rank: "Family",
        parentId: "chiroptera",
        description: "Vesper bats",
      },
      {
        id: "bovidae",
        name: "Bovidae",
        rank: "Family",
        parentId: "artiodactyla",
        description: "Cattle, sheep, goats, antelopes",
      },
      {
        id: "passeridae",
        name: "Passeridae",
        rank: "Family",
        parentId: "passeriformes",
        description: "Old World sparrows",
      },
      {
        id: "falconidae",
        name: "Falconidae",
        rank: "Family",
        parentId: "falconiformes",
        description: "Falcons, caracaras",
      },
      {
        id: "colubridae",
        name: "Colubridae",
        rank: "Family",
        parentId: "squamata",
        description: "Colubrid snakes",
      },
      {
        id: "ranidae",
        name: "Ranidae",
        rank: "Family",
        parentId: "anura",
        description: "True frogs",
      },
      {
        id: "percidae",
        name: "Percidae",
        rank: "Family",
        parentId: "perciformes",
        description: "Perches, darters, walleye",
      },
      {
        id: "nymphalidae",
        name: "Nymphalidae",
        rank: "Family",
        parentId: "lepidoptera",
        description: "Brush-footed butterflies",
      },
      {
        id: "carabidae",
        name: "Carabidae",
        rank: "Family",
        parentId: "coleoptera",
        description: "Ground beetles",
      },
      {
        id: "theraphosidae",
        name: "Theraphosidae",
        rank: "Family",
        parentId: "araneae",
        description: "Tarantulas",
      },
      {
        id: "cambridae",
        name: "Cambridae",
        rank: "Family",
        parentId: "decapoda",
        description: "Cambarid crayfish",
      },
      {
        id: "buccinidae",
        name: "Buccinidae",
        rank: "Family",
        parentId: "neogastropoda",
        description: "Whelks, buccinids",
      },
      {
        id: "veneridae",
        name: "Veneridae",
        rank: "Family",
        parentId: "veneroida",
        description: "Venus clams",
      },
      {
        id: "octopodidae",
        name: "Octopodidae",
        rank: "Family",
        parentId: "octopoda",
        description: "Octopuses",
      },
      {
        id: "acroporidae",
        name: "Acroporidae",
        rank: "Family",
        parentId: "scleractinia",
        description: "Staghorn corals",
      },
      {
        id: "asteriidae",
        name: "Asteriidae",
        rank: "Family",
        parentId: "forcipulatida",
        description: "Asteriid starfish",
      },
      {
        id: "homo",
        name: "Homo",
        rank: "Genus",
        parentId: "hominidae",
        description: "Human genus",
      },
      {
        id: "pan",
        name: "Pan",
        rank: "Genus",
        parentId: "hominidae",
        description: "Chimpanzees",
      },
      {
        id: "macaca",
        name: "Macaca",
        rank: "Genus",
        parentId: "cercopithecidae",
        description: "Macaques",
      },
      {
        id: "panthera",
        name: "Panthera",
        rank: "Genus",
        parentId: "felidae",
        description: "Big cats",
      },
      {
        id: "canis",
        name: "Canis",
        rank: "Genus",
        parentId: "canidae",
        description: "Wolves, dogs, coyotes",
      },
      {
        id: "rattus",
        name: "Rattus",
        rank: "Genus",
        parentId: "muridae",
        description: "Rats",
      },
      {
        id: "myotis",
        name: "Myotis",
        rank: "Genus",
        parentId: "vespertilionidae",
        description: "Mouse-eared bats",
      },
      {
        id: "bos",
        name: "Bos",
        rank: "Genus",
        parentId: "bovidae",
        description: "Cattle, bison",
      },
      {
        id: "passer",
        name: "Passer",
        rank: "Genus",
        parentId: "passeridae",
        description: "Old World sparrows",
      },
      {
        id: "falco",
        name: "Falco",
        rank: "Genus",
        parentId: "falconidae",
        description: "Falcons",
      },
      {
        id: "coluber",
        name: "Coluber",
        rank: "Genus",
        parentId: "colubridae",
        description: "Racers",
      },
      {
        id: "rana",
        name: "Rana",
        rank: "Genus",
        parentId: "ranidae",
        description: "True frogs",
      },
      {
        id: "perca",
        name: "Perca",
        rank: "Genus",
        parentId: "percidae",
        description: "Perches",
      },
      {
        id: "vanessa",
        name: "Vanessa",
        rank: "Genus",
        parentId: "nymphalidae",
        description: "Admiral butterflies",
      },
      {
        id: "carabus",
        name: "Carabus",
        rank: "Genus",
        parentId: "carabidae",
        description: "Ground beetles",
      },
      {
        id: "theraphosa",
        name: "Theraphosa",
        rank: "Genus",
        parentId: "theraphosidae",
        description: "Goliath tarantulas",
      },
      {
        id: "cambarus",
        name: "Cambarus",
        rank: "Genus",
        parentId: "cambridae",
        description: "Crayfish",
      },
      {
        id: "buccinum",
        name: "Buccinum",
        rank: "Genus",
        parentId: "buccinidae",
        description: "Whelks",
      },
      {
        id: "venus",
        name: "Venus",
        rank: "Genus",
        parentId: "veneridae",
        description: "Venus clams",
      },
      {
        id: "octopus",
        name: "Octopus",
        rank: "Genus",
        parentId: "octopodidae",
        description: "Octopuses",
      },
      {
        id: "acropora",
        name: "Acropora",
        rank: "Genus",
        parentId: "acroporidae",
        description: "Staghorn corals",
      },
      {
        id: "asterias",
        name: "Asterias",
        rank: "Genus",
        parentId: "asteriidae",
        description: "Common starfish",
      },
      // Species with leaf node codes
      {
        id: "homo-sapiens",
        name: "Homo sapiens",
        rank: "Species",
        parentId: "homo",
        description: "Modern humans",
        code: "HUM001"
      },
      {
        id: "pan-troglodytes",
        name: "Pan troglodytes",
        rank: "Species",
        parentId: "pan",
        description: "Common chimpanzee",
        code: "CHI001"
      },
      {
        id: "macaca-mulatta",
        name: "Macaca mulatta",
        rank: "Species",
        parentId: "macaca",
        description: "Rhesus macaque",
        code: "MAC001"
      },
      {
        id: "panthera-leo",
        name: "Panthera leo",
        rank: "Species",
        parentId: "panthera",
        description: "Lion",
        code: "LIO001"
      },
      {
        id: "canis-lupus",
        name: "Canis lupus",
        rank: "Species",
        parentId: "canis",
        description: "Gray wolf",
        code: "WOL001"
      },
      {
        id: "rattus-norvegicus",
        name: "Rattus norvegicus",
        rank: "Species",
        parentId: "rattus",
        description: "Brown rat",
        code: "RAT001"
      },
      {
        id: "myotis-lucifugus",
        name: "Myotis lucifugus",
        rank: "Species",
        parentId: "myotis",
        description: "Little brown bat",
        code: "BAT001"
      },
      {
        id: "bos-taurus",
        name: "Bos taurus",
        rank: "Species",
        parentId: "bos",
        description: "Domestic cattle",
        code: "COW001"
      },
      {
        id: "passer-domesticus",
        name: "Passer domesticus",
        rank: "Species",
        parentId: "passer",
        description: "House sparrow",
        code: "SPA001"
      },
      {
        id: "falco-peregrinus",
        name: "Falco peregrinus",
        rank: "Species",
        parentId: "falco",
        description: "Peregrine falcon",
        code: "FAL001"
      },
      {
        id: "coluber-constrictor",
        name: "Coluber constrictor",
        rank: "Species",
        parentId: "coluber",
        description: "Eastern racer",
        code: "SNA001"
      },
      {
        id: "rana-temporaria",
        name: "Rana temporaria",
        rank: "Species",
        parentId: "rana",
        description: "Common frog",
        code: "FRO001"
      },
      {
        id: "perca-flavescens",
        name: "Perca flavescens",
        rank: "Species",
        parentId: "perca",
        description: "Yellow perch",
        code: "PER001"
      },
      {
        id: "vanessa-atalanta",
        name: "Vanessa atalanta",
        rank: "Species",
        parentId: "vanessa",
        description: "Red admiral",
        code: "BUT001"
      },
      {
        id: "carabus-nemoralis",
        name: "Carabus nemoralis",
        rank: "Species",
        parentId: "carabus",
        description: "Ground beetle",
        code: "BEE001"
      },
      {
        id: "theraphosa-blondi",
        name: "Theraphosa blondi",
        rank: "Species",
        parentId: "theraphosa",
        description: "Goliath bird-eating spider",
        code: "SPI001"
      },
      {
        id: "cambarus-bartonii",
        name: "Cambarus bartonii",
        rank: "Species",
        parentId: "cambarus",
        description: "Appalachian brook crayfish",
        code: "CRA001"
      },
      {
        id: "buccinum-undatum",
        name: "Buccinum undatum",
        rank: "Species",
        parentId: "buccinum",
        description: "Common whelk",
        code: "WHE001"
      },
      {
        id: "venus-mercenaria",
        name: "Venus mercenaria",
        rank: "Species",
        parentId: "venus",
        description: "Hard clam",
        code: "CLA001"
      },
      {
        id: "octopus-vulgaris",
        name: "Octopus vulgaris",
        rank: "Species",
        parentId: "octopus",
        description: "Common octopus",
        code: "OCT001"
      },
      {
        id: "acropora-cervicornis",
        name: "Acropora cervicornis",
        rank: "Species",
        parentId: "acropora",
        description: "Staghorn coral",
        code: "COR001"
      },
      {
        id: "asterias-rubens",
        name: "Asterias rubens",
        rank: "Species",
        parentId: "asterias",
        description: "Common starfish",
        code: "STA001"
      },
      // Plant kingdom
      {
        id: "plantae",
        name: "Plantae",
        rank: "Kingdom",
        description: "Plants",
      },
      {
        id: "magnoliophyta",
        name: "Magnoliophyta",
        rank: "Phylum",
        parentId: "plantae",
        description: "Flowering plants",
      },
      {
        id: "coniferophyta",
        name: "Coniferophyta",
        rank: "Phylum",
        parentId: "plantae",
        description: "Conifers",
      },
      {
        id: "pteridophyta",
        name: "Pteridophyta",
        rank: "Phylum",
        parentId: "plantae",
        description: "Ferns and horsetails",
      },
      {
        id: "bryophyta",
        name: "Bryophyta",
        rank: "Phylum",
        parentId: "plantae",
        description: "Mosses",
      },
      {
        id: "magnoliopsida",
        name: "Magnoliopsida",
        rank: "Class",
        parentId: "magnoliophyta",
        description: "Dicotyledons",
      },
      {
        id: "liliopsida",
        name: "Liliopsida",
        rank: "Class",
        parentId: "magnoliophyta",
        description: "Monocotyledons",
      },
      {
        id: "pinopsida",
        name: "Pinopsida",
        rank: "Class",
        parentId: "coniferophyta",
        description: "Conifers",
      },
      {
        id: "polypodiopsida",
        name: "Polypodiopsida",
        rank: "Class",
        parentId: "pteridophyta",
        description: "Ferns",
      },
      {
        id: "sphagnopsida",
        name: "Sphagnopsida",
        rank: "Class",
        parentId: "bryophyta",
        description: "Peat mosses",
      },
      {
        id: "rosales",
        name: "Rosales",
        rank: "Order",
        parentId: "magnoliopsida",
        description: "Roses, apples, strawberries",
      },
      {
        id: "fabales",
        name: "Fabales",
        rank: "Order",
        parentId: "magnoliopsida",
        description: "Legumes, peas, beans",
      },
      {
        id: "lamiales",
        name: "Lamiales",
        rank: "Order",
        parentId: "magnoliopsida",
        description: "Mints, olives, snapdragons",
      },
      {
        id: "astrales",
        name: "Astrales",
        rank: "Order",
        parentId: "magnoliopsida",
        description: "Daisies, sunflowers, asters",
      },
      {
        id: "poales",
        name: "Poales",
        rank: "Order",
        parentId: "liliopsida",
        description: "Grasses, sedges, rushes",
      },
      {
        id: "liliales",
        name: "Liliales",
        rank: "Order",
        parentId: "liliopsida",
        description: "Lilies, tulips, aloe",
      },
      {
        id: "pinales",
        name: "Pinales",
        rank: "Order",
        parentId: "pinopsida",
        description: "Pines, spruces, firs",
      },
      {
        id: "polypodiales",
        name: "Polypodiales",
        rank: "Order",
        parentId: "polypodiopsida",
        description: "Polypod ferns",
      },
      {
        id: "sphagnales",
        name: "Sphagnales",
        rank: "Order",
        parentId: "sphagnopsida",
        description: "Peat mosses",
      },
      {
        id: "rosaceae",
        name: "Rosaceae",
        rank: "Family",
        parentId: "rosales",
        description: "Rose family",
      },
      {
        id: "fabaceae",
        name: "Fabaceae",
        rank: "Family",
        parentId: "fabales",
        description: "Legume family",
      },
      {
        id: "lamiaceae",
        name: "Lamiaceae",
        rank: "Family",
        parentId: "lamiales",
        description: "Mint family",
      },
      {
        id: "asteraceae",
        name: "Asteraceae",
        rank: "Family",
        parentId: "astrales",
        description: "Aster family",
      },
      {
        id: "poaceae",
        name: "Poaceae",
        rank: "Family",
        parentId: "poales",
        description: "Grass family",
      },
      {
        id: "liliaceae",
        name: "Liliaceae",
        rank: "Family",
        parentId: "liliales",
        description: "Lily family",
      },
      {
        id: "pinaceae",
        name: "Pinaceae",
        rank: "Family",
        parentId: "pinales",
        description: "Pine family",
      },
      {
        id: "polypodiaceae",
        name: "Polypodiaceae",
        rank: "Family",
        parentId: "polypodiales",
        description: "Polypody family",
      },
      {
        id: "sphagnaceae",
        name: "Sphagnaceae",
        rank: "Family",
        parentId: "sphagnales",
        description: "Sphagnum moss family",
      },
      {
        id: "rosa",
        name: "Rosa",
        rank: "Genus",
        parentId: "rosaceae",
        description: "Roses",
      },
      {
        id: "malus",
        name: "Malus",
        rank: "Genus",
        parentId: "rosaceae",
        description: "Apples",
      },
      {
        id: "fragaria",
        name: "Fragaria",
        rank: "Genus",
        parentId: "rosaceae",
        description: "Strawberries",
      },
      {
        id: "phaseolus",
        name: "Phaseolus",
        rank: "Genus",
        parentId: "fabaceae",
        description: "Beans",
      },
      {
        id: "pisum",
        name: "Pisum",
        rank: "Genus",
        parentId: "fabaceae",
        description: "Peas",
      },
      {
        id: "mentha",
        name: "Mentha",
        rank: "Genus",
        parentId: "lamiaceae",
        description: "Mints",
      },
      {
        id: "helianthus",
        name: "Helianthus",
        rank: "Genus",
        parentId: "asteraceae",
        description: "Sunflowers",
      },
      {
        id: "zea",
        name: "Zea",
        rank: "Genus",
        parentId: "poaceae",
        description: "Maize",
      },
      {
        id: "lilium",
        name: "Lilium",
        rank: "Genus",
        parentId: "liliaceae",
        description: "Lilies",
      },
      {
        id: "pinus",
        name: "Pinus",
        rank: "Genus",
        parentId: "pinaceae",
        description: "Pines",
      },
      {
        id: "polypodium",
        name: "Polypodium",
        rank: "Genus",
        parentId: "polypodiaceae",
        description: "Polypody ferns",
      },
      {
        id: "sphagnum",
        name: "Sphagnum",
        rank: "Genus",
        parentId: "sphagnaceae",
        description: "Sphagnum mosses",
      },
      // Plant species with codes
      {
        id: "rosa-canina",
        name: "Rosa canina",
        rank: "Species",
        parentId: "rosa",
        description: "Dog rose",
        code: "ROS001"
      },
      {
        id: "malus-domestica",
        name: "Malus domestica",
        rank: "Species",
        parentId: "malus",
        description: "Apple",
        code: "APP001"
      },
      {
        id: "fragaria-vesca",
        name: "Fragaria vesca",
        rank: "Species",
        parentId: "fragaria",
        description: "Wild strawberry",
        code: "STR001"
      },
      {
        id: "phaseolus-vulgaris",
        name: "Phaseolus vulgaris",
        rank: "Species",
        parentId: "phaseolus",
        description: "Common bean",
        code: "BEA001"
      },
      {
        id: "pisum-sativum",
        name: "Pisum sativum",
        rank: "Species",
        parentId: "pisum",
        description: "Garden pea",
        code: "PEA001"
      },
      {
        id: "mentha-piperita",
        name: "Mentha piperita",
        rank: "Species",
        parentId: "mentha",
        description: "Peppermint",
        code: "MIN001"
      },
      {
        id: "helianthus-annuus",
        name: "Helianthus annuus",
        rank: "Species",
        parentId: "helianthus",
        description: "Sunflower",
        code: "SUN001"
      },
      {
        id: "zea-mays",
        name: "Zea mays",
        rank: "Species",
        parentId: "zea",
        description: "Corn",
        code: "COR002"
      },
      {
        id: "lilium-candidum",
        name: "Lilium candidum",
        rank: "Species",
        parentId: "lilium",
        description: "Madonna lily",
        code: "LIL001"
      },
      {
        id: "pinus-sylvestris",
        name: "Pinus sylvestris",
        rank: "Species",
        parentId: "pinus",
        description: "Scots pine",
        code: "PIN001"
      },
      {
        id: "polypodium-vulgare",
        name: "Polypodium vulgare",
        rank: "Species",
        parentId: "polypodium",
        description: "Common polypody",
        code: "FER001"
      },
      {
        id: "sphagnum-palustre",
        name: "Sphagnum palustre",
        rank: "Species",
        parentId: "sphagnum",
        description: "Prairie sphagnum",
        code: "MOS001"
      }
    ],
  },
  {
    id: "business",
    name: "Business Organization",
    description: "Example organizational hierarchy with leaf node codes",
    ranks: ["Corporation", "Division", "Department", "Team", "Role"],
    items: [
      {
        id: "acme-corp",
        name: "ACME Corporation",
        rank: "Corporation",
        description: "Global technology company",
      },
      {
        id: "engineering",
        name: "Engineering",
        rank: "Division",
        parentId: "acme-corp",
        description: "Product development and engineering",
      },
      {
        id: "marketing",
        name: "Marketing",
        rank: "Division",
        parentId: "acme-corp",
        description: "Marketing and communications",
      },
      {
        id: "frontend-dev",
        name: "Frontend Development",
        rank: "Department",
        parentId: "engineering",
        description: "User interface development",
      },
      {
        id: "backend-dev",
        name: "Backend Development",
        rank: "Department",
        parentId: "engineering",
        description: "Server and API development",
      },
      {
        id: "product-marketing",
        name: "Product Marketing",
        rank: "Department",
        parentId: "marketing",
        description: "Product positioning and messaging",
      },
      {
        id: "react-team",
        name: "React Team",
        rank: "Team",
        parentId: "frontend-dev",
        description: "React application development",
      },
      {
        id: "mobile-team",
        name: "Mobile Team",
        rank: "Team",
        parentId: "frontend-dev",
        description: "iOS and Android development",
      },
      {
        id: "api-team",
        name: "API Team",
        rank: "Team",
        parentId: "backend-dev",
        description: "REST and GraphQL APIs",
      },
      {
        id: "growth-team",
        name: "Growth Team",
        rank: "Team",
        parentId: "product-marketing",
        description: "User acquisition and retention",
      },
      // Leaf nodes with codes representing specific positions
      {
        id: "senior-react-dev",
        name: "Senior React Developer",
        rank: "Role",
        parentId: "react-team",
        description: "Lead React development initiatives",
        code: "SR001"
      },
      {
        id: "junior-react-dev",
        name: "Junior React Developer",
        rank: "Role",
        parentId: "react-team",
        description: "Support React development projects",
        code: "JR001"
      },
      {
        id: "ios-dev",
        name: "iOS Developer",
        rank: "Role",
        parentId: "mobile-team",
        description: "Develop iOS applications",
        code: "IOS001"
      },
      {
        id: "android-dev",
        name: "Android Developer",
        rank: "Role",
        parentId: "mobile-team",
        description: "Develop Android applications",
        code: "AND001"
      },
      {
        id: "api-architect",
        name: "API Architect",
        rank: "Role",
        parentId: "api-team",
        description: "Design scalable API architectures",
        code: "ARC001"
      },
      {
        id: "backend-engineer",
        name: "Backend Engineer",
        rank: "Role",
        parentId: "api-team",
        description: "Implement backend services",
        code: "ENG001"
      },
      {
        id: "growth-manager",
        name: "Growth Marketing Manager",
        rank: "Role",
        parentId: "growth-team",
        description: "Drive user acquisition strategies",
        code: "MGR001"
      }
    ]
  }
];