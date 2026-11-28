// Corpus-specific philosophical, political, and historical glossary for the Conservative Revolution Reader: covers
// Weimar-era concepts, authorial coinages, and compounds across Moeller van den Bruck, Jünger, Freyer, and Spengler.
import type { Article } from "../../../src/lib/dict";

interface GlossaryItem {
  head: string;
  pos: string;
  gloss: string;
}

const ITEMS: readonly GlossaryItem[] = [
  // Moeller van den Bruck — Der preußische Stil & Das dritte Reich
  {
    head: "Preußentum",
    pos: "noun",
    gloss: "Prussianism / Prussian ethos: in Moeller van den Bruck, the austere, state-forming principle of discipline, duty, and political realism contrasted with German romantic myth",
  },
  {
    head: "Deutschtum",
    pos: "noun",
    gloss: "Germanness / German character: in Moeller, the creative, mythic, and romantic cultural vitality of the German people that Prussia sought to bind into state form",
  },
  {
    head: "Kulturvolk",
    pos: "noun",
    gloss: "culture-people: a nation defined primarily by artistic and spiritual creation (Moeller’s archetype: the ancient Greeks), contrasted with a Staatsvolk",
  },
  {
    head: "Staatsvolk",
    pos: "noun",
    gloss: "state-people: a nation defined primarily by political and imperial mastery (Moeller’s archetype: the Romans), contrasted with a Kulturvolk",
  },
  {
    head: "Sachlichkeit",
    pos: "noun",
    gloss: "objectivity, matter-of-factness, devotion to the concrete task (Sache) rather than ornament, illusion, or romantic display",
  },
  {
    head: "Zwieschaft",
    pos: "noun",
    gloss: "internal division, schism, split (archaic/Moellerian coinage alongside Zwiespalt, denoting the self-rending divisions of German history)",
  },
  {
    head: "ghibellinisch",
    pos: "adjective",
    gloss: "Ghibelline: pertaining to the medieval imperial party (Hohenstaufen universal empire in Italy and the East), used by Moeller for Germany’s romantic universalist ambitions",
  },
  {
    head: "Krümpersystem",
    pos: "noun",
    gloss: "Krümper system: Scharnhorst’s Prussian military reform (1808–1812) rotating short-term conscripts through active service to build a trained reserve despite Napoleon’s troop ceiling",
  },
  {
    head: "Blachfeld",
    pos: "noun",
    gloss: "open plain, flat expanse of land (archaic/literary German for the flat North German lowlands)",
  },
  {
    head: "Junkertum",
    pos: "noun",
    gloss: "Junkerdom: the East-Elbian Prussian landed nobility, viewed by Moeller as a pioneering frontier aristocracy",
  },
  {
    head: "Landherrentum",
    pos: "noun",
    gloss: "landed lordship: the clearing and colonizing rural aristocracy of eastern Brandenburg and Prussia",
  },
  {
    head: "Paladinenadel",
    pos: "noun",
    gloss: "paladin nobility: the older imperial knightly nobility of the medieval Holy Roman Empire",
  },
  {
    head: "Preußentragödie",
    pos: "noun",
    gloss: "Prussian tragedy: Moeller’s label for Heinrich von Kleist’s Michael Kohlhaas—a realist tragedy of outraged justice, duty, and objectivity",
  },
  {
    head: "Sonderlingshaftigkeit",
    pos: "noun",
    gloss: "eccentricity, crankish individualism (characteristic of Berlin’s romantic salons in Moeller’s portrait)",
  },
  {
    head: "Völkererfahrung",
    pos: "noun",
    gloss: "historical experience of peoples: the recurring pattern by which political ascent of a creative nation is accompanied by cultural form",
  },
  {
    head: "Formenbau",
    pos: "noun",
    gloss: "architecture of forms, unified formal edifice (the coherent visual and spiritual structure of a style)",
  },
  {
    head: "Parteiüberwindung",
    pos: "noun",
    gloss: "overcoming of party politics: the Jungkonservative goal of transcending Weimar’s parliamentary party divisions",
  },
  {
    head: "Parteibevormundung",
    pos: "noun",
    gloss: "tutelage / guardianship of political parties over the nation",
  },
  {
    head: "Parteideutsche",
    pos: "noun",
    gloss: "party-German: Moeller’s pejorative term for citizens who identify with a partisan faction rather than the nation as a whole",
  },
  {
    head: "Sprechort",
    pos: "noun",
    gloss: "place of talk (literally “speaking-place”, echoing Parlement/parler), contrasted by Moeller with Tatort (“place of action”)",
  },
  {
    head: "Weltanschauungsgedanke",
    pos: "noun",
    gloss: "worldview-idea: an overarching metaphysical or ideological vision that transcends immediate political reality",
  },
  {
    head: "Wirklichkeitsgedanke",
    pos: "noun",
    gloss: "reality-idea: a political conception grounded soberly in historical and geopolitical actuality rather than utopian illusion",
  },
  {
    head: "Erfüllungspolitik",
    pos: "noun",
    gloss: "policy of fulfillment: the Weimar government’s post-1921 strategy of complying with Versailles reparations to prove their unworkability and win revision",
  },
  {
    head: "Ruhreinbruch",
    pos: "noun",
    gloss: "Ruhr invasion: the January 1923 Franco-Belgian military occupation of the industrial Ruhr valley over German reparations defaults",
  },
  {
    head: "Ruhrkampf",
    pos: "noun",
    gloss: "Ruhr struggle: the German passive resistance campaign against the 1923 Franco-Belgian occupation of the Ruhr",
  },
  {
    head: "Erziehungskrieg",
    pos: "noun",
    gloss: "war of education / formative war: Moeller’s phrase for the hope that the First World War would politically mature the German nation",
  },
  // Ernst Jünger — Sizilischer Brief an den Mann im Mond
  {
    head: "stereoskopisch",
    pos: "adjective",
    gloss: "stereoscopic: Jünger’s key aesthetic concept of perceiving an object simultaneously through scientific clarity and mythic/magical depth so a third dimension of meaning emerges",
  },
  {
    head: "Verstandesrausch",
    pos: "noun",
    gloss: "intoxication of the intellect / frenzy of reason: the impassioned radicalism of Enlightenment analysis pushed to its limit",
  },
  {
    head: "Zweifall",
    pos: "noun",
    gloss: "forked fall / bifurcation (Jünger’s pun on Zweifel “doubt”, stressing its etymological root in zwei “two”)",
  },
  {
    head: "Geisterschwert",
    pos: "noun",
    gloss: "spirit-sword / ghostly blade: the transfixing beam of moonlight in Jünger’s childhood recollection",
  },
  {
    head: "Minierstollen",
    pos: "noun",
    gloss: "sapper gallery, mining tunnel: underground siege tunnel dug beneath enemy fortifications in First World War trench warfare",
  },
  {
    head: "Schützenkunst",
    pos: "noun",
    gloss: "marksmanship, art of sighting and aiming (used metaphorically by Jünger for exact analogical comparison)",
  },
  {
    head: "Ursprache",
    pos: "noun",
    gloss: "primordial language, originary speech (in Jünger, the silent ground of meaning beneath speed and human tongues)",
  },
  {
    head: "Elementargeist",
    pos: "noun",
    gloss: "elemental spirit: raw natural vitality breaking through conventional boundaries",
  },
  {
    head: "Sarazenenfrühling",
    pos: "noun",
    gloss: "Saracen spring: Jünger’s image for the vivid red and yellow blossoms of Sicily’s Arab-Norman Mediterranean heritage",
  },
  {
    head: "Opuntie",
    pos: "noun",
    gloss: "prickly pear cactus (genus Opuntia), ubiquitous along Sicilian stone walls",
  },
  {
    head: "Mitwisser",
    pos: "noun",
    gloss: "confidant, co-knower, sharer of secret knowledge (in Jünger’s opening address to the Man in the Moon)",
  },
  {
    head: "Gradnetz",
    pos: "noun",
    gloss: "graticule, grid of degrees (latitude and longitude lines across a map; Jünger’s metaphor for abstract language)",
  },
  {
    head: "Nordlicht",
    pos: "noun",
    gloss: "aurora borealis / northern light: in Jünger’s Sizilischer Brief, emblem of the cold, dazzling incandescence of Enlightenment rationalism",
  },
  {
    head: "Bannstrahl",
    pos: "noun",
    gloss: "thunderbolt of the ban / decree (literally “ray of excommunication”, fusing beam of light and sovereign spell)",
  },
  {
    head: "Urschrift",
    pos: "noun",
    gloss: "primal script, original runic writing of nature and myth",
  },
  {
    head: "Spiralgang",
    pos: "noun",
    gloss: "spiral path / helical course (of a drill or fuller’s screw, echoing Heraclitus fr. B 59)",
  },
  // Hans Freyer — Soziologie als Wirklichkeitswissenschaft
  {
    head: "Wirklichkeitswissenschaft",
    pos: "noun",
    gloss: "science of reality: Freyer’s central category for sociology as a concrete, historically engaged science whose observer stands inside the evolving social reality being studied (contrasted with Logoswissenschaft)",
  },
  {
    head: "Beziehungsgeflecht",
    pos: "noun",
    gloss: "web / network of relations: the formalist object of Georg Simmel and Leopold von Wiese’s relational sociology",
  },
  {
    head: "Sinndeutung",
    pos: "noun",
    gloss: "interpretation of meaning: hermeneutic understanding of historical and cultural significance",
  },
  {
    head: "Erkenntniswille",
    pos: "noun",
    gloss: "will to knowledge, cognitive intention: the guiding existential stance that constitutes a discipline out of raw facts",
  },
  {
    head: "Erkenntnishaltung",
    pos: "noun",
    gloss: "cognitive stance, epistemological attitude toward an object of inquiry",
  },
  {
    head: "Wissenschaftstheorie",
    pos: "noun",
    gloss: "philosophy of science, theory of scientific knowledge and disciplinary foundations",
  },
  {
    head: "Hochkapitalismus",
    pos: "noun",
    gloss: "high capitalism: the mature industrial class-society phase of European capitalism (Werner Sombart’s periodization)",
  },
  {
    head: "Dreistadiengesetz",
    pos: "noun",
    gloss: "law of three stages: the positivist philosophy of history (formulated by Turgot and Comte) progressing through theological, metaphysical, and positive epochs",
  },
  {
    head: "aufhebungsfähig",
    pos: "adjective",
    gloss: "capable of sublation / supersession (in Hegel’s sense of Aufhebung: overcoming while preserving within a higher historical stage)",
  },
  {
    head: "aufhebungsbedürftig",
    pos: "adjective",
    gloss: "standing in need of sublation / historical supersession",
  },
  {
    head: "junghegelsch",
    pos: "adjective",
    gloss: "Young Hegelian: belonging to the radical post-Hegelian generation (e.g., Feuerbach, Marx, Lorenz von Stein) that turned Hegel’s dialectic into social critique",
  },
  {
    head: "Linsengericht",
    pos: "noun",
    gloss: "mess of pottage (biblical allusion to Esau selling his birthright, Genesis 25:34)",
  },
  {
    head: "eigengesetzlich",
    pos: "adjective",
    gloss: "autonomous, following its own immanent laws (Freyer’s characterization of modern bourgeois society relative to the state)",
  },
  {
    head: "Gesellschaftsbildung",
    pos: "noun",
    gloss: "societal formation: a historically distinct social order within a succession of epochs",
  },
  {
    head: "Staatswissenschaft",
    pos: "noun",
    gloss: "science of the state (traditional German political, administrative, and legal science, distinct from sociology)",
  },
  {
    head: "Geisteswissenschaft",
    pos: "noun",
    gloss: "human science / humanities (Dilthey’s broad category for sciences of historical, spiritual, and cultural life, contrasted with Naturwissenschaft)",
  },
  {
    head: "Kulturwissenschaft",
    pos: "noun",
    gloss: "cultural science (Neo-Kantian term for historical-interpretive disciplines studying value-laden cultural phenomena)",
  },
  {
    head: "Verhaltungsweise",
    pos: "noun",
    gloss: "mode of behavior / conduct (older variant of Verhaltensweise, contrasted by Freyer with soziale Gebilde)",
  },
  // Oswald Spengler — Urfragen (I. Flamme)
  {
    head: "Urphänomen",
    pos: "noun",
    gloss: "primordial phenomenon (Goethean term adopted by Spengler): an irreducible, directly intuited living archetype behind empirical appearances",
  },
  {
    head: "Ursymbol",
    pos: "noun",
    gloss: "primordial symbol: in Spengler’s morphology, the foundational spatial/cosmic image expressing a culture’s or life-form’s deepest essence",
  },
  {
    head: "Kulturmensch",
    pos: "noun",
    gloss: "cultured human being, person shaped by a high culture (Hochkultur)",
  },
  {
    head: "All-Leben",
    pos: "noun",
    gloss: "pan-life / universal cosmic life: the notion Spengler rejects that terrestrial organic life is a universal property of the cosmos",
  },
  {
    head: "Weltweben",
    pos: "noun",
    gloss: "world-weaving: the living cosmic flux and rhythmic becoming underlying all appearances (echoing Goethe’s Faust)",
  },
  {
    head: "Erdverbundenheit",
    pos: "noun",
    gloss: "earth-boundedness, rooted attachment of organic life to the planetary crust",
  },
  {
    head: "Allnatur",
    pos: "noun",
    gloss: "all-nature, the encompassing cosmic nature against which every living organism struggles to assert itself",
  },
  {
    head: "pettern",
    pos: "verb",
    gloss: "to play with fire, poke at embers (North/Central German dialectal verb, e.g., Harz/Lower Saxony, cited by Spengler for children’s fascination with flame)",
  },
  {
    head: "Oxydationsprozeß",
    pos: "noun",
    gloss: "oxidation process: pre-1996 spelling of Oxidationsprozess, cited by Spengler as a merely conceptual scientific reduction of the living phenomenon of flame",
  },
  {
    head: "Feuerzone",
    pos: "noun",
    gloss: "fire-zone: Spengler’s metaphor for human civilizations and historical arenas organized around vital heat and passion",
  },
  {
    head: "Augenwelt",
    pos: "noun",
    gloss: "eye-world: Spengler’s term for the visible world of light and spatial sight, contrasted with the tactile world",
  },
  {
    head: "meteorisch",
    pos: "adjective",
    gloss: "meteoric (in the classical Greek sense of ta meteora: governed by celestial and upper-air cosmic forces, contrasted with Darwin’s Milieu)",
  },
  {
    head: "Vaterrecht",
    pos: "noun",
    gloss: "father-right / patriarchal law (ethnological term after J. J. Bachofen for patrilineal social order)",
  },
  {
    head: "Weltbrand",
    pos: "noun",
    gloss: "world-conflagration (Heraclitean ekpyrosis and Germanic Ragnarök / Götterdämmerung)",
  },
  {
    head: "Infusor",
    pos: "noun",
    gloss: "infusorian: older zoological term for microscopic unicellular aquatic organisms (ciliates and protozoa)",
  },
  {
    head: "Urverwandtschaft",
    pos: "noun",
    gloss: "primordial kinship: deep pre-conceptual affinity felt directly between living soul and flame",
  },
  // High-frequency philosophical, political & historical concepts across the corpus
  {
    head: "Gesellschaftsordnung",
    pos: "noun",
    gloss: "social order: the historically concrete institutional and class order of a society (Freyer’s central object of sociology)",
  },
  {
    head: "Geschichtsphilosophie",
    pos: "noun",
    gloss: "philosophy of history: systematic interpretation of the meaning, epochs, and trajectory of world history (Hegel, Comte, Saint-Simon)",
  },
  {
    head: "geschichtsphilosophisch",
    pos: "adjective",
    gloss: "pertaining to the philosophy of history",
  },
  {
    head: "Parlamentarismus",
    pos: "noun",
    gloss: "parliamentarism: parliamentary party government, central target of Moeller van den Bruck’s Weimar critique",
  },
  {
    head: "Staatlichkeit",
    pos: "noun",
    gloss: "statehood, state-building capacity, political form (contrasted by Moeller with pure cultural vitality)",
  },
  {
    head: "Überschwang",
    pos: "noun",
    gloss: "exuberance, rapturous excess, overflowing vitality",
  },
  {
    head: "Schöpfertum",
    pos: "noun",
    gloss: "creative genius, creative power",
  },
  {
    head: "Mythe",
    pos: "noun",
    gloss: "myth (older feminine variant of Mythos, used by Moeller for Germany’s romantic-mythic heritage)",
  },
  {
    head: "kantisch",
    pos: "adjective",
    gloss: "Kantian: pertaining to the critical philosophy of Immanuel Kant",
  },
  {
    head: "wissenschaftstheoretisch",
    pos: "adjective",
    gloss: "pertaining to the philosophy or theory of science (Wissenschaftstheorie)",
  },
  {
    head: "Denkform",
    pos: "noun",
    gloss: "form of thought, conceptual structure characteristic of a discipline or epoch",
  },
  {
    head: "Bewegungsgesetz",
    pos: "noun",
    gloss: "law of motion (in Marx, Stein, and Freyer, the dynamic structural laws driving a historical social order)",
  },
  {
    head: "Parteiprogramm",
    pos: "noun",
    gloss: "party platform, political party manifesto",
  },
  {
    head: "Hechtsprung",
    pos: "noun",
    gloss: "headlong dive, pike dive (Freyer’s ironic metaphor for unreflective empiricists diving straight into “facts”)",
  },
  {
    head: "Einzelleben",
    pos: "noun",
    gloss: "individual life, the singular living organism as a microcosm of planetary life",
  },
  {
    head: "erdhaft",
    pos: "adjective",
    gloss: "earthbound, rooted in the earth, telluric",
  },
  {
    head: "Urmacht",
    pos: "noun",
    gloss: "primordial power, originary cosmic force (Spengler’s metaphysical designation for life/flame)",
  },
  {
    head: "Abendröte",
    pos: "noun",
    gloss: "evening glow, red twilight sky",
  },
  {
    head: "Kritizismus",
    pos: "noun",
    gloss: "critical philosophy / criticism (Kantian critical discipline applied to thought and statecraft)",
  },
  {
    head: "Phänomenologie",
    pos: "noun",
    gloss: "phenomenology (here Hegel’s Phänomenologie des Geistes, 1807)",
  },
  {
    head: "Klassengesellschaft",
    pos: "noun",
    gloss: "class society (specifically European high-capitalist industrial society in Freyer)",
  },
  {
    head: "Stereoskop",
    pos: "noun",
    gloss: "stereoscope: optical device fusing two flat images into a single three-dimensional depth image (Jünger’s governing metaphor)",
  },
  {
    head: "Hohenzollern",
    pos: "noun",
    gloss: "Hohenzollern: the dynastic house that ruled Brandenburg-Prussia (1415–1918) and the German Empire (1871–1918)",
  },
  {
    head: "Wandelgang",
    pos: "noun",
    gloss: "corridor, parliamentary lobby (literally “strolling gallery” in the Reichstag)",
  },
  {
    head: "Parteityp",
    pos: "noun",
    gloss: "party type: the psychological and ideological character-type produced by each Weimar party faction",
  },
  {
    head: "Unkraft",
    pos: "noun",
    gloss: "powerlessness, lack of political vitality or force",
  },
  {
    head: "Unwirklichkeit",
    pos: "noun",
    gloss: "unreality, detachment from concrete political actuality",
  },
  {
    head: "Versonnenheit",
    pos: "noun",
    gloss: "dreamy musing, inward reverie",
  },
  {
    head: "Volksbuch",
    pos: "noun",
    gloss: "chapbook, popular early-modern German folk-book (e.g., Faust, Till Eulenspiegel)",
  },
  {
    head: "Skapulier",
    pos: "noun",
    gloss: "scapular: sleeveless monastic apron worn over the habit (black over white in the Cistercian order)",
  },
  {
    head: "Schematismus",
    pos: "noun",
    gloss: "schematism, rigid mechanical adherence to a conceptual schema",
  },
  {
    head: "Korrelat",
    pos: "noun",
    gloss: "correlate, corresponding counterpart",
  },
  // Wave 2 — Moeller van den Bruck (Vineta & Revolutionär)
  {
    head: "Wendentum",
    pos: "noun",
    gloss: "Wendishness / Wendish peoplehood: the historical West Slavic population of the Elbe-Oder-Baltic lowlands before and during the medieval German Ostsiedlung",
  },
  {
    head: "Wendenreich",
    pos: "noun",
    gloss: "Wendish realm: the early medieval West Slavic polities between the Elbe, Oder, and Baltic coast",
  },
  {
    head: "Fennentum",
    pos: "noun",
    gloss: "Fennic / Finnic pre-Slavic stratum (Moeller’s historical-ethnographic term for the early Finno-Ugric / Baltic-coast substratum)",
  },
  {
    head: "fennisch",
    pos: "adjective",
    gloss: "Fennic, Finnic (in Moeller, referring to the pre-Germanic / pre-Slavic northern coastal substratum)",
  },
  {
    head: "turanisch",
    pos: "adjective",
    gloss: "Turanian: early-20th-century ethnographic term for Ural-Altaic / Eurasian steppe peoples",
  },
  {
    head: "Slaventum",
    pos: "noun",
    gloss: "Slavdom, the Slavic world and peoples (1922 spelling for Slawentum)",
  },
  {
    head: "Slavenchronik",
    pos: "noun",
    gloss: "Chronicle of the Slavs (Chronica Slavorum): 12th-century Latin chronicle by Helmold of Bosau (continued by Arnold of Lübeck) documenting the Christianization and settlement of the Elbe-Baltic lands",
  },
  {
    head: "Askanier",
    pos: "noun",
    gloss: "Ascanians: German noble dynasty (notably Albert the Bear) who founded and expanded the Margraviate of Brandenburg in the 12th–14th centuries",
  },
  {
    head: "Obotriten",
    pos: "noun",
    gloss: "Obotrites (Abodrites): medieval West Slavic tribal confederation in Mecklenburg and eastern Holstein",
  },
  {
    head: "Kietze",
    pos: "noun",
    gloss: "Kietz: medieval East Elbian service or fishing settlement (often originally Wendish) adjoining a German castle or town",
  },
  {
    head: "Kolonisation",
    pos: "noun",
    gloss: "colonization, settlement (in Moeller, especially the medieval German eastward settlement across the Elbe and Oder)",
  },
  {
    head: "Blutmischung",
    pos: "noun",
    gloss: "admixture of blood, ethnic/ancestral mingling",
  },
  {
    head: "Revolutionärtum",
    pos: "noun",
    gloss: "revolutionism / revolutionary spirit (in Moeller, genuine historical rupture contrasted with mere party revolt)",
  },
  {
    head: "Revolutionsrepublikaner",
    pos: "noun",
    gloss: "revolutionary republican: Moeller’s polemical term for the German republicans of November 1918",
  },
  {
    head: "wilhelminisch",
    pos: "adjective",
    gloss: "Wilhelmine: pertaining to the reign of Kaiser Wilhelm II (1888–1918), its imperial culture, and its political style",
  },
  {
    head: "Entente",
    pos: "noun",
    gloss: "the Entente: the World War I Allied coalition (Britain, France, Russia, and later associated powers)",
  },
  {
    head: "Politisierung",
    pos: "noun",
    gloss: "politicization: drawing a people, culture, or institution into active political consciousness and struggle",
  },
  {
    head: "Menschenalter",
    pos: "noun",
    gloss: "a human lifetime, a generation (roughly thirty years)",
  },
  {
    head: "Selbsthilfe",
    pos: "noun",
    gloss: "self-help, taking one’s fate into one’s own hands without awaiting external rescue",
  },
  {
    head: "Anwartschaft",
    pos: "noun",
    gloss: "expectancy, reversionary claim, historical entitlement",
  },
  {
    head: "Entschlusskraft",
    pos: "noun",
    gloss: "decisiveness, power of resolution (1922 spelling: Entschlußkraft)",
  },
  {
    head: "Vertrauensseligkeit",
    pos: "noun",
    gloss: "guileless credulity, blind over-trustfulness",
  },
  {
    head: "Geistesverfassung",
    pos: "noun",
    gloss: "mental constitution, cast of mind, spiritual disposition",
  },
  {
    head: "Geschichtsauffassung",
    pos: "noun",
    gloss: "conception or philosophy of history",
  },
  {
    head: "weltpolitisch",
    pos: "adjective",
    gloss: "world-political, pertaining to global great-power politics",
  },
  {
    head: "katastrophisch",
    pos: "adjective",
    gloss: "catastrophic, tending toward sudden crisis or rupture",
  },
  {
    head: "Nichtgenie",
    pos: "noun",
    gloss: "non-genius: one who lacks creative political or historical genius",
  },
  // Wave 2 — Ernst Jünger (Das abenteuerliche Herz, 2nd ed.)
  {
    head: "Tastwert",
    pos: "noun",
    gloss: "tactile value: Berensonian/art-critical term adopted by Jünger for the palpable, textural presence of a visual or culinary object",
  },
  {
    head: "Topographie",
    pos: "noun",
    gloss: "topography: exact description of terrain and spatial relief (in Jünger, the cool cartographic layer of the stereoscopic gaze)",
  },
  // Wave 2 — Hans Freyer (Soziologie als Wirklichkeitswissenschaft, Ch. I §§ 1–2)
  {
    head: "Logoswissenschaft",
    pos: "noun",
    gloss: "science of logos: in Freyer, a cultural/human science that treats spiritual creations as timeless, self-contained structures of meaning rather than living historical reality",
  },
  {
    head: "Logos",
    pos: "noun",
    gloss: "logos: objective rational order, meaning-structure, or articulated sense (contrasted in Freyer with Psyche / living process)",
  },
  {
    head: "Sinnzusammenhang",
    pos: "noun",
    gloss: "nexus of meaning, coherent meaning-context (central Dilthey/Freyer category for structured cultural forms)",
  },
  {
    head: "Sinngehalt",
    pos: "noun",
    gloss: "meaning-content, objective significance embodied in a cultural form or act",
  },
  {
    head: "Sinngebiet",
    pos: "noun",
    gloss: "domain of meaning, distinct sphere of objective culture (e.g., art, law, religion, language)",
  },
  {
    head: "Sinnbezirk",
    pos: "noun",
    gloss: "province or precinct of meaning within objective spirit",
  },
  {
    head: "Sinnbereich",
    pos: "noun",
    gloss: "realm or sphere of meaning",
  },
  {
    head: "Sinngebilde",
    pos: "noun",
    gloss: "meaning-formation, structured cultural construct carrying objective sense",
  },
  {
    head: "sinnhaltig",
    pos: "adjective",
    gloss: "meaning-laden, imbued with objective meaning",
  },
  {
    head: "Zweiseitigkeit",
    pos: "noun",
    gloss: "two-sidedness: Freyer’s phenomenological starting point—spiritual reality is simultaneously objective meaning-structure (Logos) and living temporal enactment (Leben/Psyche)",
  },
  {
    head: "Ethos",
    pos: "noun",
    gloss: "ethos: the underlying moral-epistemic attitude or posture demanded by a science or way of life",
  },
  {
    head: "Betrachtungsweise",
    pos: "noun",
    gloss: "mode of consideration, analytical perspective or point of view",
  },
  {
    head: "Erkenntnisaufgabe",
    pos: "noun",
    gloss: "cognitive task, defining epistemological mission of a discipline",
  },
  {
    head: "Erkenntnisziel",
    pos: "noun",
    gloss: "epistemic goal, aim of knowledge",
  },
  {
    head: "Einzelwissenschaft",
    pos: "noun",
    gloss: "special science, individual empirical discipline (contrasted with philosophy)",
  },
  {
    head: "einzelwissenschaftlich",
    pos: "adjective",
    gloss: "pertaining to a special or individual empirical science",
  },
  {
    head: "Kulturphilosophie",
    pos: "noun",
    gloss: "philosophy of culture",
  },
  {
    head: "kulturphilosophisch",
    pos: "adjective",
    gloss: "pertaining to the philosophy of culture",
  },
  {
    head: "Strukturgesetz",
    pos: "noun",
    gloss: "structural law, immanent law governing the organization of a social or cultural whole",
  },
  {
    head: "Strukturlehre",
    pos: "noun",
    gloss: "theory of structure (especially Dilthey’s structural doctrine of spiritual-historical reality)",
  },
  {
    head: "geistesgeschichtlich",
    pos: "adjective",
    gloss: "pertaining to intellectual history / history of ideas (Geistesgeschichte)",
  },
  {
    head: "Wissenschaftssystematik",
    pos: "noun",
    gloss: "systematics of the sciences, logical classification and architecture of scholarly disciplines",
  },
  {
    head: "Wissenschaftsbegriff",
    pos: "noun",
    gloss: "concept of science, foundational definition of a scholarly discipline",
  },
  {
    head: "Kultursystem",
    pos: "noun",
    gloss: "cultural system: Dilthey’s term for an enduring, purposive domain of culture such as law, religion, art, or economy",
  },
  {
    head: "Bedeutungsgehalt",
    pos: "noun",
    gloss: "content of significance, semantic/cultural meaning-content",
  },
  {
    head: "Bedeutungszusammenhang",
    pos: "noun",
    gloss: "nexus of significance, meaningful interconnection of cultural expressions",
  },
  {
    head: "Wirkungszusammenhang",
    pos: "noun",
    gloss: "nexus of effects / dynamic system of interaction (Dilthey’s term for living historical wholes that generate values and purposes)",
  },
  {
    head: "Gestaltenreich",
    pos: "noun",
    gloss: "realm of forms/figures (Freyer’s characterization of Dilthey’s and Hegel’s timeless world of completed cultural forms)",
  },
  {
    head: "Formenwelt",
    pos: "noun",
    gloss: "world of forms, structured realm of cultural shapes",
  },
  {
    head: "formgeworden",
    pos: "adjective",
    gloss: "having taken form, crystallized into objective shape",
  },
  {
    head: "Psychologismus",
    pos: "noun",
    gloss: "psychologism: the reduction of logical, normative, or cultural structures to subjective psychological processes",
  },
  {
    head: "Verwebung",
    pos: "noun",
    gloss: "interweaving, interwoven texture",
  },
  {
    head: "intentional",
    pos: "adjective",
    gloss: "intentional: directed toward an objective meaning or object (phenomenological sense, following Brentano and Husserl)",
  },
  {
    head: "Gliederungsprinzip",
    pos: "noun",
    gloss: "principle of division or articulation",
  },
  {
    head: "Denksystem",
    pos: "noun",
    gloss: "system of thought, philosophical or theoretical system",
  },
  {
    head: "Geistesphilosophie",
    pos: "noun",
    gloss: "philosophy of spirit (especially Hegelian philosophy of objective and absolute spirit)",
  },
  {
    head: "Systemform",
    pos: "noun",
    gloss: "systematic form, architectural structure of a science",
  },
  {
    head: "Perfektum",
    pos: "noun",
    gloss: "perfect tense: in Freyer, grammatical metaphor for Dilthey’s and Hegel’s historical world as already completed, achieved form rather than open present decision",
  },
  {
    head: "objektivieren",
    pos: "verb",
    gloss: "to objectify, to externalize subjective life into enduring objective cultural forms",
  },
  {
    head: "nachkantisch",
    pos: "adjective",
    gloss: "post-Kantian (especially German Idealism: Fichte, Schelling, Hegel)",
  },
  {
    head: "Gesetzlichkeit",
    pos: "noun",
    gloss: "lawfulness, immanent regularity or governing law",
  },
  {
    head: "begrifflich",
    pos: "adjective",
    gloss: "conceptual, belonging to concepts rather than immediate intuition",
  },
  // Wave 2 — Oswald Spengler (Urfragen I. Flamme, Fr. 29–111)
  {
    head: "Makrokosmos",
    pos: "noun",
    gloss: "macrocosm: in Spengler, the surrounding cosmic world-all in polar tension with the free-moving animal microcosm",
  },
  {
    head: "Seelenleben",
    pos: "noun",
    gloss: "life of the soul, inner psychic life arising from the tension between microcosm and macrocosm",
  },
  {
    head: "Wachsein",
    pos: "noun",
    gloss: "waking-being / waking consciousness: Spengler’s core category (from Der Untergang des Abendlandes and Urfragen) for the outward-directed, light-guided awareness of free-moving animals and humans, contrasted with vegetative Dasein",
  },
  {
    head: "Eigenbewegung",
    pos: "noun",
    gloss: "self-motion, autonomous locomotion (distinguishing the animal microcosm from rooted plant life)",
  },
  {
    head: "freibeweglich",
    pos: "adjective",
    gloss: "free-moving, freely mobile (Spengler’s defining trait of animal life detached from the earth)",
  },
  {
    head: "Eros",
    pos: "noun",
    gloss: "Eros: cosmic life-drive and longing (cited by Spengler in dialogue with Ludwig Klages’s Kosmogonischer Eros)",
  },
  {
    head: "Lichtwelt",
    pos: "noun",
    gloss: "world of light: the visual cosmos opened to waking consciousness by sun and eye",
  },
  {
    head: "Sichvollenden",
    pos: "noun",
    gloss: "self-fulfillment, reaching organic completion (nominalized verb in Spengler’s morphology of life)",
  },
  {
    head: "Sichwandeln",
    pos: "noun",
    gloss: "self-transformation, perpetual becoming and flux",
  },
  {
    head: "Glutball",
    pos: "noun",
    gloss: "ball of incandescent fire, molten globe (Spengler’s image of the primordial earth)",
  },
  {
    head: "Sonnenwärme",
    pos: "noun",
    gloss: "solar warmth, heat of the sun",
  },
  {
    head: "Systematiker",
    pos: "noun",
    gloss: "systematizer: in Spengler, a conceptual thinker who freezes living becoming into static abstract categories",
  },
];

export function buildGlossary(fold: (s: string) => string): Map<string, { article: Article; gloss: string }> {
  const map = new Map<string, { article: Article; gloss: string }>();
  for (const item of ITEMS) {
    map.set(fold(item.head), {
      article: {
        head: item.head,
        sections: [{ label: `<i>${item.pos}</i> `, senses: [{ gloss: item.gloss }] }],
      },
      gloss: item.gloss,
    });
  }
  return map;
}
