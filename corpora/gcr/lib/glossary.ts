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
  // Wave 3 — Moeller van den Bruck (Der preußische Stil III & Das dritte Reich II)
  {
    head: "Märkertum",
    pos: "noun",
    gloss: "Brandenburg character / ethos of the Mark: the sober, colonizing East-Elbian temper that Moeller treats as the medieval precursor of Prussianism",
  },
  {
    head: "Brandenburgertum",
    pos: "noun",
    gloss: "Brandenburg character: the austere, pioneering spirit of the Mark Brandenburg prior to the rise of the Prussian monarchy",
  },
  {
    head: "Backsteinbau",
    pos: "noun",
    gloss: "brick architecture (specifically North German Brick Gothic, Backsteingotik, from Bruges and Lübeck through Brandenburg to Marienburg and Reval)",
  },
  {
    head: "Formstein",
    pos: "noun",
    gloss: "molded brick, shaped terracotta architectural brick used for portals, friezes, and tracery in North German Gothic",
  },
  {
    head: "Haustein",
    pos: "noun",
    gloss: "hewn stone, dressed ashlar masonry (contrasted with brick and erratic fieldstone boulders in medieval Brandenburg)",
  },
  {
    head: "Kolonialstil",
    pos: "noun",
    gloss: "colonial style: in Moeller, the austere, disciplined architectural idiom forged in the German East Elbian settlement lands",
  },
  {
    head: "kolonisatorisch",
    pos: "adjective",
    gloss: "colonizing, pertaining to the medieval German eastward settlement (Ostsiedlung)",
  },
  {
    head: "Ordensland",
    pos: "noun",
    gloss: "Teutonic Order’s lands (Ordensstaat): the medieval monastic state of the Teutonic Knights in Prussia and Livonia",
  },
  {
    head: "blutlich",
    pos: "adjective",
    gloss: "by blood, pertaining to lineage or descent (common Weimar-era cultural-historical adjective)",
  },
  {
    head: "Entschwärmung",
    pos: "noun",
    gloss: "rapturous dispersal, Romantic outward flight (Moeller’s coinage for the Ghibelline imperial longing toward Italy, contrasted with Guelph realism)",
  },
  {
    head: "Tatmenschentum",
    pos: "noun",
    gloss: "breed of men of action, active practical ethos",
  },
  {
    head: "Paladinenstil",
    pos: "noun",
    gloss: "paladin style: Moeller’s term for the austere, fortified Ottonian marcher architecture of early Brandenburg",
  },
  {
    head: "Wieckhaus",
    pos: "noun",
    gloss: "defensive wall-house (Wieckhaus): small half-timbered tower-houses built directly into the medieval ring wall of Neubrandenburg",
  },
  {
    head: "Glastklinker",
    pos: "noun",
    gloss: "glazed / lustrous clinker brick (from archaic Glast, “luster, glaze”), alternating with red brick on St. Catherine’s Church in Brandenburg",
  },
  {
    head: "kameralistisch",
    pos: "adjective",
    gloss: "cameralist: pertaining to Cameralism, the early modern German science of state administration, fiscal discipline, and public economy",
  },
  {
    head: "Soldatenkönig",
    pos: "noun",
    gloss: "the Soldier King: sobriquet of King Frederick William I of Prussia (r. 1713–1740), architect of the Prussian army and bureaucracy",
  },
  {
    head: "Kammergericht",
    pos: "noun",
    gloss: "Chamber Court: the supreme court of Brandenburg-Prussia in Berlin, symbol of Prussian judicial independence",
  },
  {
    head: "Schwanenorden",
    pos: "noun",
    gloss: "Order of the Swan: chivalric-religious brotherhood founded by Elector Frederick II of Brandenburg in 1440",
  },
  {
    head: "Remter",
    pos: "noun",
    gloss: "refectory, great vaulted dining and assembly hall of a monastery or Teutonic Order castle (especially at Marienburg)",
  },
  {
    head: "Geschichtsanschauung",
    pos: "noun",
    gloss: "conception or view of history (especially Marx’s materialistische Geschichtsanschauung, the materialist conception of history)",
  },
  {
    head: "Bevölkerungsproblem",
    pos: "noun",
    gloss: "population problem: in Moeller’s Das dritte Reich II, the demographic crisis of an overcrowded, land-constrained industrial nation",
  },
  {
    head: "Bevölkerungsgesetz",
    pos: "noun",
    gloss: "law of population (Malthus’s demographic principle and Marx’s reinterpretation via the “industrial reserve army”)",
  },
  {
    head: "Übervölkerungsproblem",
    pos: "noun",
    gloss: "problem of overpopulation (central to Moeller’s argument against Marxism and Versailles)",
  },
  {
    head: "übervölkernd",
    pos: "adjective",
    gloss: "overpopulating, rapidly outgrowing its territorial carrying capacity",
  },
  {
    head: "übervölkert",
    pos: "adjective",
    gloss: "overpopulated, overcrowded",
  },
  {
    head: "Neumalthusianismus",
    pos: "noun",
    gloss: "Neo-Malthusianism: advocacy of deliberate birth control to limit population growth (attacked by Moeller in Das dritte Reich II)",
  },
  {
    head: "Entwirtschaftung",
    pos: "noun",
    gloss: "de-economization: freeing social and political life from the primacy of economic calculation (contrasted by Moeller with Verwirtschaftung)",
  },
  {
    head: "Verwirtschaftung",
    pos: "noun",
    gloss: "economization: the subordination of all political, moral, and spiritual life to economic categories",
  },
  {
    head: "Wirtschaftsordnung",
    pos: "noun",
    gloss: "economic order, structural organization of an economy",
  },
  {
    head: "Wirtschaftmensch",
    pos: "noun",
    gloss: "economic man (homo oeconomicus): a human type reduced to material production and commercial calculation",
  },
  {
    head: "Ernährungsbasis",
    pos: "noun",
    gloss: "food-supply base, agricultural subsistence base of a nation",
  },
  {
    head: "Völkerbesitz",
    pos: "noun",
    gloss: "territorial and material patrimony of peoples (contrasted by Moeller with private property, Privatbesitz)",
  },
  {
    head: "Völkergegensatz",
    pos: "noun",
    gloss: "antagonism between peoples/nations (which Moeller argues overrides international class solidarity)",
  },
  {
    head: "Arbeiterschaft",
    pos: "noun",
    gloss: "the working class, workforce as a collective body",
  },
  {
    head: "Antimilitarismus",
    pos: "noun",
    gloss: "antimilitarism, political opposition to standing armies and military ethos",
  },
  {
    head: "katilinarisch",
    pos: "adjective",
    gloss: "Catilinarian: reckless, rootless, conspiratorially destructive (after the Roman conspirator Catiline, popularized in German politics by Bismarck’s phrase “Catilinarian existences”)",
  },
  {
    head: "Aufklärer",
    pos: "noun",
    gloss: "Enlightenment thinker, rationalist philosophe",
  },
  {
    head: "rationalistisch",
    pos: "adjective",
    gloss: "rationalistic, relying solely on abstract reason and logical construction",
  },
  {
    head: "dualistisch",
    pos: "adjective",
    gloss: "dualistic, structured by an irreducible polarity of two opposing principles",
  },
  {
    head: "Materialist",
    pos: "noun",
    gloss: "materialist: adherent of philosophical or historical materialism",
  },
  {
    head: "Stofflichkeit",
    pos: "noun",
    gloss: "materiality, crass material substance or matter",
  },
  {
    head: "Folgerichtigkeit",
    pos: "noun",
    gloss: "logical consistency, inner necessity and rigor of development",
  },
  {
    head: "Bedingtheit",
    pos: "noun",
    gloss: "conditionedness, historical or material dependence on circumstances",
  },
  {
    head: "Geschichtlichkeit",
    pos: "noun",
    gloss: "historicity, concrete rootedness in historical time",
  },
  {
    head: "Staatskunst",
    pos: "noun",
    gloss: "statecraft, the art of governing and shaping a state",
  },
  {
    head: "korporativ",
    pos: "adjective",
    gloss: "corporatist, organized through vocational estates or guilds rather than parliamentary parties",
  },
  {
    head: "Diesseitigkeit",
    pos: "noun",
    gloss: "this-worldliness, confinement to purely earthly, immanent existence",
  },
  {
    head: "Exploitation",
    pos: "noun",
    gloss: "exploitation (19th-century Marxian loanword for Ausbeutung)",
  },
  {
    head: "Klassengegensatz",
    pos: "noun",
    gloss: "class antagonism, structural opposition between social classes",
  },
  {
    head: "Zerdenker",
    pos: "noun",
    gloss: "one who thinks something to pieces, destructive hyper-analyst (Moeller’s epithet for Marx)",
  },
  {
    head: "Fesseler",
    pos: "noun",
    gloss: "shackler, binder, one who puts a nation in chains",
  },
  {
    head: "subaltern",
    pos: "adjective",
    gloss: "subaltern, subordinate, petty-mindedly bureaucratic",
  },
  {
    head: "tagfällig",
    pos: "adjective",
    gloss: "ephemeral, belonging merely to the passing day",
  },
  {
    head: "Wägbarkeit",
    pos: "noun",
    gloss: "ponderability, calculable/measurable factor (contrast Bismarck’s Imponderabilien)",
  },
  {
    head: "Rechenexempel",
    pos: "noun",
    gloss: "arithmetic exercise, bloodless calculation",
  },
  {
    head: "gleichviel",
    pos: "conjunction",
    gloss: "no matter whether, regardless, all the same",
  },
  // Wave 3 — Ernst Jünger (Das abenteuerliche Herz, 2. Fassung, Pieces 19–33)
  {
    head: "Oberförster",
    pos: "noun",
    gloss: "Chief Ranger / Head Forester: recurring sinister archetype in Jünger’s dream-piece (1938) and novel Auf den Marmorklippen (1939), embodying chthonic terror and tyrannical forest power",
  },
  {
    head: "Beschwerdebuch",
    pos: "noun",
    gloss: "complaint book, ledger of grievances",
  },
  {
    head: "Zweiteilung",
    pos: "noun",
    gloss: "bipartition, division into two halves",
  },
  {
    head: "Vielteilung",
    pos: "noun",
    gloss: "multiple division, subdivision into many parts",
  },
  {
    head: "Sperrknoten",
    pos: "noun",
    gloss: "stopper knot, locking knot in a snare or cord",
  },
  {
    head: "Einflüsterung",
    pos: "noun",
    gloss: "insinuation, whispered prompting or temptation",
  },
  {
    head: "phosphorisch",
    pos: "adjective",
    gloss: "phosphorescent, glowing with ghostly pale luminescence",
  },
  {
    head: "allzubald",
    pos: "adverb",
    gloss: "all too soon, prematurely",
  },
  {
    head: "metalogisch",
    pos: "adjective",
    gloss: "metalogical: transcending ordinary formal logic (Jünger’s term for Nigromontanus’s hidden figures of order)",
  },
  {
    head: "Guckkasten",
    pos: "noun",
    gloss: "peep-show box, optical viewing box showing miniature illuminated scenes",
  },
  {
    head: "Stanhopea",
    pos: "noun",
    gloss: "Stanhopea: genus of fragrant, pendulous tropical orchids admired by Jünger in the Dahlem greenhouses and in Naples",
  },
  {
    head: "Vanda",
    pos: "noun",
    gloss: "Vanda: genus of tropical Asian orchids with vivid blue or spotted blooms",
  },
  {
    head: "Dohne",
    pos: "noun",
    gloss: "springe, horsehair bird-snare hung in woods",
  },
  {
    head: "fängisch",
    pos: "adjective",
    gloss: "cocked, set to catch (hunting term for a live trap or snare)",
  },
  {
    head: "blatten",
    pos: "verb",
    gloss: "to call a roebuck by whistling on a beech leaf or reed (hunting term, Blattjagd)",
  },
  {
    head: "Urzeugung",
    pos: "noun",
    gloss: "spontaneous generation, primordial self-origination of life",
  },
  // Wave 3 — Hans Freyer (Soziologie als Wirklichkeitswissenschaft I, §§ 3–5)
  {
    head: "logoswissenschaftlich",
    pos: "adjective",
    gloss: "pertaining to a science of logos (Logoswissenschaft): treating cultural or social phenomena as timeless structures of objective meaning rather than historical reality",
  },
  {
    head: "Vergesellschaftung",
    pos: "noun",
    gloss: "sociation (Georg Simmel’s core category): the recurring forms of reciprocal interaction through which individuals constitute society",
  },
  {
    head: "Begriffsbildung",
    pos: "noun",
    gloss: "concept formation, the logical construction of scientific concepts",
  },
  {
    head: "Formbegriff",
    pos: "noun",
    gloss: "concept of form (specifically Simmel’s sociological abstraction separating timeless “forms” of sociation from historical “contents”)",
  },
  {
    head: "Formanalyse",
    pos: "noun",
    gloss: "formal analysis, morphological dissection of social forms",
  },
  {
    head: "Formwandel",
    pos: "noun",
    gloss: "transformation of form, morphological change over time",
  },
  {
    head: "Erkenntnisideal",
    pos: "noun",
    gloss: "ideal of knowledge, epistemological standard governing a science",
  },
  {
    head: "Abstraktionsweise",
    pos: "noun",
    gloss: "mode of abstraction, methodological procedure of isolating formal features",
  },
  {
    head: "Bildungsgesetz",
    pos: "noun",
    gloss: "law of formation, immanent structural principle generating a social or cultural form",
  },
  {
    head: "Bündigkeit",
    pos: "noun",
    gloss: "cogency, concise logical rigor and conclusiveness",
  },
  {
    head: "Ideenbildung",
    pos: "noun",
    gloss: "formation of ideas, generation of intellectual or ideological systems",
  },
  {
    head: "Verbandsleben",
    pos: "noun",
    gloss: "associational / corporate life (Dilthey’s sphere of social associations and institutions)",
  },
  {
    head: "Wirklichkeitscharakter",
    pos: "noun",
    gloss: "character of reality: in Freyer, the irreducibly temporal, existential actuality of social structures",
  },
  {
    head: "Zweckzusammenhang",
    pos: "noun",
    gloss: "purposive nexus (Dilthey): a cultural or institutional system organized around a shared objective purpose",
  },
  {
    head: "Gesellschaftswissenschaft",
    pos: "noun",
    gloss: "science of society, social science (19th-century German term used by Stein, Mohl, and Dilthey)",
  },
  {
    head: "Systemwissenschaft",
    pos: "noun",
    gloss: "systematic science (as opposed to narrative history)",
  },
  {
    head: "Kunstwissenschaft",
    pos: "noun",
    gloss: "science of art, systematic art history and aesthetics",
  },
  {
    head: "Wissenschaftslehre",
    pos: "noun",
    gloss: "theory of science, methodology and epistemology of the sciences (used by Fichte, Dilthey, and Max Weber)",
  },
  {
    head: "Wechselwirkungsform",
    pos: "noun",
    gloss: "form of reciprocal interaction (Simmel’s sociological unit of analysis)",
  },
  {
    head: "Lebensvorgang",
    pos: "noun",
    gloss: "life-process, living historical event or activity",
  },
  {
    head: "Geschehensseite",
    pos: "noun",
    gloss: "processual / event-side of spiritual reality (contrasted with its objective meaning-side)",
  },
  {
    head: "Gesamtkultur",
    pos: "noun",
    gloss: "total culture, the comprehensive cultural whole of an epoch",
  },
  {
    head: "Naturrecht",
    pos: "noun",
    gloss: "natural law, rationalist doctrine of universal pre-political rights and social contract",
  },
  {
    head: "naturrechtlich",
    pos: "adjective",
    gloss: "pertaining to natural-law theory",
  },
  {
    head: "allererst",
    pos: "adverb",
    gloss: "first and foremost, only then, in the very first place",
  },
  {
    head: "aufweisbar",
    pos: "adjective",
    gloss: "demonstrable, empirically or phenomenologically exhibitable",
  },
  {
    head: "ressortmäßig",
    pos: "adjective",
    gloss: "departmental, divided merely by administrative or disciplinary jurisdiction",
  },
  {
    head: "typologisch",
    pos: "adjective",
    gloss: "typological, classifying by ideal or recurring structural types",
  },
  {
    head: "dienstbar",
    pos: "adjective",
    gloss: "subservient, pressed into service as an auxiliary tool",
  },
  {
    head: "rekurrieren",
    pos: "verb",
    gloss: "to have recourse to, to refer back to",
  },
  {
    head: "entwirklichen",
    pos: "verb",
    gloss: "to derealize, to strip a historical structure of its concrete existential reality",
  },
  {
    head: "entzeitlichen",
    pos: "verb",
    gloss: "to detemporalize, to lift a historical phenomenon out of irreversible concrete time",
  },
  {
    head: "d.h.",
    pos: "adverb",
    gloss: "das heißt — that is, i.e.",
  },
  // Wave 3 — Oswald Spengler (Urfragen II. Erwachen — Wachsein / Ich und Welt)
  {
    head: "Physiognomik",
    pos: "noun",
    gloss: "physiognomics: in Spengler, intuitive, holistic understanding of living forms as expressions of destiny, opposed to analytical Systematik",
  },
  {
    head: "Urtatsache",
    pos: "noun",
    gloss: "primordial fact: an irreducible, pre-conceptual datum of living existence (such as Sum, world, or microcosm–macrocosm polarity)",
  },
  {
    head: "Grundtatsache",
    pos: "noun",
    gloss: "fundamental fact, foundational datum",
  },
  {
    head: "Sinnenwelt",
    pos: "noun",
    gloss: "sensory world, the shared outer world disclosed through the senses",
  },
  {
    head: "Sinnenleben",
    pos: "noun",
    gloss: "sensory life, living activity of the senses (preferred by Spengler over the static noun Sinne)",
  },
  {
    head: "Leibesleben",
    pos: "noun",
    gloss: "bodily life, the body conceived as living process rather than static object",
  },
  {
    head: "Kleinwelt",
    pos: "noun",
    gloss: "little world: Spengler’s German rendering of Mikrokosmos, set in polar tension against the surrounding Umwelt / Makrokosmos",
  },
  {
    head: "Einzelwesen",
    pos: "noun",
    gloss: "individual creature, singular living organism",
  },
  {
    head: "Bewusstseinsstufe",
    pos: "noun",
    gloss: "level or stage of consciousness (Spengler distinguishes primary waking-being from secondary reflective noticing, Bemerken)",
  },
  {
    head: "Sichbesinnen",
    pos: "noun",
    gloss: "coming to oneself, reflective recollection upon awakening",
  },
  {
    head: "Wortdenken",
    pos: "noun",
    gloss: "word-bound thinking, conceptual thought mediated by human language",
  },
  {
    head: "Wortsprechen",
    pos: "noun",
    gloss: "verbal speech, articulate word-language",
  },
  {
    head: "Sternenwelt",
    pos: "noun",
    gloss: "stellar universe: in Spengler, the mathematical construct of modern astronomy, contrasted with the lived starry sky (Sternenhimmel)",
  },
  {
    head: "zeithaft",
    pos: "adjective",
    gloss: "temporal, belonging to irreversible lived time and becoming (as opposed to spatial extension)",
  },
  {
    head: "Naturforscher",
    pos: "noun",
    gloss: "natural scientist, investigator of nature",
  },
  {
    head: "Wirkungswelt",
    pos: "noun",
    gloss: "effectual world (after Jakob von Uexküll’s Wirkwelt): the sphere of action paired with an organism’s perceptual world (Merkwelt)",
  },
  {
    head: "Ignorabismus",
    pos: "noun",
    gloss: "Ignorabismus (Spengler’s printed form of Emil du Bois-Reymond’s 1872 dictum Ignorabimus, “we shall not know”): assertion of absolute limits to conceptual knowledge",
  },
  {
    head: "zerdenken",
    pos: "verb",
    gloss: "to think to pieces, to dissolve living unity through hyper-analytical reflection",
  },
  {
    head: "Großstädter",
    pos: "noun",
    gloss: "megalopolitan, inhabitant of the late-civilizational world-city (Spengler’s type of detached intellectual consciousness)",
  },
  {
    head: "Konstruktionsbezeichnung",
    pos: "noun",
    gloss: "structural specification / schematic notation (Spengler’s printed reading in Fr. 13, contrasted with a living cathedral)",
  },
  // Additional high-frequency cross-corpus terms (Wave 3)
  {
    head: "Bewegungsfreiheit",
    pos: "noun",
    gloss: "freedom of movement, geopolitical and demographic room for maneuver",
  },
  {
    head: "Lebensverhältnis",
    pos: "noun",
    gloss: "condition or relation of life (Marx’s materielle Lebensverhältnisse, material conditions of life)",
  },
  {
    head: "Klages",
    pos: "proper noun",
    gloss: "Ludwig Klages (1872–1956), German Lebensphilosophie thinker (Der Geist als Widersacher der Seele; Vom kosmogonischen Eros), engaged by Spengler in Urfragen",
  },
  {
    head: "rückschauend",
    pos: "adjective",
    gloss: "retrospective, backward-looking",
  },
  {
    head: "planvoll",
    pos: "adjective",
    gloss: "methodical, deliberately planned",
  },
  {
    head: "Hochentwicklung",
    pos: "noun",
    gloss: "high development, advanced stage of cultural or artistic maturity",
  },
  {
    head: "kenntlich",
    pos: "adjective",
    gloss: "recognizable, distinctly marked",
  },
  {
    head: "stimmungsmäßig",
    pos: "adjective",
    gloss: "mood-driven, pertaining to atmosphere or affective disposition",
  },
  {
    head: "weltwirtschaftlich",
    pos: "adjective",
    gloss: "pertaining to the world economy, global-economic",
  },
  {
    head: "wahrmachen",
    pos: "verb",
    gloss: "to make true, to fulfill or realize in deed",
  },
  {
    head: "nahebringen",
    pos: "verb",
    gloss: "to bring close, to convey vividly to understanding",
  },
  {
    head: "Durchdringung",
    pos: "noun",
    gloss: "interpenetration, thorough permeation",
  },
  {
    head: "Capri",
    pos: "proper noun",
    gloss: "Capri (Italian island in the Bay of Naples; also the dry white wine of Capri served with squid in Jünger’s Frutti di mare)",
  },
  {
    head: "unverhüllt",
    pos: "adjective",
    gloss: "unveiled, undisguised, nakedly revealed",
  },
  {
    head: "Entwicklungstendenz",
    pos: "noun",
    gloss: "developmental tendency, historical trajectory",
  },
  {
    head: "Einzelwille",
    pos: "noun",
    gloss: "individual will (Dilthey’s term for personal wills bound together into collective associations, Willensverbände)",
  },
  {
    head: "Triglav",
    pos: "proper noun",
    gloss: "Triglav: three-headed Slavic deity worshipped by the Wends at Brandenburg (Brennabor) and Stettin before Christianization",
  },
  {
    head: "winklig",
    pos: "adjective",
    gloss: "angular, winding, full of nooks and crannies",
  },
  // Wave 4 — Moeller van den Bruck (Königsberg & Liberal)
  {
    head: "Preußenkönig",
    pos: "noun",
    gloss: "King in/of Prussia (especially Frederick I, crowned at Königsberg in 1701, and his successors)",
  },
  {
    head: "Deutschheit",
    pos: "noun",
    gloss: "Germanness, the inner German character and ethos",
  },
  {
    head: "Deutschorden",
    pos: "noun",
    gloss: "the Teutonic Order (Deutscher Orden), the crusading military-monastic order that founded the Prussian Ordensstaat",
  },
  {
    head: "Königlichkeit",
    pos: "noun",
    gloss: "kingship, royal dignity (in Moeller, Prussia’s 1701 elevation to royal status at Königsberg)",
  },
  {
    head: "Sonderbewusstsein",
    pos: "noun",
    gloss: "distinctive/separate consciousness (in Moeller, Prussianism crystallizing as a distinct consciousness within Germandom)",
  },
  {
    head: "Sonderbildung",
    pos: "noun",
    gloss: "distinctive formation, special historical development",
  },
  {
    head: "Gnadentum",
    pos: "noun",
    gloss: "kingship by divine grace, sense of dynastic election",
  },
  {
    head: "Habsburger",
    pos: "noun",
    gloss: "Habsburg: member of the imperial Austrian ruling house (contrasted by Moeller with Brandenburg-Prussia)",
  },
  {
    head: "Anschauungswelt",
    pos: "noun",
    gloss: "world of outlook / worldview-sphere, cohesive imaginative and political horizon",
  },
  {
    head: "Freimaurertum",
    pos: "noun",
    gloss: "Freemasonry (attacked by Moeller in Das dritte Reich III as an anonymous Enlightenment network aligned with Western liberalism)",
  },
  {
    head: "freimaurerisch",
    pos: "adjective",
    gloss: "Masonic, pertaining to Freemasonry",
  },
  {
    head: "Hochloge",
    pos: "noun",
    gloss: "Grand Lodge / high lodge in Freemasonry",
  },
  {
    head: "Sophist",
    pos: "noun",
    gloss: "Sophist: Greek teacher of rhetoric and relativism (Protagoras, Gorgias), cast by Moeller as the ancient prototype of the liberal man",
  },
  {
    head: "aufklärerisch",
    pos: "adjective",
    gloss: "Enlightenment-minded, rationalist-enlightening (often pejorative in Moeller)",
  },
  {
    head: "unliberal",
    pos: "adjective",
    gloss: "illiberal, anti-liberal, standing outside liberal categories",
  },
  {
    head: "Menschenrechtler",
    pos: "noun",
    gloss: "partisan or doctrinaire advocate of the universal “Rights of Man” (1789)",
  },
  {
    head: "Menschheitsgedanke",
    pos: "noun",
    gloss: "idea of universal “humanity” (critiqued by Moeller when deployed as an ideological weapon by Western powers)",
  },
  {
    head: "Freiheitsbegriff",
    pos: "noun",
    gloss: "concept of freedom (contrasting liberal “freedom from bonds” with conservative creative freedom within bonds)",
  },
  {
    head: "Machtstellung",
    pos: "noun",
    gloss: "position of power, geopolitical or institutional power base",
  },
  {
    head: "Lebensführung",
    pos: "noun",
    gloss: "conduct of life, disciplined personal and ethical bearing",
  },
  {
    head: "Jesuitismus",
    pos: "noun",
    gloss: "Jesuitism, casuistical moral reasoning (paired by Moeller with liberal double-dealing)",
  },
  {
    head: "Revolutionsgewinn",
    pos: "noun",
    gloss: "gain or positive fruit won from revolution",
  },
  {
    head: "Schutzform",
    pos: "noun",
    gloss: "protective form, institutional shell shielding partisan or private self-interest",
  },
  {
    head: "Selbstüberwindung",
    pos: "noun",
    gloss: "self-overcoming, mastery over one’s own ego or weakness",
  },
  {
    head: "Unfolgerichtigkeit",
    pos: "noun",
    gloss: "inconsistency, lack of logical or political consequence",
  },
  {
    head: "unfolgerichtig",
    pos: "adjective",
    gloss: "inconsistent, inconsequent",
  },
  {
    head: "volklich",
    pos: "adjective",
    gloss: "pertaining to the people (Volk), folk-grounded, national-communal",
  },
  {
    head: "Volklichkeit",
    pos: "noun",
    gloss: "peoplehood, rootedness in the concrete life of a Volk",
  },
  {
    head: "westlerisch",
    pos: "adjective",
    gloss: "Westernizing, oriented toward Anglo-French liberal civilization",
  },
  {
    head: "Westlertum",
    pos: "noun",
    gloss: "Westernism: uncritical imitation of Western European liberal-parliamentary political forms",
  },
  {
    head: "Demokratentum",
    pos: "noun",
    gloss: "parliamentary democratism, the party ethos of Weimar democrats",
  },
  {
    head: "Einkreisungspolitik",
    pos: "noun",
    gloss: "policy of encirclement: pre-1914 Entente diplomatic encirclement of the German Empire",
  },
  {
    head: "Grundsatzreiterei",
    pos: "noun",
    gloss: "doctrinaire stickling for abstract principles without political instinct",
  },
  {
    head: "Parteikonservativismus",
    pos: "noun",
    gloss: "party conservatism: stagnant parliamentary-dynastic conservatism contrasted with living conservative thought",
  },
  {
    head: "Parteiführer",
    pos: "noun",
    gloss: "party leader, parliamentary faction boss",
  },
  {
    head: "Parteileben",
    pos: "noun",
    gloss: "party life, parliamentary party politics",
  },
  {
    head: "Schiedsrichtertum",
    pos: "noun",
    gloss: "self-appointed arbitership (specifically Woodrow Wilson’s role at Versailles)",
  },
  {
    head: "Klüngelwesen",
    pos: "noun",
    gloss: "cliquishness, politics run by self-serving coteries and networks",
  },
  {
    head: "Wigh",
    pos: "noun",
    gloss: "Whig (Moeller’s 1931 spelling): the historic English liberal-parliamentary party",
  },
  {
    head: "Tory",
    pos: "noun",
    gloss: "Tory: the historic English conservative party (e.g., Edmund Burke)",
  },
  {
    head: "Nationalphilosophie",
    pos: "noun",
    gloss: "national philosophy (in Moeller, utilitarianism as England’s de facto national philosophy)",
  },
  {
    head: "Machiavellismus",
    pos: "noun",
    gloss: "Machiavellianism, cynical power-political calculation",
  },
  {
    head: "Kompromisspolitik",
    pos: "noun",
    gloss: "politics of compromise",
  },
  {
    head: "Weltbloßstellung",
    pos: "noun",
    gloss: "worldwide exposure or unmasking before global opinion",
  },
  {
    head: "Weltgerechtigkeit",
    pos: "noun",
    gloss: "world justice (specifically Wilson’s proclaimed ideal of global justice)",
  },
  {
    head: "weltanschauungsmäßig",
    pos: "adjective",
    gloss: "ideological, pertaining to worldview (Weltanschauung)",
  },
  {
    head: "Standpunktlosigkeit",
    pos: "noun",
    gloss: "lack of any fixed standpoint, unprincipled opportunism",
  },
  {
    head: "Umtrieb",
    pos: "noun",
    gloss: "intrigue, machination, subversive plotting (usually plural: Umtriebe)",
  },
  {
    head: "Vorspiegelung",
    pos: "noun",
    gloss: "pretense, deceptive illusion, sham",
  },
  {
    head: "Vortäuschung",
    pos: "noun",
    gloss: "simulation, feigning, deceptive pretense",
  },
  {
    head: "Unduldsamkeit",
    pos: "noun",
    gloss: "intolerance",
  },
  {
    head: "Rückständigkeit",
    pos: "noun",
    gloss: "backwardness",
  },
  {
    head: "Verweichlichung",
    pos: "noun",
    gloss: "softening, enervation, loss of rigor",
  },
  {
    head: "Rechtlichkeit",
    pos: "noun",
    gloss: "uprightness, probity, sense of fairness",
  },
  {
    head: "Wohlhabenheit",
    pos: "noun",
    gloss: "prosperity, comfortable affluence",
  },
  {
    head: "Selbstgefühl",
    pos: "noun",
    gloss: "self-assurance, sense of self-worth, pride",
  },
  {
    head: "Scheingefecht",
    pos: "noun",
    gloss: "mock battle, sham fight",
  },
  {
    head: "Interessengegensatz",
    pos: "noun",
    gloss: "conflict of interests",
  },
  {
    head: "Staatsauffassung",
    pos: "noun",
    gloss: "conception of the state",
  },
  {
    head: "Friedensbedingung",
    pos: "noun",
    gloss: "peace term, condition of peace",
  },
  {
    head: "Machtbereich",
    pos: "noun",
    gloss: "sphere of power, domain of rule",
  },
  {
    head: "Irreführung",
    pos: "noun",
    gloss: "misleading, deliberate deception",
  },
  {
    head: "Eigenliebe",
    pos: "noun",
    gloss: "self-love (amour-propre / Benthamite self-interest)",
  },
  {
    head: "nationalpolitisch",
    pos: "adjective",
    gloss: "pertaining to national politics",
  },
  {
    head: "Fortschrittsglaube",
    pos: "noun",
    gloss: "faith in progress, Enlightenment belief in linear historical betterment",
  },
  {
    head: "Klassenkampfgedanke",
    pos: "noun",
    gloss: "idea of class struggle",
  },
  {
    head: "Sechzigmillionenvolk",
    pos: "noun",
    gloss: "a people of sixty million (Germany’s post-1918 population)",
  },
  {
    head: "Generationswechsel",
    pos: "noun",
    gloss: "generational turnover, passing of the torch to a new generation",
  },
  // Wave 4 — Ernst Jünger (Das abenteuerliche Herz III, Pieces 34–47)
  {
    head: "Désinvolture",
    pos: "noun",
    gloss: "Désinvolture (French, from Spanish desenvoltura): in Jünger’s celebrated Piece 46, godlike ease and unselfconscious poise—“the innocence of power”",
  },
  {
    head: "Abzucht",
    pos: "noun",
    gloss: "Abzucht: the canalized stream (< Low German Agetocht < Latin aquaeductus) flowing through Goslar past the Wasserburg",
  },
  {
    head: "Posaunist",
    pos: "noun",
    gloss: "trumpeter / trombonist: Jünger’s type of loud, optimistic booster paired against the anxious Skrupulant (Piece 44)",
  },
  {
    head: "Skrupulant",
    pos: "noun",
    gloss: "scrupulant: Jünger’s type of microscopic, hyper-anxious brooder obsessed with hidden impurities or sins (Piece 44)",
  },
  {
    head: "kristallisch",
    pos: "adjective",
    gloss: "crystalline: geometric, faceted, diamond-hard clarity of form (Jünger’s recurring optical-mineralogical ideal)",
  },
  {
    head: "Gegenfarbe",
    pos: "noun",
    gloss: "complementary/counter-color (Goethean color theory: the balancing retinal afterimage evoked by staring at a color)",
  },
  {
    head: "Zinnia",
    pos: "noun",
    gloss: "zinnia: Mexican aster-family flower whose glowing mineral petals anchor Jünger’s Piece 41",
  },
  {
    head: "Urrasse",
    pos: "noun",
    gloss: "primal race, archaic human stratum surfacing in extreme moments",
  },
  {
    head: "sammetrot",
    pos: "adjective",
    gloss: "velvet-red (archaic Sammet = velvet)",
  },
  {
    head: "Firneis",
    pos: "noun",
    gloss: "glacial névé / old alpine firn-ice",
  },
  {
    head: "Ronde",
    pos: "noun",
    gloss: "military round of inspection, sentry patrol",
  },
  {
    head: "Schauopfer",
    pos: "noun",
    gloss: "ceremonial/spectacular sacrifice offered in full view",
  },
  {
    head: "Rummelplatz",
    pos: "noun",
    gloss: "fairground, carnival midway",
  },
  {
    head: "Lebensmacht",
    pos: "noun",
    gloss: "vital power, elemental force of life",
  },
  {
    head: "unbewegt",
    pos: "adjective",
    gloss: "unmoved, motionless, imperturbable",
  },
  {
    head: "vergittert",
    pos: "adjective",
    gloss: "barred, latticed, fitted with iron grilles",
  },
  {
    head: "Unverletzbarkeit",
    pos: "noun",
    gloss: "invulnerability, inviolability (of the detached spirit amid chaos)",
  },
  {
    head: "sinnreich",
    pos: "adjective",
    gloss: "ingenious, richly meaningful",
  },
  {
    head: "wohlgefällig",
    pos: "adjective",
    gloss: "complacent, pleased with oneself, well-pleasing",
  },
  {
    head: "wütig",
    pos: "adjective",
    gloss: "furious, raging",
  },
  {
    head: "Mäzenas",
    pos: "proper noun",
    gloss: "Gaius Maecenas (c. 70–8 BC), Roman statesman and archetype of munificent aristocratic patronage",
  },
  {
    head: "Adept",
    pos: "noun",
    gloss: "adept, initiate in an esoteric art or secret discipline",
  },
  {
    head: "Beängstigung",
    pos: "noun",
    gloss: "anguish, oppressive dread",
  },
  // Wave 4 — Hans Freyer (Soziologie als Wirklichkeitswissenschaft, Ch. I §§ 6–7)
  {
    head: "Simmel",
    pos: "proper noun",
    gloss: "Georg Simmel (1858–1918), founder of German formal sociology (Soziologie, 1908), analyzed by Freyer in Ch. I §§ 5–6",
  },
  {
    head: "Gesellschaftsbegriff",
    pos: "noun",
    gloss: "concept of society (formal vs. substantive vs. historical-actual in Freyer’s critique)",
  },
  {
    head: "Gesellschaftslehre",
    pos: "noun",
    gloss: "theory of society (also Othmar Spann’s major treatise, Gesellschaftslehre)",
  },
  {
    head: "Gesellschaftsphilosophie",
    pos: "noun",
    gloss: "social philosophy (specifically Othmar Spann’s Gesellschaftsphilosophie, 1928)",
  },
  {
    head: "Ausgliederung",
    pos: "noun",
    gloss: "organic articulation / differentiation: Othmar Spann’s master concept for how a spiritual totality unfolds into subordinate members and estates",
  },
  {
    head: "ausgliedern",
    pos: "verb",
    gloss: "to articulate organically, to differentiate out from a spiritual whole (Spann’s technical verb)",
  },
  {
    head: "ausgegliedert",
    pos: "adjective",
    gloss: "organically articulated, differentiated out from a totality",
  },
  {
    head: "Ausgliederungsordnung",
    pos: "noun",
    gloss: "order of organic articulation: Spann’s hierarchical structure through which spirit unfolds into society",
  },
  {
    head: "Umgliederung",
    pos: "noun",
    gloss: "re-articulation: in Spann, empirical-historical reshaping of an underlying timeless order of articulation",
  },
  {
    head: "Fehlausgliederung",
    pos: "noun",
    gloss: "mal-articulation, defective or degenerate social unfolding (Spann’s category for historical decline)",
  },
  {
    head: "Emanatismus",
    pos: "noun",
    gloss: "emanationism: metaphysical system deriving concrete reality by timeless outflow from an absolute center (Freyer’s diagnosis of Spann)",
  },
  {
    head: "Deduktion",
    pos: "noun",
    gloss: "deduction, systematic derivation from first principles",
  },
  {
    head: "Beziehungswissenschaft",
    pos: "noun",
    gloss: "science of relations (relational sociology): Leopold von Wiese’s formal-sociological system reducing social life to distances of approach and withdrawal",
  },
  {
    head: "Beziehungslehre",
    pos: "noun",
    gloss: "theory of relations: Leopold von Wiese’s Allgemeine Soziologie / Beziehungslehre",
  },
  {
    head: "Beziehungsform",
    pos: "noun",
    gloss: "form of social relation (in Simmel and von Wiese)",
  },
  {
    head: "Mischbeziehung",
    pos: "noun",
    gloss: "mixed relation combining tendencies of binding and loosening (von Wiese)",
  },
  {
    head: "Gezweiung",
    pos: "noun",
    gloss: "dyadic union / spiritual pairing: Othmar Spann’s coinage for the primordial reciprocal relation in which human spirit exists",
  },
  {
    head: "Gliedhaftigkeit",
    pos: "noun",
    gloss: "memberhood, being-a-member: Spann’s category for the individual’s embeddedness inside a spiritual totality",
  },
  {
    head: "Universalismus",
    pos: "noun",
    gloss: "universalism: Othmar Spann’s holistic anti-individualist social philosophy grounding society in metaphysical totality",
  },
  {
    head: "universalistisch",
    pos: "adjective",
    gloss: "universalist, pertaining to Othmar Spann’s holistic social philosophy",
  },
  {
    head: "spannsch",
    pos: "adjective",
    gloss: "Spannian, pertaining to the sociologist and philosopher Othmar Spann (1878–1950)",
  },
  {
    head: "Teilgruppe",
    pos: "noun",
    gloss: "subgroup, partial social group within a larger society",
  },
  {
    head: "Sozialform",
    pos: "noun",
    gloss: "social form, structural type of human association",
  },
  {
    head: "Sozialgebilde",
    pos: "noun",
    gloss: "social formation, enduring structured social entity",
  },
  {
    head: "wirklichkeitswissenschaftlich",
    pos: "adjective",
    gloss: "pertaining to a science of reality (Wirklichkeitswissenschaft)",
  },
  {
    head: "verstehbar",
    pos: "adjective",
    gloss: "understandable, intelligible through hermeneutic Verstehen",
  },
  {
    head: "Aufeinanderfolge",
    pos: "noun",
    gloss: "temporal succession, historical sequence",
  },
  {
    head: "Existenzbedingung",
    pos: "noun",
    gloss: "condition of existence",
  },
  {
    head: "Realbedingung",
    pos: "noun",
    gloss: "real/material condition (contrasted with purely ideal logical derivation)",
  },
  {
    head: "Vorrangverhältnis",
    pos: "noun",
    gloss: "relation of logical or metaphysical priority (Vorrang in Spann)",
  },
  {
    head: "Elementarkonstruktion",
    pos: "noun",
    gloss: "construction from elementary units",
  },
  {
    head: "Begriffssystem",
    pos: "noun",
    gloss: "conceptual system",
  },
  {
    head: "Begriffsnetz",
    pos: "noun",
    gloss: "conceptual grid or network",
  },
  {
    head: "Gestaltbegriff",
    pos: "noun",
    gloss: "concept of form/Gestalt",
  },
  {
    head: "Gestaltwandel",
    pos: "noun",
    gloss: "transformation of form, metamorphosis",
  },
  {
    head: "Ineinssetzung",
    pos: "noun",
    gloss: "identification, equating into one (e.g., Spann’s equating of Logos and social reality)",
  },
  {
    head: "Geistursprüngliche",
    pos: "noun",
    gloss: "that which is primordial in spirit (Spann’s absolute spiritual center)",
  },
  {
    head: "behaviouristisch",
    pos: "adjective",
    gloss: "behaviorist (1930 British-influenced German spelling)",
  },
  {
    head: "systematisierbar",
    pos: "adjective",
    gloss: "systematizable, amenable to systematic classification",
  },
  {
    head: "präformieren",
    pos: "verb",
    gloss: "to preform, to predetermine in advance within an ideal blueprint",
  },
  {
    head: "rubrizieren",
    pos: "verb",
    gloss: "to pigeonhole, to classify under fixed rubrics",
  },
  {
    head: "Wirklichkeitsteil",
    pos: "noun",
    gloss: "part of historical reality (contrasted by Freyer with a timeless Sinngebilde)",
  },
  {
    head: "Zeitgebundenheit",
    pos: "noun",
    gloss: "time-boundedness, historical situatedness",
  },
  {
    head: "überindividuell",
    pos: "adjective",
    gloss: "supraindividual, transcending the isolated individual",
  },
  {
    head: "überzeitlich",
    pos: "adjective",
    gloss: "supratemporal, timeless",
  },
  {
    head: "ungeschichtlich",
    pos: "adjective",
    gloss: "ahistorical, devoid of genuine historical temporality",
  },
  {
    head: "gebildehaft",
    pos: "adjective",
    gloss: "formation-like, possessing the character of a structured social Gebilde",
  },
  {
    head: "Stammestum",
    pos: "noun",
    gloss: "tribal heritage / regional ethnic stock (Stamm, between Heimatkreis and Volkstum)",
  },
  {
    head: "Lebenskreis",
    pos: "noun",
    gloss: "circle of life, concentric social sphere (from individual and homeland up to culture-circle)",
  },
  {
    head: "Organon",
    pos: "noun",
    gloss: "organon: foundational logical instrument of a science (after Aristotle)",
  },
  {
    head: "Linnésche",
    pos: "adjective",
    gloss: "Linnaean: taxonomic classification on the model of Carl Linnaeus (Freyer’s characterization of von Wiese’s table of relations)",
  },
  {
    head: "Allgemeingültigkeit",
    pos: "noun",
    gloss: "universal validity",
  },
  {
    head: "Vorbildhaftigkeit",
    pos: "noun",
    gloss: "exemplariness, character of serving as a normative model",
  },
  {
    head: "psychologistisch",
    pos: "adjective",
    gloss: "psychologistic",
  },
  {
    head: "isolierbar",
    pos: "adjective",
    gloss: "isolable, separable by analytical abstraction",
  },
  {
    head: "nachverstehen",
    pos: "verb",
    gloss: "to re-understand, to grasp hermeneutically after the fact",
  },
  {
    head: "Aufweis",
    pos: "noun",
    gloss: "exhibition, phenomenological demonstration",
  },
  {
    head: "ausfalten",
    pos: "verb",
    gloss: "to unfold, to explicate out of a central principle",
  },
  {
    head: "Anknüpfung",
    pos: "noun",
    gloss: "linking up, historical or doctrinal connection",
  },
  {
    head: "Stufung",
    pos: "noun",
    gloss: "gradation, hierarchical layering",
  },
  // Wave 4 — Oswald Spengler (Urfragen III: Wissen und Glauben / Sprechen und Denken)
  {
    head: "Urfrage",
    pos: "noun",
    gloss: "primordial question: an ultimate, unanswerable question of destiny, life, and soul that reveals the character of the questioner (title concept of Spengler’s Urfragen)",
  },
  {
    head: "Erkennende",
    pos: "noun",
    gloss: "the knower, the cognizing subject",
  },
  {
    head: "Erkennenwollen",
    pos: "noun",
    gloss: "will to know / urge to cognize (contrasted by Spengler with living Erleben and Schauen)",
  },
  {
    head: "Verstehenwollen",
    pos: "noun",
    gloss: "will to understand, restless analytical curiosity",
  },
  {
    head: "Tunwollen",
    pos: "noun",
    gloss: "will to act / practical drive to do",
  },
  {
    head: "raumhaft",
    pos: "adjective",
    gloss: "spatial, space-bound (in Spengler, belonging to causal systematics and finished things, opposite of zeithaft)",
  },
  {
    head: "Besitzergreifen",
    pos: "noun",
    gloss: "taking possession, spiritual appropriation of the world through cognition and form",
  },
  {
    head: "Denkzwang",
    pos: "noun",
    gloss: "compulsion of thought: the inescapable morphological mold imposed by a culture on its thinkers",
  },
  {
    head: "Aussagesatz",
    pos: "noun",
    gloss: "declarative sentence / proposition (critiqued by Spengler as derivative from practical command, question, and answer)",
  },
  {
    head: "Atomistik",
    pos: "noun",
    gloss: "atomism (ancient Democritean or modern mechanistic-individualist reduction of wholes to atoms)",
  },
  {
    head: "Gesetzeswissenschaft",
    pos: "noun",
    gloss: "nomothetic science of universal laws (contrasted by Spengler with history and physiognomics)",
  },
  {
    head: "Kinderfrage",
    pos: "noun",
    gloss: "child’s “why?” question: earliest awakening of causal intellect",
  },
  {
    head: "Einzelseele",
    pos: "noun",
    gloss: "individual soul",
  },
  {
    head: "Lebensstrom",
    pos: "noun",
    gloss: "stream of life, unbroken generational vitality",
  },
  {
    head: "Lebensflamme",
    pos: "noun",
    gloss: "flame of life",
  },
  {
    head: "Lebensbewegung",
    pos: "noun",
    gloss: "movement of life, vital motion",
  },
  {
    head: "Lebensgesetz",
    pos: "noun",
    gloss: "law of life",
  },
  {
    head: "Lebensauffassung",
    pos: "noun",
    gloss: "conception of life",
  },
  {
    head: "Lebensgeschichte",
    pos: "noun",
    gloss: "life history, biography",
  },
  {
    head: "Lebensmöglichkeit",
    pos: "noun",
    gloss: "possibility of life, existential viability",
  },
  {
    head: "Lebensnotwendigkeit",
    pos: "noun",
    gloss: "vital necessity",
  },
  {
    head: "Lebendigsein",
    pos: "noun",
    gloss: "being alive, livingness",
  },
  {
    head: "Überzeugtsein",
    pos: "noun",
    gloss: "being convinced, inner certainty of conviction",
  },
  {
    head: "Fürsichsein",
    pos: "noun",
    gloss: "being-for-itself (Hegelian/Spenglerian self-contained existence)",
  },
  {
    head: "Menschenverachtung",
    pos: "noun",
    gloss: "contempt for humanity (distinguished by Spengler from ideological Menschenhaß, misanthropy)",
  },
  {
    head: "Menschengeschichte",
    pos: "noun",
    gloss: "human history",
  },
  {
    head: "Tatmensch",
    pos: "noun",
    gloss: "person of action / doer (contrasted with the ideologue and closet scholar)",
  },
  {
    head: "Stubengelehrter",
    pos: "noun",
    gloss: "closet scholar, desk-bound academic (Spengler’s recurring foil to practical men of action)",
  },
  {
    head: "dialogisch",
    pos: "adjective",
    gloss: "dialogic, arising from reciprocal speech between speaker and respondent",
  },
  {
    head: "monologisch",
    pos: "adjective",
    gloss: "monologic, solitary self-address",
  },
  {
    head: "wortgebunden",
    pos: "adjective",
    gloss: "word-bound, tethered to verbal concepts",
  },
  {
    head: "verstandesmäßig",
    pos: "adjective",
    gloss: "intellectual, governed by analytical understanding (Verstand)",
  },
  {
    head: "Anamnesis",
    pos: "noun",
    gloss: "anamnesis (Greek ἀνάμνησις): Platonic recollection, reinterpreted by Spengler as breaking through to innate truths of one’s own essence",
  },
  {
    head: "krinein",
    pos: "verb",
    gloss: "krinein (Greek κρίνειν, “to separate, cut, divide”): cited by Spengler as the root of critical, dissecting thought",
  },
  {
    head: "Lichttheorie",
    pos: "noun",
    gloss: "theory of light (in physics)",
  },
  {
    head: "Denkfolge",
    pos: "noun",
    gloss: "train or sequence of thought",
  },
  {
    head: "Denkschritt",
    pos: "noun",
    gloss: "step of thought, conceptual transition",
  },
  {
    head: "Welttendenz",
    pos: "noun",
    gloss: "world-tendency, global historical drift",
  },
  {
    head: "Weltvorgang",
    pos: "noun",
    gloss: "cosmic or world-historical process",
  },
  {
    head: "Räumlichkeit",
    pos: "noun",
    gloss: "spatiality",
  },
  {
    head: "Sinneneindruck",
    pos: "noun",
    gloss: "sense impression",
  },
  {
    head: "erlebnishaft",
    pos: "adjective",
    gloss: "experiential, rooted in lived experience (Erlebnis)",
  },
  {
    head: "Wandelbarkeit",
    pos: "noun",
    gloss: "mutability, capacity for transformation",
  },
  {
    head: "Empfundene",
    pos: "noun",
    gloss: "what is sensed or felt",
  },
  {
    head: "Verstandene",
    pos: "noun",
    gloss: "the understood (object or person grasped by understanding)",
  },
  {
    head: "Sichbewegen",
    pos: "noun",
    gloss: "self-motion, moving oneself",
  },
  // Additional high-frequency cross-corpus common terms (Wave 4)
  {
    head: "Lebendigkeit",
    pos: "noun",
    gloss: "vitality, aliveness, living immediacy",
  },
  {
    head: "obenan",
    pos: "adverb",
    gloss: "at the very top, foremost",
  },
  {
    head: "unfertig",
    pos: "adjective",
    gloss: "unfinished, incomplete, still in the making",
  },
  {
    head: "unterbauen",
    pos: "verb",
    gloss: "to underpin, to provide a foundation beneath",
  },
  {
    head: "unverlierbar",
    pos: "adjective",
    gloss: "inalienable, impossible to lose",
  },
  {
    head: "vorzeichnen",
    pos: "verb",
    gloss: "to trace out in advance, to prefigure or chart",
  },
  {
    head: "weitertreiben",
    pos: "verb",
    gloss: "to drive further, to push onward",
  },
  {
    head: "widerspruchsvoll",
    pos: "adjective",
    gloss: "full of contradictions, self-contradictory",
  },
  {
    head: "irgendwelch",
    pos: "determiner",
    gloss: "some kind of, any sort of (inflected: irgendwelche, irgendwelchen)",
  },
  {
    head: "de",
    pos: "preposition",
    gloss: "of, from, about (French/Latin preposition in phrases such as faute de mieux, Paul de Lagarde, Rio de Janeiro, De omnibus dubitandum)",
  },
  {
    head: "III",
    pos: "numeral",
    gloss: "Roman numeral three (3)",
  },
  {
    head: "VII",
    pos: "numeral",
    gloss: "Roman numeral seven (7)",
  },
  {
    head: "VIII",
    pos: "numeral",
    gloss: "Roman numeral eight (8)",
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
