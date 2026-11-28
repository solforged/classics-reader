// Where First1KGreek's text of the Alexiad, Dawes's English on Wikisource or the tagger's annotation of the Greek need
// repair (build.ts). Entries are keyed by chapter ("Alex. 1.3") or by lemma, and the build throws on one it does not use.
import type { Patch } from "../prose";

export interface AnnaAnnotation {
  /** Slips of the OCR, by chapter: [as First1K has it, as Reifferscheid prints it]. Each must occur once. */
  TEXT_FIXES: Readonly<Record<string, readonly (readonly [string, string])[]>>;
  /** Words the tagger analysed wrongly, by "chapter word": what replaces its analysis, at every place in the chapter. */
  TAG_PATCHES: Readonly<Record<string, Patch>>;
  /** Lemmas no dictionary knows, by the annotation's lemma: the lemma the dictionaries know. Applied to every token. */
  LEMMA_FIXES: Readonly<Record<string, string>>;
  /** Lemmas that no dictionary lists, with the reason. */
  NO_ENTRY: Readonly<Record<string, string>>;
  /** Slips in the Wikisource English, by chapter: [as Wikisource has it, as Dawes prints it]. Each must occur once. */
  ENGLISH_FIXES: Readonly<Record<string, readonly (readonly [string, string])[]>>;
}

export const ANNOTATION: AnnaAnnotation = {
  TEXT_FIXES: {
    "Alex. Prol. 1": [
      ["λήθης βυθοὺς.", "λήθης βυθούς."],
      ["ἐγὼ Ἅννα,", "ἐγὼ Ἄννα,"],
      ["πυκάσασα δεῖ γὰρ", "πυκάσασα (δεῖ γὰρ"],
    ],
    "Alex. Prol. 2": [
      ["βιάξοιτο", "βιάζοιτο"],
      ["ἀναγλέξουσα καιοτάτους", "ἀναγκαιοτάτους"], // a word of the apparatus set inside a word broken at the page's end
    ],
    "Alex. Prol. 3": [
      ["λογικοὺς τινας", "λογικούς τινας"],
      ["τότε γὰρ καἰ", "τότε γὰρ καὶ"],
      ["προειλόμην, ἕνα μὴ", "προειλόμην, ἵνα μὴ"],
    ],
    "Alex. Prol. 4": [
      ["οὐκ] ἀγαθὴν", "[οὐκ] ἀγαθὴν"], // the editor's deletion
      ["τὰ γάρ ἄλλα", "τὰ γὰρ ἄλλα"],
      ["τοῦ πίθους τῶν", "τοῦ πάθους τῶν"],
    ],
    "Alex. 1.1": [
      ["ανδραγαθημάτων", "ἀνδραγαθημάτων"],
      ["φιλόαὑτὸν πόνον", "φιλόπονον"],
      ["πολυπειρίαν πη μὲν", "πολυπειρίαν πὴ μὲν"],
      ["αὐτῷ, πη δὲ", "αὐτῷ, πὴ δὲ"],
      ["Ῥωμαίοις, τοῦ βαρβάρου δίκην", "Ῥωμαίοις, τοῦ βαρβάρου τούτου δίκην"],
      ["φρόνησιν τε", "φρόνησίν τε"],
      ["συλλεξάμενος ἀλλὰ γὰρ", "συλλεξάμενος (ἀλλὰ γὰρ"],
    ],
    "Alex. 1.2": [
      ["συολτάνος", "σουλτάνος"],
      ["ὑποβπώμενος", "ὑποσπώμενος"],
      ["τὸ ἄπαν", "τὸ ἅπαν"],
      ["ἐv", "ἐν"],
      ["ὑποβτροφῆς", "ὑποστροφῆς"],
      ["χεὶρας", "χεῖρας"],
      ["ἵτι", "ὅτι"],
      ["ἀρχηγὰς", "ἀρχηγὸς"],
      ["συγκειμένω", "συγκειμένῳ"],
      ["άποστέλλεται", "ἀποστέλλεται"],
      ["τραγῴδίαν", "τραγῳδίαν"],
      ["ἐποδοίη", "ἀποδοίη"],
      ["τοις ὅλοις", "τοῖς ὅλοις"],
      ["νυκτός ἐξαπορούμενος", "νυκτὸς ἐξαπορούμενος"],
      ["ερανίσασθαι", "ἐρανίσασθαι"],
      ["ελογίσατο", "ἐλογίσατο"],
      ["βάρβαβος", "βάρβαρος"],
      ["σνμφοραῖς", "συμφοραῖς"],
      ["ἐξωνονμένων", "ἐξωνουμένων"],
      ["πη ῥωοεις", "πηρώσεις"],
      ["ακρωτηριασμοὶ", "ἀκρωτηριασμοὶ"],
      ["τνράννῳ", "τυράννῳ"],
      ["ἀπαιτὼσι", "ἀπαιτῶσι"],
      ["βαοιλέως θνμὸν", "βασιλέως θυμὸν"],
      ["ξνμφέρον", "ξυμφέρον"],
      ["Οὐρσελίον", "Οὐρσελίου"],
      ["δυνατώτατος αὐτῶ τῶν", "δυνατώτατος αὐτῷ τῶν"],
      ["καί φησι φίλοι μὲν", "καί φησι “φίλοι μὲν"],
      ["δυνάμεως, αὖθις τοῦ", "δυνάμεως, αὖθις δὲ τοῦ"],
      ["κατὰ σοὺ ἀρεῖται", "κατὰ σοῦ ἀρεῖται"],
      ["ἐντεῦθέν” φησι,,κερδανεῖς", "ἐντεῦθέν” φησι “κερδανεῖς"],
      ["εἰρημένον Τουτὰχ ἁ ἐμὸς", "εἰρημένον Τουτὰχ ὁ ἐμὸς"],
      ["ἐωνημένου τιμήν, τοῖς", "ἐωνημένου τιμήν. τοῖς"],
      ["εἶπε ταῦτα καἰ ἐξεκρούσθη", "εἶπε ταῦτα καὶ ἐξεκρούσθη"],
      ["τὸ συρφετῶδες καὶ τὸν", "τὸ συρφετῶδες πλῆθος) καὶ τὸν"],
      ["ἐν στενῷ κομιδῆ", "ἐν στενῷ κομιδῇ"],
      ["προξενούντων ἀεί, ποία", "προξενούντων ἀεί. ποία"],
      ["μελῶν; Οὗτοι δὲ", "μελῶν; οὗτοι δὲ"],
      ["πώποτε. Διὰ τοῦτο", "πώποτε. διὰ τοῦτο"],
      ["ἐξάψωσιν. Εἴ τι", "ἐξάψωσιν. εἴ τι"],
    ],
    "Alex. 1.3": [
      ["ὀβτράκου Μεταπεςόντος", "ὀστράκου μεταπεσόντος"],
      ["ννκτὸς", "νυκτὸς"],
      ["μελετή σαντες", "μελετήσαντες"],
      ["Οὐρςέλιον", "Οὐρσέλιον"],
      ["Οὐρσέλιον•", "Οὐρσέλιον·"],
      ["ἐv", "ἐν"],
      ["ἐπωρνετό", "ἐπωρύετό"],
      ["ὄχλον ὄλον", "ὄχλον ὅλον"],
      ["παππώᾳ", "παππῴᾳ"],
      ["ἀφελέσθαι τόν", "ἀφελέσθαι τὸν"],
      ["πατρός ἀποκαραδοκήσωσί", "πατρὸς ἀποκαραδοκήσωσί"],
      ["ἠρκεῖτο οἶς εἴργασται", "ἠρκεῖτο οἷς εἴργασται"],
      ["Οὐρσελίου πονηρῶς", "Οὐρσελίου καιρῶν πονηρῶς"],
      ["τούτου ἐξάδελφος ἀνὴρ", "τούτου ἐξάδελφος (ἀνὴρ"],
      ["τῶν ἐπιδόξων", "τῶν ἐπιδόξων καὶ"],
      ["αὐτόν τε καἰ τὸν", "αὐτόν τε καὶ τὸν"],
    ],
    "Alex. 1.4": [
      ["δουκιἐπήγαγε κὴν", "δουκικὴν"],
      ["ξνγγραφὴ", "ξυγγραφὴ"],
      ["ἐπάξιον ἠν", "ἐπάξιον ἦν"],
      ["καὶ 30 Αἰγαίου", "καὶ Αἰγαίου"], // a line number
      ["τῆς ἀποστάσιας ἐξιστορῆσαι", "τῆς ἀποστασίας ἐξιστορῆσαι"],
      ["Τούρκων ὑφαπλωθέντων ὑφαπλωθέντων καὶ", "Τούρκων ὑφαπλωθέντων καὶ"],
      ["στενὸν κομιδῆ καὶ", "στενὸν κομιδῇ καὶ"],
      ["μᾶλλον τὴν ἐφεπομένην", "μᾶλλον εἰς τὴν ἐφεπομένην"],
      ["φρόνημα ἀνδρὸς καὶ", "φρόνημα τοῦ ἀνδρὸς καὶ"],
      ["ἀπειροπολέμων ἐμπειροπολέμους", "ἀπειροπολέμων πρὸς ἐμπειροπολέμους"],
    ],
    "Alex. 1.5": [
      ["εἷχεν", "εἶχεν"],
      ["6 μὲν γὰρ", "ὁ μὲν γὰρ"],
      ["τοξευμασι", "τοξεύμασι"],
      ["παρακατέβχε", "παρακατέσχε"],
      ["ξίφη 5 ἐπειδὰν", "ξίφη, ἐπειδὰν"],
      ["ἐλέυομεν", "ἐλέγομεν"],
      ["γεγονόἐνεποίησεν τες", "γεγονότες"],
      ["καὶ φυγὴν]", "[καὶ φυγὴν]"], // the editor's deletion
      ["(ἕξ οἱ", "(ἓξ δὲ ἦσαν οἱ"],
      ["ἕτερος τοῦ ἀνδρείαν", "ἕτερος τοῦ ἑτέρου πρὸς ἀνδρείαν"],
      ["ἐπιόντα ἀθάνατον", "ἐπιόντα στρατιώτην ἀθάνατον"],
      ["καταβαλὼν ἔστησε τε", "καταβαλὼν ἔστησέ τε"],
      ["φάλαγγα ἤδη πολλαχοῦ", "φάλαγγα καὶ ἤδη πολλαχοῦ"],
      ["Θεόδοτος τις στρατιώτης", "Θεόδοτός τις στρατιώτης"],
      ["τὸν κατακαλῶν Χωματηνοὺς", "τὸν Κατακαλὼν Χωματηνοὺς"],
      ["καθαρῶς τὸν ἀντίπαλον", "καθαρῶς τρεψάμενοι τὸν ἀντίπαλον"],
      ["τοῦ μή παθεῖν", "τοῦ μή τι παθεῖν"],
      ["λάθρᾳ λάθρᾳ τοῦ στρατεύματος", "λάθρᾳ ὑπέξεισι τοῦ στρατεύματος"],
      ["τοὺς δὲ καὶ ἐγκαρτερεῖν", "τοὺς δὲ καὶ ἔπειθεν ἐγκαρτερεῖν"],
      ["ἐφʼ οἷς ἐλπίδα", "ἐφʼ οἷς παρʼ ἐλπίδα"],
      ["ἐλπίδα ἑώρων. ἑώρων.", "ἐλπίδα ἑώρων."],
    ],
    "Alex. 1.6": [
      ["ἀλλήλων κατά ὁμίλους", "ἀλλήλων κατά τινας ὁμίλους"],
      ["Βρυἐννιος", "Βρυέννιος"],
      ["επανακαλέσασθαι", "ἐπανακαλέσασθαι"],
      ["ἀπόμοιρα τις ἐκ", "ἀπόμοιρά τις ἐκ"],
      ["ἑκάστην ἕλην τοὺς", "ἑκάστην ἴλην τοὺς"],
      ["ἵππον καὶ ἄλλων", "ἵππον καὶ τῶν ἄλλων"],
      ["φθάσαντος τοῦ κραταιότερον", "φθάσαντος τοῦ δόρατος κραταιότερον"],
      ["διεκπιπτόντων. πιπτόντων.", "διεκπιπτόντων."],
      ["κατετέτρωτο καὶ καἰ ἄνθρωπος", "κατετέτρωτο καὶ ἵππος καὶ ἄνθρωπος"],
      ["ἐδείχθησαν ἡρωϊκῶς ἤδη", "ἐδείχθησαν ἡρωϊκῶς ἀνταγωνισάμενοι. ἤδη"],
      ["γὰρ ἦν τοὺς ἐπαλλήλους", "γὰρ ἦν τοῦ ἀποπεπνευκέναι διὰ τοὺς ἐπαλλήλους"],
      ["τούτου ἀπρὶξ ἐπιβαίνειν", "τούτου ἀπρὶξ καὶ ἐπιβαίνειν"],
      ["ὁ δὲ καθόπερ θηρίον", "ὁ δὲ καθάπερ θηρίον"],
      ["τὴν τοῦ πολέμιον ἅλωσιν", "τὴν τοῦ πολεμίου ἅλωσιν"],
      ["ἔφη ἀποβάντες τῶν", "ἔφη “ἀποβάντες τῶν"],
      ["ἑαυτοὺς διαναπαύσοντες”", "ἑαυτοὺς διαναπαύσοντες”."],
      ["τῷ στρατηγοῦ εὐθὺς", "τῷ τοῦ στρατηγοῦ εὐθὺς"],
      ["κρείττονος λογισμοῦ καὶ", "κρείττονος γίνεται λογισμοῦ καὶ"],
    ],
    "Alex. 1.7": [
      ["'Aλέξιος", "Ἀλέξιος"],
      ["θάλσσαν", "θάλασσαν"],
      ["οὐκ ἀτρεμήσειν", "οὐκ ἔμελλεν ἀτρεμήσειν"],
      ["κυμαίνοντα. ὁ τοι", "κυμαίνοντα. ὁ γάρ τοι"],
      ["ἀρξάμενος μητρόπολις", "ἀρξάμενος (μητρόπολις"],
      ["αὕτη προκαθημένῃ τοῦ", "αὕτη προκαθημένη τοῦ"],
      ["μεταφέρων. φέρων.", "μεταφέρων."],
      ["ὁ ἀνὴρ τε μεγέθει", "ὁ ἀνὴρ ἐπί τε μεγέθει"],
      ["μέγαν ἢ Γίγαντα", "μέγαν ἢ ἑκατοντάχειρα Γίγαντα"],
      ["προσχώσεως ἀνάστημα τι", "προσχώσεως ἀνάστημά τι"],
      ["τὸ μεταξὺ θεασάμενος", "τὸ μεταξὺ θεασάμενος ὁ"],
      ["τῆς τοὺ ἐπιρροίας", "τῆς τοῦ ῥεύματος ἐπιρροίας"],
      ["καταλαβούσης ἀγρυπνῆσαι τε", "καταλαβούσης ἀγρυπνῆσαί τε"],
    ],
    "Alex. 1.8": [
      ["ἐπεποίητο ποίητο", "ἐπεποίητο"],
      ["ἅπαντα ἱ Βασιλάκιος", "ἅπαντα ὁ Βασιλάκιος"],
      ["ἐξωθεν", "ἔξωθεν"],
      ["νομίσας εἵτε ἀπὸ", "νομίσας εἴτε ἀπὸ"],
      ["εἵτε", "εἴτε"],
      ["δοτὠμῷ μέστικον", "δομέστικον"],
      ["ἕξεδρον", "ἔξεδρον"],
      ["στρατηγός, εἰ τινες", "στρατηγός, εἰ μή πού τινες"],
      ["ἐκεκράγει ποῦ", "ἐκεκράγει “ποῦ"],
      ["ἐβόα ἄνδρες συστρατιῶται", "ἐβόα “ἄνδρες συστρατιῶται"],
      ["καί τινα εἰς συνιστῶντα συνιστῶντα τὰς", "καί τινα εἰς τάξιν συνιστῶντα τὰς"],
    ],
    "Alex. 1.9": [
      ["ἕργα", "ἔργα"],
      ["ἴετο", "ἵετο"],
      ["σεβαστός ἀναρρηθεὶς", "σεβαστὸς ἀναρρηθεὶς"],
      ["Βασιλακίον", "Βασιλακίου"],
      ["ἔσπευδον ὅλη γνώμῃ", "ἔσπευδον ὅλῃ γνώμῃ"],
      ["σήμερον ἐστιν", "σήμερόν ἐστιν"],
      ["εἷς τις Βασίλειος", "εἷς δέ τις Βασίλειος"],
      ["Βρυεννίου ἐκεῖνον Νικηφόρου", "Βρυεννίου ἐκείνου Νικηφόρου"],
      ["ἀκάθεκτος, τῆς", "ἀκάθεκτος, προθέων τῆς"],
      ["σπασάμενος ἡνίας", "σπασάμενος ὅλας ἡνίας"],
      ["πατὴρ οὐδʼ τὸν θώρακα", "πατὴρ οὐδʼ ἀπεδύσατο τὸν θώρακα"],
      ["διαβόητος) περὶ εἰρήνης", "διαβόητος) τὰ περὶ εἰρήνης"],
      ["οὐδʼ ὡς ἐπιλανθάνεται", "οὐδʼ ὣς ἐπιλανθάνεται"],
      ["τοῦ γενναῖον ἠβούλετο", "τοῦ γενναίου ἠβούλετο"],
      ["ἐξ οὑ καὶ μέχρι", "ἐξ οὗ καὶ μέχρι"],
      ["ἀπέλαβε τοῦ αὐτοκράτορος", "ἀπέλαβε παρὰ τοῦ αὐτοκράτορος"],
    ],
    "Alex. 1.10": [
      ["μητοῖς] χᾶνας", "μηχανάς"],
      ["οὕς ἐξ", "οὓς ἐξ"],
      ["ἴνʼ", "ἵνʼ"],
      ["ἔστι δʼ ὀπὸν καὶ", "ἔστι δʼ ὅπου καὶ"],
      ["ἀναβλύζουσι, πολλάκις", "ἀναβλύζουσι, καὶ αἰτιώμεθα πολλάκις"],
      ["ἀνωμαλίας καἰ τινας", "ἀνωμαλίας καί τινας"],
      ["ἀπρόσμαχον τι κακὸν", "ἀπρόσμαχόν τι κακὸν"],
      ["[τοῖς πρὸς ἡμᾶς] ἑτερόφυλόν", "[τοῖς πρὸς ἡμᾶς] κῆδος ἑτερόφυλόν"],
      ["μητρὸς ἐκεῖθεν μηδείς", "μητρὸς ἐκεῖθεν καταρρεῖ), νεμεσάτω μηδείς"],
      ["κόμην ξανθὸς, τοὺς", "κόμην ξανθός, τοὺς"],
      ["διοργανῶσαι φύσιν", "διοργανῶσαι τὴν φύσιν"],
    ],
    "Alex. 1.11": [
      ["ἔδνον", "ἕδνον"],
      ["ποιησάμενοσ", "ποιησάμενος"],
      ["μεταξύ τούτων έλώδες ην και κατάΰκιον", "μεταξὺ τούτων ἑλῶδες ἦν καὶ κατάσκιον"],
      ["παντοδαποις και φυτοις", "παντοδαποῖς καὶ φυτοῖς"],
      ["ἔνθα καἰ λόχον ἐστήβατο ὁ δεινός", "ἔνθα καὶ λόχον ἐστήσατο ὁ δεινὸς"],
      ["γενναιότατους παρεγγυηοάμενος", "γενναιοτάτους παρεγγυησάμενος"],
      ["παπταίνειν τα ὄμματα· ἐπειδάν", "παπταίνειν τὰ ὄμματα· ἐπειδὰν"],
      ["ἴδοιεν αυτόν μετά", "ἴδοιεν αὐτὸν μετὰ"],
      ["ουμπλεκόμενον, εύθὺς", "συμπλεκόμενον, εὐθὺς"],
      ["ἀναδραμεῖν μηδέν", "ἀναδραμεῖν μηδὲν"],
      ["εἰς την μετά τοῦ Μαβκαβέλη", "εἰς τὴν μετὰ τοῦ Μασκαβέλη"],
      ["ύποδεῖξαι", "ὑποδεῖξαι"],
      ["ίδιοποιησάμενος", "ἰδιοποιησάμενος"],
      ["πεζούς ώσεί", "πεζοὺς ὡσεὶ"],
      ["ἑαντοῦ", "ἑαυτοῦ"],
      ["άνελθὼν", "ἀνελθὼν"],
      ["βουλή ν πᾶσαν τοῖς άξιολογωτέροις", "βουλὴν πᾶσαν τοῖς ἀξιολογωτέροις"],
      ["άσπίδα", "ἀσπίδα"],
      ["ώς ῥαδίως", "ὡς ῥαδίως"],
      ["ἐξοπλιθείη", "ἐξοπλισθείη"],
      ["τέσσαρσαιν", "τέσσαρσιν"],
      ["άναδράμωσι", "ἀναδράμωσι"],
      ["καἰ ὁ Γελίελμος κατά", "καὶ ὁ Γελίελμος κατὰ"],
      ["είς τὀν τόπον, ὃν φθάσας αύτῷ", "εἰς τὸν τόπον, ὃν φθάσας αὐτῷ"],
      ["ἰδών εκείνος ἐγγύθεν γενόμενον, αύτῷ", "ἰδὼν ἐκεῖνος ἐγγύθεν γενόμενον, αὐτῷ"],
      ["εύθύμως", "εὐθύμως"],
      ["είς τὀ πρανές μικρόν τῆς ἀκρολοφίας ύποκλίναντες", "εἰς τὸ πρανὲς μικρὸν τῆς ἀκρολοφίας ὑποκλίναντες"],
      ["ὁ δέ δεινός ἐκεἰνος", "ὁ δὲ δεινὸς ἐκεῖνος"],
      ["συνείρων P. ἔτριβε", "συνείρων ἔτριβε"], // the margin's page number
      ["Γελίελμον,,ἵνα", "Γελίελμον “ἵνα"],
      ["είς τοὔδαφος", "εἰς τοὔδαφος"],
      ["περί ὧv", "περὶ ὧν"],
      ["άγνοήσας", "ἀγνοήσας"],
      ["δόλον καἰ οὗ", "δόλον καὶ οὗ"],
      ["άποβαίνοντα", "ἀποβαίνοντα"],
      ["θασάμενος πεζός", "θεασάμενος πεζὸς"],
      ["δεασάμενοι", "θεασάμενοι"],
      ["ἐπιστραφείς", "ἐπιστραφεὶς"],
      ["κατάρχων καὶ καὶ τοῖς", "κατάρχων καὶ τοῖς"],
      ["δυνάμεις ἐπαγόμενος", "δυνάμεις ἱκανὰς ἐπαγόμενος"],
      ["σῶμά προσήκατο τε", "σῶμά φημι, προσήκατό τε"],
      ["ἐμπειρίας τὰ κατὰ γνώμην", "ἐμπειρίας οὐμενοῦν τὰ κατὰ γνώμην"],
      ["καὶ ἄλλα προσεπεφιλοτιμήσατο", "καὶ ἄλλα τινὰ προσεπεφιλοτιμήσατο"],
      ["δυνάμει πολὺ διέφερεν", "δυνάμει κατὰ πολὺ διέφερεν"],
      ["τὰ αὑτοῦ ὅπλα", "τὰ αὐτοῦ ὅπλα"],
      ["ποτοῦ ὥρα γὰρ", "ποτοῦ (ὥρα γὰρ"],
      ["ἀντισυνεπλέκετό τε εἷλκε", "ἀντισυνεπλέκετό τε καὶ εἷλκε"],
      ["ξυνδήσαντες ἀνέτρεχον", "ξυνδήσαντες ἁπανταχόθεν ἀνέτρεχον"],
      ["πλήττει ἴνα τῶν", "πλήττει ἕνα τῶν"],
      ["λοιποὶ τοὺς καταβαίνοντας", "λοιποὶ τοὺς ὑπὲρ κεφαλῆς αὐτῶν καταβαίνοντας"],
      ["οἵ τε ἐξέλιπον", "οἵ τε ὀδόντες ἐξέλιπον"],
    ],
    "Alex. 1.12": [
      ["περιωπήν ἀναβεβηκὼς", "περιωπὴν ἀναβεβηκὼς"],
      ["ηὐξάνετο τε", "ηὐξάνετό τε"],
      ["καὶ τὸν κταʼ φθόνον", "καὶ τὸν κατʼ αὐτοῦ φθόνον"],
      ["θυγατέρα (Ἑλένη δὲ", "θυγατέρα (Ἑλένη δὲ αὕτη προσηγορεύετο)"],
      ["τοῦτον φυλάττουσα", "τοῦτον διήγησιν φυλάττουσα"],
      ["κἀν ἔξω", "κἂν ἔξω"],
      ["ἐγεγράφεισαν κἀν ἀτέλεστα", "ἐγεγράφεισαν κἂν ἀτέλεστα"],
      ["φημίζεται τε", "φημίζεταί τε"],
      ["ἐπειλημμένος ἐπειλημμένος καὶ διαπρέψας", "ἐπειλημμένος καὶ βραχύν τινα χρόνον διαπρέψας"],
      ["ὁ Καῖσαρ Ἰωάννης", "ὁ καῖσαρ Ἰωάννης"],
      ["ῥέκτης ἴτων ἁπανταχοῦ", "ῥέκτης τῶν ἁπανταχοῦ"],
      ["ἐκτραγῳδεῖ, δεῖ, ὡς", "ἐκτραγῳδεῖ, ὡς"],
      ["καὶ ὅπερ σχῆμα", "καὶ εἰς ὅπερ σχῆμα"],
      ["Ῥομπέρτον πρὸς κατὰ", "Ῥομπέρτον πρὸς τὸν κατὰ"],
      ["ὅτιπερ ὁ σὸς", "ὅτιπερ “ὁ σὸς"],
      ["βασιλείας ἐξεώθεις κατέλαβε", "βασιλείας ἐξεωθεὶς κατέλαβε"],
      ["βοήθειαν”, οὕτω", "βοήθειαν”. οὕτω"],
      ["προσήκατο τε", "προσήκατό τε"],
      ["καὶ νῦν ἱκέτης", "καὶ “νῦν ἱκέτης"],
      ["διὰ τὸ ἐπανασωθῆναι", "διὰ τὸ κῆδος ἐπανασωθῆναι"],
    ],
    "Alex. 1.13": [
      ["ὁ μὲν οὐν", "ὁ μὲν οὖν"],
      ["ἀνθωρκίζετο κίζετο", "ἀνθωρκίζετο"],
      ["(πὐδὲ", "(οὐδὲ"],
      ["μάχη ἐζ", "μάχη ἐξ"],
      ["ἀρχειρεῖ", "ἀρχιερεῖ"],
      ["περιωπήν πρωτίστην", "περιωπὴν πρωτίστην"],
      ["ἴνʼ", "ἵνʼ"],
      ["Ῥομπλερτον", "Ῥομπέρτον"],
      ["Σάφονας", "Σάξονας"],
      ["συμμαχίαν ἑλκύσαι Ῥομπέρτον", "συμμαχίαν ἐλκύσαι Ῥομπέρτον"],
      ["καί που καἰ ἀπηναισχυντήκει", "καί που καὶ ἀπηναισχυντήκει"],
      ["ἀνηρέθισεν· ἴνα δὲ", "ἀνηρέθισεν· ἵνα δὲ"],
      ["γὰρ ποτʼ ἂν ἄλλο", "γὰρ ἔχω τί ποτʼ ἂν ἄλλο"],
      ["καὶ πολεμίας ἔργον γεγενημένον", "καὶ πολεμίας χειρὸς ἔργον γεγενημένον"],
      ["ἔδοξεν τότε τότε λῆρος", "ἔδοξεν ἑκάτερος τότε λῆρος"],
      ["ὧδέ πως τῷ μεγάλῳ", "ὧδέ πως “τῷ μεγάλῳ"],
    ],
    "Alex. 1.14": [
      ["ἐκεῖμος", "ἐκεῖνος"],
      ["Ἐνερί χοῦ", "Ἐνερίχου"],
      ["τὴν δν νατὴν", "τὴν δυνατὴν"],
      ["πεπραγμενα", "πεπραγμένα"],
      ["ταύταις τά τῆς", "ταύταις τὰ τῆς"],
      ["Ῥομπερτου", "Ῥομπέρτου"],
      ["παῖδας καἰ μειρακίσκους", "παῖδας καὶ μειρακίσκους"],
      ["ἦσαν Ἡρώδου ἡ καὶ πλέον", "ἦσαν Ἡρώδου ἢ καὶ πλέον"],
      ["ἐγύμναζε τε καθʼ", "ἐγύμναζέ τε καθʼ"],
      ["Βαϊμοῦντον, τὸ νεώτερον", "Βαϊμοῦντον, τὸν νεώτερον"],
      ["παρεμφερῆ τῳ πατρὶ", "παρεμφερῆ τῷ πατρὶ"],
      ["τοῦ πατρὸς καὶ τῆς", "τοῦ πατρὸς ἀποσφράγισμα ἦν καὶ τῆς"],
      ["Κανίνων καἰ Ἱεριχὼ", "Κανίνων καὶ Ἱεριχὼ"],
    ],
    "Alex. 1.15": [
      ["ψευδεπίλαστος", "ψευδεπίπλαστος"],
      ["ἐζωργισμένος", "ἐξωργισμένος"],
      ["ἀλλήων", "ἀλλήλων"],
      ["ὅς ὕστερον", "ὡς ὕστερον"],
      ["γυναῖκα Γαΐται ἀπεκδεχόμενος", "γυναῖκα Γαΐταν ἀπεκδεχόμενος"],
      ["καὶ αὐτὴ ἀνδρὶ καὶ χρῆμα", "καὶ αὐτὴ ξυνεστράτευε τῷ ἀνδρὶ καὶ χρῆμα"],
      ["καὶ ἐξάρχω τῶν", "καὶ ἐξάρχῳ τῶν"],
      ["στρατευμάτων οὗτος δʼ", "στρατευμάτων (οὗτος δʼ"],
      ["καὶ ἒμελλε τὼ", "καὶ ἔμελλε τὼ"],
      ["ἐσχετλίαζε τε", "ἐσχετλίαζέ τε"],
      ["τῆς βασιλείας καὶ ἀποκατασταίην", "τῆς βασιλείας ἐπιδραξαίμην καὶ ἀποκατασταίην"],
    ],
    "Alex. 1.16": [
      ["πεἐγὼ ῥαίωσιν", "περαίωσιν"],
      ["ἐν] ἀμφοτέροις", "[ἐν] ἀμφοτέροις"], // the editor's deletion
      ["ἠνέῳκτο τό ἐκεῖθεν", "ἠνέῳκτο τὸ ἐκεῖθεν"],
      ["ἴνʼ οὖν", "ἵνʼ οὖν"],
      ["Γεμανὸς", "Γερμανὸς"],
      ["εἰς ἑκατὸν καὶ οἱ δὲ στρατιῶται", "εἰς ἑκατὸν καὶ πεντήκοντα συνηρίθμηντο, οἱ δὲ στρατιῶται"],
      ["αὐτοκράτορος Σκύθαι γὰρ", "αὐτοκράτορος (Σκύθαι γὰρ"],
      ["ὁ δὲ νουνεχὴς γὰρ ἦν)", "ὁ δὲ (νουνεχὴς γὰρ ἦν)"],
      ["διὰ Ταύτην τὴν", "διὰ ταύτην τὴν"],
      ["ἐπιτεταγμένου Χρυσίου σφόδρα", "ἐπιτεταγμένου χρυσίου σφόδρα"],
      ["ἐξ οἵων ἀφορμῶν οἵων εἰς", "ἐξ οἵων ἀφορμῶν εἰς"],
    ],
  },
  TAG_PATCHES: {
    "Alex. Prol. 1 Ἄννα": { lemma: "Ἄννα", postag: "n-s---fn-" }, // Anna, nominative in apposition to ἐγώ
    "Alex. Prol. 1 Εἰρήνης": { lemma: "Εἰρήνη", postag: "n-s---fg-" }, // the empress Irene, not peace
    "Alex. Prol. 1 καταποντοῖ": { postag: "v3spia---" }, // present verb with time as its subject
    "Alex. Prol. 1 μαθημάτων": { lemma: "μάθημα" }, // the four branches of learning
    "Alex. Prol. 1 πορφύρας": { postag: "n-s---fg-" }, // genitive singular, offspring of the purple
    "Alex. Prol. 1 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. Prol. 1 ὑπερείληφε": { lemma: "ὑπερλαμβάνω", postag: "v3sria---" }, // perfect, “has overtaken”
    "Alex. Prol. 2 δόξῃ": { lemma: "δοκέω", postag: "v3sasa---" }, // aorist subjunctive, may seem
    "Alex. Prol. 2 ἐγκώμιον": { postag: "n-s---nn-" }, // predicate nominative with δόξῃ
    "Alex. Prol. 2 ἐνίων": { lemma: "ἔνιοι", postag: "a-p---mg-" }, // genitive plural, “some of those now alive”
    "Alex. Prol. 2 κἀκείνους": { postag: "p-p---ma-" }, // demonstrative in crasis, and those
    "Alex. Prol. 2 πληττομένους": { lemma: "πλήττω" }, // those struck by the author's criticism
    "Alex. Prol. 3 ἀνθοῦν": { lemma: "ἀνθέω", postag: "v-sppana-" }, // present participle agreeing with μειράκιον
    "Alex. Prol. 3 Καῖσαρ": { lemma: "Καῖσαρ" }, // the Caesar Nikephoros Bryennios, as elsewhere
    "Alex. Prol. 3 Κίλικας": { lemma: "Κίλιξ" }, // the Cilicians
    "Alex. Prol. 3 ἀπείρου": { lemma: "ἄπειρος" }, // boundless suffering
    "Alex. Prol. 3 λεωφόρου": { postag: "n-s---fg-" }, // lexical noun, the highway
    "Alex. Prol. 4 ἀρκτέον": { lemma: "ἀρκτέος", postag: "a-s---nn-" }, // impersonal verbal adjective, “one must begin”
    "Alex. Prol. 4 ἀρρήτου": { lemma: "ἄρρητος" }, // unspeakable, modifying φλογώσεως
    "Alex. Prol. 4 δᾳδουχουμένου": { lemma: "δᾳδουχέω", postag: "v-sppeng-" }, // present mediopassive participle agreeing with πυρός
    "Alex. Prol. 4 διηγήματα": { lemma: "διήγημα" }, // accounts, not diadems
    "Alex. Prol. 4 εἰδοὺς": { lemma: "εἶδος", postag: "n-s---ng-" }, // genitive singular of appearance, agreeing with οὐκ ἀξίου
    "Alex. Prol. 4 ἐπέσταξε": { lemma: "ἐπιστάζω" }, // aorist of ἐπιστάζω
    "Alex. Prol. 4 Καῖσάρ": { lemma: "Καῖσαρ" }, // Caesar; the second accent belongs to enclitic μοι
    "Alex. Prol. 4 πείρας": { lemma: "πεῖρα", postag: "n-s---fg-" }, // genitive singular of experience
    "Alex. Prol. 4 προειληφυίας": { lemma: "προλαμβάνω", postag: "v-prpafa-" }, // perfect participle agreeing with συμφοράς
    "Alex. Prol. 4 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. Prol. 4 φλογώσεως": { lemma: "φλόγωσις" }, // the blaze
    "Alex. Prol. 4 ψεκάδα": { postag: "n-s---fa-" }, // a drop, predicate accusative
    "Alex. 1.1 ἀπελείφθη": { lemma: "ἀπολείπω" }, // aorist passive of ἀπολείπω
    "Alex. 1.1 αὐτοῦ": { lemma: "αὐτός", postag: "p-s---mg-" }, // possessive genitive, his sword
    "Alex. 1.1 βαρυτάτην": { lemma: "βαρύς", postag: "a-s---fas" }, // superlative modifying στρατιάν
    "Alex. 1.1 ἐγρηγορὸς": { lemma: "ἐγείρω", postag: "v-srpana-" }, // substantival perfect participle, “alertness”
    "Alex. 1.1 ἐξεχώρησεν": { lemma: "ἐκχωρέω" }, // aorist of ἐκχωρέω, to allow
    "Alex. 1.1 μεγιστάνων": { lemma: "μεγιστάν", postag: "n-p---mg-" }, // genitive plural, “grandees”
    "Alex. 1.1 νεώτατος": { lemma: "νέος", postag: "a-s---mns" }, // superlative, very young
    "Alex. 1.1 Σκηπίων": { lemma: "Σκηπίων", postag: "n-s---mn-" }, // Scipio
    "Alex. 1.1 ὑπαχθέντων": { lemma: "ὑπάγω" }, // aorist passive participle of ὑπάγω
    "Alex. 1.2 Ἀμασείας": { lemma: "Ἀμάσεια", postag: "n-s---fg-" }, // Amaseia, genitive
    "Alex. 1.2 ἀνῆψε": { lemma: "ἀνάπτω" }, // kindled an uproar
    "Alex. 1.2 Ἀρμενιακοῦ": { postag: "n-s---ng-" }, // Armeniakon, the neuter name of the theme
    "Alex. 1.2 ἀφορήτοις": { lemma: "ἀφόρητος" }, // unbearable, modifying συμφοραῖς
    "Alex. 1.2 βαθυτέρων": { lemma: "βαθύς", postag: "a-p---ngc" }, // comparative, the farther parts of the East
    "Alex. 1.2 ἓν": { postag: "m-s---na-" }, // cardinal numeral, one
    "Alex. 1.2 ἐνέκειντο": { lemma: "ἔγκειμαι" }, // kept pressing for the money
    "Alex. 1.2 ἔστιχεν": { lemma: "στείχω" }, // went, as in the tragic quotation
    "Alex. 1.2 κἀκείνῃ": { postag: "p-s---fd-" }, // dative demonstrative in crasis, also to it
    "Alex. 1.2 κακώσεων": { lemma: "κάκωσις" }, // genitive plural of suffering
    "Alex. 1.2 κερδανεῖς": { lemma: "κερδαίνω", postag: "v2sfia---" }, // future, “you will gain”
    "Alex. 1.2 μελῶν": { lemma: "μέλος", postag: "n-p---ng-" }, // genitive plural, “limbs”
    "Alex. 1.2 οὗπερ": { postag: "p-s---ng-" }, // genitive after ἀπό, whereby
    "Alex. 1.2 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. 1.2 Τουτάχ": { lemma: "Τουτάχ", postag: "n-s---ma-" }, // Tutach, accusative after τόν
    "Alex. 1.2 Τουτὰχ": { lemma: "Τουτάχ", postag: "n-s---ma-" }, // CONFLICT: indeclinable name, mostly accusative but also genitive, dative and nominative
    "Alex. 1.3 Ἀλεξίου": { lemma: "Ἀλέξιος", postag: "n-s---mg-" }, // Alexios, genitive
    "Alex. 1.3 ἀράμενος": { lemma: "αἴρω" }, // aorist middle participle, having won glory
    "Alex. 1.3 διεβόμβει": { lemma: "διαβομβέω", postag: "v3siia---" }, // imperfect, “spread the news everywhere”
    "Alex. 1.3 ἐθεάσατο": { lemma: "θεάομαι" }, // aorist of θεάομαι
    "Alex. 1.3 εἰωθότα": { lemma: "ἔθω" }, // perfect participle, accustomed
    "Alex. 1.3 Μιχαὴλ": { postag: "n-s---ma-" }, // Michael, accusative after περὶ τὸν βασιλέα
    "Alex. 1.3 ὀστράκου": { lemma: "ὄστρακον", postag: "n-s---ng-" }, // genitive of the potsherd in the simile
    "Alex. 1.3 Παλαμήδειόν": { lemma: "Παλαμήδειος", postag: "a-s---na-" }, // adjective qualifying μηχάνημα
    "Alex. 1.3 προβεβασιλευκότος": { lemma: "προβασιλεύω", postag: "v-srpamg-" }, // perfect participle, “who previously reigned”
    "Alex. 1.3 χαιρεκάκων": { lemma: "χαιρέκακος", postag: "a-p---mg-" }, // those who rejoice in others' misfortunes
    "Alex. 1.4 Αἰγαίου": { postag: "a-s---ng-" }, // Aegean, agreeing with πελάγους
    "Alex. 1.4 Εὐξείνου": { lemma: "Εὔξεινος" }, // the Euxine sea
    "Alex. 1.4 Κίλικας": { lemma: "Κίλιξ" }, // the Cilicians
    "Alex. 1.4 Ἀλεξίῳ": { lemma: "Ἀλέξιος" }, // Alexios, not the article
    "Alex. 1.4 Αἰγύπτιον": { postag: "a-s---na-" }, // Egyptian, agreeing with πέλαγος
    "Alex. 1.4 αἴσθησιν": { postag: "n-s---fa-" }, // accusative singular object of δοίη
    "Alex. 1.4 βασιλειᾶν": { lemma: "βασιλειάω", postag: "v--pna---" }, // present infinitive, “aspire to the throne”
    "Alex. 1.4 δομέστικον": { postag: "n-s---ma-" }, // accusative of the military title
    "Alex. 1.4 Δυρραχίου": { lemma: "Δυρράχιον", postag: "n-s---ng-" }, // Dyrrhachium, neuter genitive
    "Alex. 1.4 ἐμβριθείᾳ": { lemma: "ἐμβρίθεια" }, // weight or depth of judgment
    "Alex. 1.4 ἐνουσῶν": { lemma: "ἔνειμι", postag: "v-pppafg-" }, // present participle agreeing with δυνάμεων
    "Alex. 1.4 ἐξεκύκα": { lemma: "ἐκκυκάω", postag: "v3siia---" }, // imperfect, “threw into confusion”
    "Alex. 1.4 ἑσπερίας": { lemma: "ἑσπέριος", postag: "a-s---fg-" }, // western, modifying λήξεως
    "Alex. 1.4 κάλλει": { lemma: "κάλλος", postag: "n-s---nd-" }, // dative singular of beauty
    "Alex. 1.4 Μιχαὴλ": { postag: "n-s---mg-" }, // Michael, genitive in each occurrence
    "Alex. 1.4 Συριακοῦ": { postag: "a-s---ng-" }, // Syrian, agreeing with πελάγους
    "Alex. 1.5 αἰφνιδίου": { lemma: "αἰφνίδιος", postag: "a-s---ng-" }, // neuter adjective in ἐξ αἰφνιδίου, suddenly
    "Alex. 1.5 ἀναμιχθεισῶν": { lemma: "ἀναμίγνυμι", postag: "v-pappfg-" }, // aorist passive participle agreeing with σημαιῶν
    "Alex. 1.5 ἀντεπήρχετο": { lemma: "ἀντεπέρχομαι" }, // imperfect of ἀντεπέρχομαι
    "Alex. 1.5 Βρυεννικοῦ": { postag: "a-s---ng-" }, // Bryennian, agreeing with στρατεύματος
    "Alex. 1.5 Βρυέννιος": { postag: "n-s---mn-" }, // Bryennios, the surname
    "Alex. 1.5 Γίγας": { lemma: "γίγας" }, // a giant, not an individual name
    "Alex. 1.5 δομεστίκου": { lemma: "δομέστικος", postag: "n-s---mg-" }, // genitive of the military title
    "Alex. 1.5 δυεῖν": { lemma: "δύο", postag: "m-d---ng-" }, // genitive dual, two stadia
    "Alex. 1.5 ἐθαρσοποίει": { lemma: "θαρσοποιέω", postag: "v3siia---" }, // imperfect, “encouraged”
    "Alex. 1.5 ἐμοῦ": { lemma: "ἐμός", postag: "a-s---mg-" }, // possessive adjective modifying πατρός
    "Alex. 1.5 ἔξαρχον": { postag: "n-s---ma-" }, // accusative singular, Katakalon's appointed rank
    "Alex. 1.5 ἐξήρτητο": { lemma: "ἐξαρτάω" }, // was hanging from the helmet
    "Alex. 1.5 ἐξορμήσας": { lemma: "ἐξορμάω" }, // aorist participle, charging out against them
    "Alex. 1.5 ἐπέβρισεν": { lemma: "ἐπιβρίθω" }, // weighed down, continuing the image of the scales
    "Alex. 1.5 Θεόδοτός": { lemma: "Θεόδοτος" }, // Theodotos; the second accent belongs to enclitic τις
    "Alex. 1.5 Θετταλῆς": { lemma: "Θετταλός", postag: "a-s---fg-" }, // “Thessalian,” modifying ἵππου
    "Alex. 1.5 θεωμένοις": { lemma: "θεάομαι" }, // present participle, to those watching
    "Alex. 1.5 κἀκείνους": { postag: "p-p---ma-" }, // demonstrative in crasis, and those
    "Alex. 1.5 Κατακαλών": { postag: "n-s---mn-" }, // Katakalon, not a participle
    "Alex. 1.5 Κατακαλὼν": { postag: "n-s---ma-" }, // Katakalon, accusative after τόν at both occurrences
    "Alex. 1.5 κατάχρυσα": { lemma: "κατάχρυσος", postag: "a-p---na-" }, // “gilded,” modifying φάλαρα
    "Alex. 1.5 Κελτῶν": { lemma: "Κελτός" }, // genitive plural; use the singular ethnonym
    "Alex. 1.5 Κομνηνὸν": { postag: "n-s---ma-" }, // Komnenos, the surname
    "Alex. 1.5 παρεπομένας": { lemma: "παρέπομαι", postag: "v-pppefa-" }, // present participle, qualifying the swords that attend the emperors
    "Alex. 1.5 πλήττων": { lemma: "πλήσσω", postag: "v-sppamn-" }, // present participle, “striking”
    "Alex. 1.5 Σκυθῶν": { lemma: "Σκύθης", postag: "n-p---mg-" }, // masculine genitive plural of the ethnonym
    "Alex. 1.5 συρρέον": { lemma: "συρρέω", postag: "v-sppann-" }, // neuter nominative participle with τι, subject of ἐνεποίησε
    "Alex. 1.5 σφοδρᾶς": { lemma: "σφοδρός", postag: "a-s---fg-" }, // forceful, modifying ῥύμης
    "Alex. 1.5 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. 1.6 ἀβουλήτων": { lemma: "ἀβούλητος", postag: "a-p---ng-" }, // substantival neuter, “unwelcome things”
    "Alex. 1.6 Ἀλεξίῳ": { lemma: "Ἀλέξιος" }, // Alexios, not a pronoun
    "Alex. 1.6 ἀνεφέρετο": { lemma: "ἀναφέρω" }, // imperfect of ἀναφέρω
    "Alex. 1.6 ἀράμενοι": { lemma: "αἴρω" }, // aorist middle participle, having won or gained
    "Alex. 1.6 Βρυεννίου": { lemma: "Βρυέννιος", postag: "n-s---mg-" }, // Bryennios, genitive
    "Alex. 1.6 Βρυεννίῳ": { lemma: "Βρυέννιος", postag: "n-s---md-" }, // Bryennios, masculine dative
    "Alex. 1.6 διεκπιπτόντων": { lemma: "διεκπίπτω", postag: "v-pppang-" }, // present participle agreeing with βελῶν
    "Alex. 1.6 δομέστικον": { postag: "n-s---ma-" }, // accusative of the military title
    "Alex. 1.6 δόρατος": { lemma: "δόρυ" }, // genitive of δόρυ, spear
    "Alex. 1.6 ἐθεῶντο": { lemma: "θεάομαι" }, // imperfect of θεάομαι
    "Alex. 1.6 ἔξω": { postag: "r--------" }, // preposition governing κινδύνων
    "Alex. 1.6 κουλεοῦ": { postag: "n-s---ng-" }, // genitive of the neuter noun κουλεόν, scabbard
    "Alex. 1.6 πορρωτέρω": { postag: "d-------c" }, // comparative adverb
    "Alex. 1.6 τρεῖς": { postag: "m-p---fa-" }, // cardinal numeral agreeing with μοίρας
    "Alex. 1.7 ἀνημμένας": { lemma: "ἀνάπτω" }, // perfect participle, the fires having been lit
    "Alex. 1.7 ἀρετῶν": { postag: "n-p---fg-" }, // ἀρετή is feminine
    "Alex. 1.7 βροντῶδες": { lemma: "βροντώδης", postag: "a-s---nn-" }, // “thunderous,” agreeing with φθέγμα
    "Alex. 1.7 γεγονυίᾳ": { lemma: "γίγνομαι", postag: "v-srpafd-" }, // perfect participle agreeing with φάραγγι
    "Alex. 1.7 Γίγαντα": { lemma: "γίγας" }, // a giant, not an individual name
    "Alex. 1.7 δέον": { postag: "n-s---na-" }, // substantive, the proper thing
    "Alex. 1.7 δομέστικος": { postag: "n-s---mn-" }, // nominative of the military title
    "Alex. 1.7 δομεστίκῳ": { lemma: "δομέστικος", postag: "n-s---md-" }, // dative of the military title
    "Alex. 1.7 δυεῖν": { lemma: "δύο", postag: "m-d---cg-" }, // CONFLICT genitive dual of two, with feminine paths and neuter stadia
    "Alex. 1.7 ἐμβόημα": { lemma: "ἐμβόημα", postag: "n-s---nn-" }, // nominative, coordinated with φθέγμα
    "Alex. 1.7 ἔφημεν": { lemma: "φημί", postag: "v1piia---" }, // imperfect, as we said
    "Alex. 1.7 Ἰλλυρικοῦ": { postag: "n-s---ng-" }, // Illyricum, neuter genitive
    "Alex. 1.7 νοτίαν": { lemma: "νότιος" }, // southern, modifying θάλασσαν
    "Alex. 1.7 πλάνητα": { lemma: "πλάνης" }, // wandering, modifying στρατόν
    "Alex. 1.7 προσχώσεως": { lemma: "πρόσχωσις" }, // genitive singular of the embankment
    "Alex. 1.7 πυρκαιὰς": { lemma: "πυρκαιά" }, // fires, not the adjective for burnt offerings
    "Alex. 1.7 σταδίων": { postag: "n-p---ng-" }, // στάδιον is neuter
    "Alex. 1.7 σῦν": { lemma: "σῦς", postag: "n-s---ma-" }, // accusative of σῦς, boar
    "Alex. 1.7 τριῶν": { postag: "m-p---ng-" }, // cardinal numeral agreeing with σταδίων
    "Alex. 1.7 Τυφῶνα": { lemma: "Τυφῶν" }, // Typhon, with a circumflex
    "Alex. 1.8 ἀκλονήτῳ": { lemma: "ἀκλόνητος" }, // unshaken, modifying φρονήματι
    "Alex. 1.8 ἀπειπάμενος": { lemma: "ἀπεῖπον" }, // aorist middle participle, having had enough of it all
    "Alex. 1.8 Ἄρεως": { lemma: "Ἄρης", postag: "n-s---mg-" }, // of Ares, after ἔμπλεως
    "Alex. 1.8 βοῶν": { lemma: "βοάω", postag: "v-sppamn-" }, // present participle, shouting
    "Alex. 1.8 Γούλης": { lemma: "Γούλης", postag: "n-s---mn-" }, // Goules, the Cappadocian retainer
    "Alex. 1.8 διώκλα": { lemma: "διακλάω", postag: "v3siia---" }, // imperfect, “faltered”
    "Alex. 1.8 δομέστικον": { postag: "n-s---ma-" }, // accusative of the military title
    "Alex. 1.8 δομέστικος": { postag: "n-s---mn-" }, // nominative of the military title
    "Alex. 1.8 δρώμενα": { lemma: "δράω" }, // present participle, what was being done
    "Alex. 1.8 ἐβόα": { lemma: "βοάω", postag: "v3siia---" }, // imperfect, “he shouted”
    "Alex. 1.8 εἰρήκειμεν": { lemma: "λέγω", postag: "v1plia---" }, // pluperfect, “we had said”
    "Alex. 1.8 ἐξιόντα": { lemma: "ἔξειμι" }, // present participle, coming out from among the enemy
    "Alex. 1.8 ὄργανον": { lemma: "ὄργανον", postag: "n-s---na-" }, // neuter noun, a means to victory
    "Alex. 1.8 οὑτωσὶ": { lemma: "οὑτωσί", postag: "d--------" }, // demonstrative adverb, in just this way
    "Alex. 1.8 πέπονθε": { lemma: "πάσχω" }, // perfect of πάσχω
    "Alex. 1.8 πλείους": { lemma: "πολύς", postag: "a-p---mnc" }, // nominative comparative, most of the soldiers
    "Alex. 1.8 ῥῶ": { postag: "n-s---ng-" }, // indeclinable neuter name of the letter rho
    "Alex. 1.8 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. 1.8 ὑπεῖκε": { lemma: "ὑπείκω", postag: "v3siia---" }, // imperfect, yielded to his mother's wishes
    "Alex. 1.9 ἄκοντα": { postag: "a-s---ma-" }, // unwilling, agreeing with τοῦτον
    "Alex. 1.9 Ἀλεξίῳ": { lemma: "Ἀλέξιος", postag: "n-s---md-" }, // Alexios, not the article
    "Alex. 1.9 ἁλῶναι": { lemma: "ἁλίσκομαι" }, // aorist infinitive, for the city to be captured
    "Alex. 1.9 ἀντισχὸν": { lemma: "ἀντέχω", postag: "v-sapann-" }, // aorist participle agreeing with στράτευμα
    "Alex. 1.9 ἀπεδύσατο": { lemma: "ἀποδύω" }, // aorist middle, took off his armor
    "Alex. 1.9 δομέστικος": { postag: "n-s---mn-" }, // nominative of the military title
    "Alex. 1.9 δομεστίκου": { lemma: "δομέστικος", postag: "n-s---mg-" }, // genitive of the military title
    "Alex. 1.9 δομεστίκῳ": { lemma: "δομέστικος", postag: "n-s---md-" }, // dative of the military title
    "Alex. 1.9 ἐξορμήσαντες": { lemma: "ἐξορμάω" }, // aorist participle, charging out against them
    "Alex. 1.9 Ἐρυμάνθιον": { postag: "a-s---ma-" }, // Erymanthian, agreeing with κάπρον
    "Alex. 1.9 πείσεσθαι": { lemma: "πάσχω" }, // future infinitive, to suffer nothing terrible
    "Alex. 1.9 Φιλίππων": { lemma: "Φίλιπποι", postag: "n-p---mg-" }, // Philippi, genitive plural after μεταξύ
    "Alex. 1.9 φωνῶν": { lemma: "φωνέω" }, // present participle, crying out
    "Alex. 1.9 Χλεμπίναν": { lemma: "Χλεμπίνα", postag: "n-s---fa-" }, // Chlempina, the village
    "Alex. 1.10 δεῖ": { postag: "v3spia---" }, // present indicative of impersonal δεῖ
    "Alex. 1.10 ἐθρέψατο": { lemma: "τρέφω" }, // aorist middle of τρέφω
    "Alex. 1.10 ἐνίοτε": { lemma: "ἐνίοτε", postag: "d--------" }, // adverb, sometimes
    "Alex. 1.10 ἐροῦμεν": { lemma: "ἐρῶ" }, // suppletive future, we will tell
    "Alex. 1.10 κατερρύθμιστο": { lemma: "καταρρυθμίζω" }, // pluperfect of καταρρυθμίζω
    "Alex. 1.10 μέμψεις": { lemma: "μέμψις", postag: "n-p---fa-" }, // accusative plural of reproach
    "Alex. 1.10 παντοδαπὴ": { lemma: "παντοδαπός" }, // of every sort, modifying φαυλότης
    "Alex. 1.10 πυρετῶν": { lemma: "πυρετός" }, // genitive plural of fever
    "Alex. 1.10 πυρσὸς": { postag: "a-s---mn-" }, // flame-colored, an adjective of complexion
    "Alex. 1.10 Ῥομπέρτος": { postag: "n-s---mn-" }, // Robert, nominative subject
    "Alex. 1.10 σειρὰς": { lemma: "σειρά" }, // chains of kinship, not Sirens
    "Alex. 1.10 ταύτῃ": { lemma: "οὗτος" }, // dative demonstrative referring to Rome
    "Alex. 1.11 ἀλέας": { lemma: "ἀλέα" }, // the heat, genitive of ἀλέα rather than Ionic ἀλέη
    "Alex. 1.11 ἅττα": { lemma: "ὅστις", postag: "p-p---na-" }, // neuter plural relative, what they intended to do
    "Alex. 1.11 ἔληγεν": { lemma: "λήγω" }, // imperfect, did not stop
    "Alex. 1.11 ἔτριβε": { lemma: "τρίβω" }, // imperfect, was wasting time
    "Alex. 1.11 κατήρχετο": { lemma: "κατάρχω" }, // imperfect middle, began speaking again
    "Alex. 1.11 Μασκαβέλη": { lemma: "Μασκαβέλης", postag: "n-s---mg-" }, // Maskabeles, genitive after τοῦ at every occurrence
    "Alex. 1.11 μεταμέλον": { lemma: "μεταμέλει", postag: "v-sppana-" }, // substantivized active participle, regret
    "Alex. 1.11 ὀργιλώτερον": { lemma: "ὀργίλος" }, // comparative, angrier
    "Alex. 1.11 ποτοῦ": { postag: "n-s---ng-" }, // the noun τὸ ποτόν, drink
    "Alex. 1.11 προῖκα": { lemma: "προίξ" }, // accusative after εἰς, as a dowry
    "Alex. 1.11 Ῥομπέρτος": { postag: "n-s---mn-" }, // Robert, nominative subject
    "Alex. 1.11 σκιαῖς": { lemma: "σκιά" }, // shades, regular rather than Ionic inflection
    "Alex. 1.11 συμπλακέντα": { lemma: "συμπλέκω" }, // aorist passive participle of συμπλέκω
    "Alex. 1.11 φόνιον": { lemma: "φόνιος", postag: "a-s---fa-" }, // two-ending adjective agreeing with χεῖρα
    "Alex. 1.12 ἄκοντας": { lemma: "ἄκων", postag: "a-p---ma-" }, // unwilling, agreeing with Constantine and Maria
    "Alex. 1.12 Εὐβούλῳ": { lemma: "Εὔβουλος" }, // Eubulus, count of Brienne
    "Alex. 1.12 Ῥομπέρτῳ": { lemma: "Ῥομπέρτος" }, // Robert, not εἰμί
    "Alex. 1.12 διηγήσεσι": { lemma: "διήγησις" }, // dative plural of narrative
    "Alex. 1.12 εἰρήκειμεν": { lemma: "λέγω", postag: "v1plia---" }, // pluperfect, “we had said”
    "Alex. 1.12 ἐπεβάλετο": { lemma: "ἐπιβάλλω" }, // aorist middle, set out to become emperor
    "Alex. 1.12 εὐλόγους": { lemma: "εὔλογος" }, // plausible, modifying προφάσεις
    "Alex. 1.12 καταλεῖψαι": { lemma: "καταλείπω" }, // aorist infinitive, to leave behind
    "Alex. 1.12 κόμητι": { postag: "n-s---md-" }, // masculine count in apposition to Eubulus
    "Alex. 1.12 μοναχῶν": { lemma: "μοναχός" }, // men living as monks
    "Alex. 1.12 νεανίου": { lemma: "νεανίας", postag: "n-s---mg-" }, // genitive of “young man”
    "Alex. 1.12 νεὼ": { lemma: "νεώς" }, // Attic genitive, of the temple
    "Alex. 1.12 οἰκειωσαμένους": { lemma: "οἰκειόω" }, // aorist middle participle, having befriended
    "Alex. 1.12 οἷστισι": { lemma: "ὅστις", postag: "p-p---nd-" }, // compound pronoun, what evils
    "Alex. 1.12 ὁρώῃ": { lemma: "ὁράω", postag: "v3spoa---" }, // present optative in reported speech
    "Alex. 1.12 προσρυῆναι": { lemma: "προσρέω", postag: "v--anp---" }, // second aorist passive in form, to go over to
    "Alex. 1.12 ῥινὸς": { lemma: "ῥίς" }, // genitive of nose, not hide
    "Alex. 1.12 Σαλερηνὸν": { postag: "a-s---na-" }, // Salernitan, substantivized for the territory
    "Alex. 1.12 συμπένθερον": { postag: "n-s---ma-" }, // accusative of “co-father-in-law”
    "Alex. 1.12 συμπενθέρου": { lemma: "συμπένθερος", postag: "n-s---mg-" }, // genitive of “co-father-in-law”
    "Alex. 1.12 συμπενθέρῳ": { lemma: "συμπένθερος", postag: "n-s---md-" }, // dative of “co-father-in-law”
    "Alex. 1.12 ὑπεκρίθη": { lemma: "ὑποκρίνομαι" }, // aorist passive form with middle sense, impersonated
    "Alex. 1.12 ὑπεκρίνατο": { lemma: "ὑποκρίνομαι" }, // aorist middle, impersonated
    "Alex. 1.12 ὠδίνων": { lemma: "ὠδίνω", postag: "v-sppamn-" }, // present participle, laboring to bring forth war
    "Alex. 1.13 Ἀλαμανίας": { lemma: "Ἀλαμανία", postag: "n-s---fg-" }, // Germany, genitive at all occurrences
    "Alex. 1.13 Ῥομπέρτῳ": { lemma: "Ῥομπέρτος" }, // Robert, not εἰμί
    "Alex. 1.13 ἀνεφέρετο": { lemma: "ἀναφέρω" }, // imperfect of ἀναφέρω
    "Alex. 1.13 Βενεβενδὸν": { postag: "n-s---fa-" }, // Benevento, feminine accusative
    "Alex. 1.13 Βενεβενδοῦ": { lemma: "Βενεβενδός", postag: "n-s---fg-" }, // Benevento, feminine genitive after τῆς
    "Alex. 1.13 γραφέα": { lemma: "γραφεύς", postag: "n-s---ma-" }, // writer, a noun in apposition to the pen
    "Alex. 1.13 διεχάραξεν": { lemma: "διαχαράσσω" }, // aorist, wrote a letter
    "Alex. 1.13 ἔθηγεν": { lemma: "θήγω", postag: "v3siia---" }, // imperfect, was whetting his anger
    "Alex. 1.13 ἐκόλασεν": { lemma: "κολάζω" }, // aorist, punished the ambassadors
    "Alex. 1.13 ἐνθύμιον": { lemma: "ἐνθύμιος", postag: "n-s---na-" }, // substantive in the idiom “take to heart”
    "Alex. 1.13 ἐξεύρατο": { lemma: "ἐξευρίσκω" }, // aorist middle, devised the insult
    "Alex. 1.13 ἐπωφθαλμία": { lemma: "ἐποφθαλμιάω", postag: "v3siia---" }, // imperfect, “coveted”
    "Alex. 1.13 ἐταινίου": { lemma: "ταινιόω", postag: "v3siia---" }, // imperfect, “invested with a diadem”
    "Alex. 1.13 κατερρύη": { lemma: "καταρρέω", postag: "v3saip---" }, // second aorist in -η, “flowed down”
    "Alex. 1.13 Κωνσταντινουπόλεως": { lemma: "Κωνσταντινούπολις", postag: "n-s---fg-" }, // Constantinople, feminine genitive
    "Alex. 1.13 ξυρῷ": { lemma: "ξυρόν" }, // neuter noun, a razor
    "Alex. 1.13 πάπα": { lemma: "πάπας", postag: "n-s---mg-" }, // genitive singular, of the pope
    "Alex. 1.13 πάπαν": { lemma: "πάπας", postag: "n-s---ma-" }, // accusative of the title “pope”
    "Alex. 1.13 προῖκα": { postag: "d--------" }, // adverb, gratis
    "Alex. 1.13 ῥηγῶν": { lemma: "ῥήξ", postag: "n-p---mg-" }, // genitive plural, of kings
    "Alex. 1.13 Ῥομπέρτος": { postag: "n-s---mn-" }, // Robert, nominative in narrative and signature
    "Alex. 1.13 Σάλερνον": { postag: "n-s---fa-" }, // Salerno, feminine accusative
    "Alex. 1.13 Σαλέρνου": { lemma: "Σάλερνος", postag: "n-s---fg-" }, // Salerno, feminine genitive
    "Alex. 1.13 συναγηοχότος": { lemma: "συνάγω", postag: "v-srpamg-" }, // perfect participle in a genitive absolute
    "Alex. 1.13 τραυμάτων": { lemma: "τραῦμα" }, // genitive plural of wound
    "Alex. 1.13 ὑπερελαῦνον": { lemma: "ὑπερελαύνω", postag: "v-sppana-" }, // present participle, “surpassing,” with τι ἀτοπώτατον
    "Alex. 1.13 ὑποκειμένην": { lemma: "ὑπόκειμαι" }, // present participle, the plain lying below
    "Alex. 1.13 χάρτην": { lemma: "χάρτης" }, // masculine noun, the paper
    "Alex. 1.13 Χριστιανικὸν": { postag: "a-s---na-" }, // Christian, agreeing with τοὔνομα
    "Alex. 1.14 ἀντιπέραν": { lemma: "ἀντιπέραν" }, // opposite, the adjectival form modifying ἤπειρον
    "Alex. 1.14 Ῥομπέρτῳ": { lemma: "Ῥομπέρτος" }, // Robert, not εἰμί
    "Alex. 1.14 Βαϊμοῦντος": { lemma: "Βαϊμοῦντος", postag: "n-s---mn-" }, // Bohemond, nominative in apposition to ὁ υἱός
    "Alex. 1.14 βρεφῶν": { lemma: "βρέφος", postag: "n-p---ng-" }, // neuter genitive plural, of infants
    "Alex. 1.14 ἐνδεδυμένους": { lemma: "ἐνδύω" }, // perfect participle, wearing armor
    "Alex. 1.14 Ἱεριχὼ": { lemma: "Ἱεριχώ", postag: "n-s---fg-" }, // Jericho, indeclinable and governed as a genitive
    "Alex. 1.14 Κανίνων": { lemma: "Κάνινα", postag: "n-p---ng-" }, // Kanina, neuter plural place name
    "Alex. 1.14 νεώτερον": { lemma: "νέος", postag: "a-s---mac" }, // comparative, the younger of the sons
    "Alex. 1.14 προοίμιον": { lemma: "προοίμιον", postag: "n-s---nn-" }, // predicate noun, “prelude”
    "Alex. 1.14 Σαλέρνῳ": { lemma: "Σάλερνος", postag: "n-s---fd-" }, // Salerno, feminine dative
    "Alex. 1.14 Ὑδροῦντα": { lemma: "Ὑδροῦς" }, // Otranto, not the adjective ὑδρόεις
    "Alex. 1.15 ἀποκατασταίην": { lemma: "ἀποκαθίστημι", postag: "v1saoa---" }, // intransitive second aorist optative, “I might regain my position”
    "Alex. 1.15 ἀποχρῷτο": { lemma: "ἀποχράομαι", postag: "v3spoe---" }, // present optative, would use him as a tool
    "Alex. 1.15 Βρεντησίῳ": { lemma: "Βρεντήσιον", postag: "n-s---nd-" }, // Brindisi, neuter dative
    "Alex. 1.15 γόης": { lemma: "γόης", postag: "n-s---mn-" }, // nominative, “charlatan”
    "Alex. 1.15 δομεστίκῳ": { lemma: "δομέστικος", postag: "n-s---md-" }, // dative of the military title
    "Alex. 1.15 Δούκα": { postag: "n-s---mg-" }, // Doukas, genitive after τοῦ
    "Alex. 1.15 εἶτʼ": { postag: "d--------" }, // adverb, then
    "Alex. 1.15 ἓν": { postag: "m-s---na-" }, // cardinal numeral, one
    "Alex. 1.15 ἐξώργισεν": { lemma: "ἐξοργίζω" }, // aorist, enraged Robert
    "Alex. 1.15 εὐλόγους": { lemma: "εὔλογος", postag: "a-p---fa-" }, // plausible, modifying feminine προφάσεις
    "Alex. 1.15 θατέρου": { lemma: "ἕτερος" }, // crasis of τοῦ ἑτέρου, on the other side
    "Alex. 1.15 μεγιστάνων": { lemma: "μεγιστάν", postag: "n-p---mg-" }, // genitive plural, “grandees”
    "Alex. 1.15 μέμψεις": { lemma: "μέμψις", postag: "n-p---fa-" }, // accusative plural of reproach
    "Alex. 1.15 παραδοίην": { lemma: "παραδίδωμι" }, // aorist optative of παραδίδωμι
    "Alex. 1.15 παρείλετο": { lemma: "παραιρέω", postag: "v3saim---" }, // aorist middle, took away the empire
    "Alex. 1.15 πλειόνων": { postag: "a-p---fgc" }, // feminine comparative, most of the ships
    "Alex. 1.15 ὁπόταν": { postag: "c--------" }, // the conjunction, “when”
    "Alex. 1.15 πλήττων": { lemma: "πλήσσω", postag: "v-sppamn-" }, // present participle, “striking”
    "Alex. 1.15 Ῥογέρη": { lemma: "Ῥογέρης", postag: "n-s---mg-" }, // Roger, genitive in apposition to ἀδελφοῦ
    "Alex. 1.15 Ῥομπέρτος": { postag: "n-s---mn-" }, // Robert, nominative subject
    "Alex. 1.15 Σάλερνον": { lemma: "Σάλερνος", postag: "n-s---fa-" }, // Salerno, feminine accusative
    "Alex. 1.15 συμπενθέρου": { lemma: "συμπένθερος", postag: "n-s---mg-" }, // genitive of “co-father-in-law”
    "Alex. 1.15 συμπεπτωκὸς": { lemma: "συμπίπτω", postag: "v-srpana-" }, // perfect participle agreeing with the object ὃ
    "Alex. 1.15 τέ": { postag: "g--------" }, // coordinating particle paired with καί
    "Alex. 1.15 Ὑδροῦντα": { lemma: "Ὑδροῦς" }, // Otranto, not the adjective ὑδρόεις
    "Alex. 1.15 φροῦδα": { lemma: "φροῦδος", postag: "a-p---nn-" }, // predicate adjective, all was gone
    "Alex. 1.16 αἰγοκέρωτι": { lemma: "αἰγόκερως", postag: "n-s---md-" }, // Capricorn, the zodiac sign
    "Alex. 1.16 Ἀλεξίῳ": { lemma: "Ἀλέξιος", postag: "n-s---md-" }, // Alexios, not the article
    "Alex. 1.16 ἀνέφλεξαν": { lemma: "ἀναφλέγω" }, // aorist of ἀναφλέγω
    "Alex. 1.16 βεβούλοιντο": { lemma: "βούλομαι", postag: "v3prom---" }, // perfect middle optative, “whatever they wished”
    "Alex. 1.16 Βυζαντίδα": { postag: "a-s---fa-" }, // Byzantine, agreeing with πόλιν
    "Alex. 1.16 δεδωκὼς": { lemma: "δίδωμι" }, // perfect participle of δίδωμι
    "Alex. 1.16 δηλονότι": { lemma: "δηλονότι", postag: "d--------" }, // adverb, evidently
    "Alex. 1.16 δομέστικον": { postag: "n-s---ma-" }, // accusative of the military title
    "Alex. 1.16 δομέστικος": { postag: "n-s---mn-" }, // nominative of the military title
    "Alex. 1.16 δομεστίκου": { lemma: "δομέστικος", postag: "n-s---mg-" }, // genitive of the military title
    "Alex. 1.16 Δυρραχίῳ": { lemma: "Δυρράχιον", postag: "n-s---nd-" }, // Dyrrhachium, neuter dative
    "Alex. 1.16 εἴρηται": { postag: "v3srie---" }, // perfect indicative, as has often been said
    "Alex. 1.16 εἰσηγήσεις": { lemma: "εἰσήγησις", postag: "n-p---fa-" }, // accusative plural, “representations”
    "Alex. 1.16 ἑκατέροις": { lemma: "ἑκάτερος" }, // in both cases
    "Alex. 1.16 ἐξεφλέγετο": { lemma: "ἐκφλέγω" }, // imperfect of ἐκφλέγω
    "Alex. 1.16 ἐξήμαρτεν": { lemma: "ἐξαμαρτάνω" }, // aorist of ἐξαμαρτάνω
    "Alex. 1.16 ἐξήνιον": { lemma: "ἐξήνιος", postag: "a-s---ma-" }, // “unbridled,” agreeing with τοῦτον, the horse
    "Alex. 1.16 ἐπιστενουμένου": { lemma: "ἐπιστενόω", postag: "v-sppeng-" }, // present mediopassive participle agreeing with πελάγους
    "Alex. 1.16 ἤθη": { postag: "n-p---nn-" }, // nominative subject of ἔοικε
    "Alex. 1.16 Ἰλλυρικοῦ": { postag: "n-s---ng-" }, // Illyricum, neuter genitive
    "Alex. 1.16 λεωφόρου": { postag: "n-s---fg-" }, // lexical noun, the highway
    "Alex. 1.16 μήκη": { lemma: "μῆκος" }, // plural of length or distance
    "Alex. 1.16 Ναύπακτον": { postag: "n-s---fa-" }, // Naupaktos, feminine accusative after τήν
    "Alex. 1.16 προσοκείλειαν": { lemma: "προσοκέλλω", postag: "v3paoa---" }, // aorist optative, “they might put in to shore”
    "Alex. 1.16 Ῥομπέρτος": { postag: "n-s---mn-" }, // Robert, nominative subject
    "Alex. 1.16 σκοπῶμεν": { postag: "v1ppsa---" }, // hortatory subjunctive, let us consider
    "Alex. 1.16 Σκυθῶν": { lemma: "Σκύθης", postag: "n-p---mg-" }, // masculine genitive plural of the ethnonym
    "Alex. 1.16 συνετέμνετο": { lemma: "συντέμνω" }, // imperfect, the distance was shortened
    "Alex. 1.16 συνηρίθμηντο": { lemma: "συναριθμέω" }, // pluperfect, the ships numbered 150
    "Alex. 1.16 ταχίστην": { postag: "a-s---fas" }, // superlative, the fastest route
    "Alex. 1.16 τοὐμοῦ": { lemma: "ἐμός" }, // crasis of the article and the possessive adjective
    "Alex. 1.16 Ὑδροῦντος": { postag: "n-s---mg-" }, // Otranto, not a participle
    "Alex. 1.16 ὥρμα": { lemma: "ὁρμάω", postag: "v3siia---" }, // imperfect, “set out”
  },
  LEMMA_FIXES: {
    "ἀδοξότατης": "ἄδοξος", // superlative of “undistinguished”
    "ἀεῖπον": "ἀπεῖπον", // aorist, “gave out”
    "̓ἀλέξανδρος": "Ἀλέξανδρος", // Alexander
    "Ἀλεξίης": "Ἀλέξιος", // Alexios
    "Ἀλεξίος": "Ἀλέξιος", // Alexios
    "ἀλέξιος": "Ἀλέξιος", // Alexios
    "Ἀλκήστις": "Ἄλκηστις", // Alcestis
    "Ἀμασειανοί": "Ἀμασειανός", // an inhabitant of Amaseia
    "Ἀμφιπόλεως": "Ἀμφίπολις", // Amphipolis
    "ἀναξίοιάζω": "ἀνάξιος", // dative plural, “unworthy”
    "ἀναρρίσκω": "ἀνάρρησις", // accusative plural, “proclamations”
    "ἀναωρκίζω": "ἀνθορκίζω", // imperfect middle, “swore in return”
    "ἀντισυνεπλέκετα": "ἀντισυμπλέκω", // imperfect middle, “grappled with him”
    "ἀποκαραδοέω": "ἀποκαραδοκέω", // aorist subjunctive, here “be disappointed in their expectations”
    "ἀπουζω": "Ἀπουληΐα", // Apulia
    "Βασιλακίας": "Βασιλάκιος", // Basilakios
    "Βασιλακίοας": "Βασιλάκιος", // plural reference to men like Basilakios
    "Βορίλης": "Βορῖλος", // Borilos
    "Βοριτύλης": "Βοριτύλας", // Boritylas, Robert's brother
    "Βρεντησίος": "Βρεντήσιον", // Brindisi
    "βροῦχος": "βροῦκος", // locust; LSJ lists the -χος spelling under βροῦκος
    "Βρυεννία": "Βρυέννιος", // Bryennios
    "Βρυεννίας": "Βρυέννιος", // Bryennios
    "Βρυεννίω": "Βρυέννιος", // plural surname of the Bryennios family
    "Γαΐτας": "Γαΐτα", // Gaita, Robert's wife
    "Γαΐτης": "Γαΐτα", // Gaita, Robert's wife
    "γελιέλμος": "Γελίελμος", // William
    "Γελιέλμος": "Γελίελμος", // William
    "Δαλματοί": "Δαλμάτης", // Dalmatian; the nominative plural is Δαλμάται
    "διεσάλπιζω": "διασαλπίζω", // imperfect, “trumpeted abroad”
    "διοικονομέομαι": "διοικονομέω", // middle participles of “manage”
    "Διωικονόμηας": "διοικονομέω", // pluperfect, “had arranged”
    "δομεστίκος": "δομέστικος", // accent of the military title
    "Δούκα": "Δούκας", // Doukas
    "δοῦκα": "δούξ", // accusative of the title “duke”
    "ἐγγζω": "ἐγγίζω", // aorist optative, “approached”
    "ἐγύμναζι": "γυμνάζω", // imperfect, “trained”
    "εἶδοιν": "εἶδον", // aorist optative, “we might see”
    "εἴσεῖος": "οἶδα", // future middle, “you will know”
    "ἐλκύω": "ἑλκύω", // aorist infinitive, “draw into an alliance”
    "ἐμαίευσεός": "μαιεύομαι", // aorist active variant, “brought forth”
    "ἐμπνίγομαι": "ἐμπνίγω", // mediopassive infinitive, “be drowned in”
    "Ἐνερίχος": "Ἐνέριχος", // Henry
    "ἐπανασόω": "ἐπανασῴζω", // aorist passive infinitive, “be restored”
    "ἐπεείπω": "ἐπεῖπον", // aorist participle, “adding in reply”
    "ἐπερρώννυε": "ἐπιρρώννυμι", // imperfect, “he rallied them”
    "Ἐπιδάμνης": "Ἐπίδαμνος", // Epidamnos
    "ἐπιδραξαίμην": "ἐπιδράσσομαι", // aorist middle optative, “I might seize”
    "ἐρρᾳθυμηκώς": "ῥᾳθυμέω", // perfect participle, “having delayed”
    "εὐαγγελική": "εὐαγγελικός", // feminine genitive of “of the Gospel”
    "Ἡρώιδης": "Ἡρώδης", // Herod
    "Ηὐξάνεας": "αὐξάνω", // imperfect middle, “grew”
    "Θᾶιξ": "Θρᾷξ", // Thracian
    "Θεσσαλονικεῖς": "Θεσσαλονικεύς", // a Thessalonian
    "Θράικη": "Θρᾴκη", // Thrace
    "Θρᾶιξ": "Θρᾷξ", // Thracian
    "θωρακιδίος": "θωρακίδιον", // neuter diminutive, here the helmet visor
    "ἴδω": "εἶδον", // aorist optative, “they might see”
    "Ἰσαακίας": "Ἰσαάκιος", // Isaac
    "ἵστμι": "ἵστημι", // aorist, “steadied”
    "Ἰταλοί": "Ἰταλός", // Italian
    "Ἰωάν(ν)ης": "Ἰωάννης", // John
    "Ἰωαννικίας": "Ἰωαννίκιος", // Ioannikios
    "καθύδω": "καθεύδω", // imperfect, “slept”
    "καλαυρά": "Καλαυρή", // Calaura, the Thracian battlefield
    "κᾆτε": "εἶτα", // κᾆθʼ is the elided crasis of καὶ εἶτα
    "κἀκεῖνος": "ἐκεῖνος", // κἀκεῖνος is the crasis of καί and ἐκεῖνος
    "κατείνω": "κατεῖπον", // aorist, “denounced”
    "κελτός": "Κελτός", // Celt or Frank
    "Κελτὸς": "Κελτός", // Celt
    "Κηδόκτης": "Κηδόκτος", // Kedoktos, the locality
    "Κίλικες": "Κίλιξ", // Cilician
    "κλύδω": "κλύδων", // dative plural, “waves”
    "Κωνσταντίνος": "Κωνσταντῖνος", // Constantine
    "Κωνσταντίνς": "Κωνσταντῖνος", // Constantine
    "Λαντοῦλφός": "Λαντοῦλφος", // Landulf; the second accent is enclitic
    "λογίζω": "λογίζομαι", // aorist middle optative, “might reckon”
    "Μασκαβέλη": "Μασκαβέλης", // Maskabeles
    "μεμερισμένής": "μεμερισμένως", // adverb, “in separate groups”
    "μερίμνη": "μέριμνα", // genitive of “care”; the nominative follows in the text
    "Μονομαχάτης": "Μονομαχάτος", // Monomachatos
    "μονομαχάτος": "Μονομαχάτος", // Monomachatos
    "ναπέθω": "ἐναποτίθημι", // aorist middle, “he had deposited”
    "νηγκαλίζω": "ἐναγκαλίζομαι", // imperfect, “embraced”
    "Νικηφόρας": "Νικηφόρος", // Nikephoros
    "νικοπόλειά": "Νικόπολις", // Nicopolis, printed here in the plural
    "ντιπροὐβάλλω": "ἀντιπροβάλλω", // imperfect, “set up as a countermeasure”
    "ξυνεχέω": "συνέχω", // ξυνεχεῖ, “holds together”
    "ὅεβράβευσε": "ἐπιβραβεύω", // aorist, “granted”
    "Οὐρσελαος": "Οὐρσέλιος", // Roussel
    "Οὐρσελίας": "Οὐρσέλιος", // Roussel
    "Οὐρσελῖος": "Οὐρσέλιος", // plural reference to men like Roussel
    "Παμφυλῖος": "Παμφύλιος", // Pamphylian
    "πάπη": "πάπας", // dative of the title “pope”
    "παραμυθέω": "παραμυθέομαι", // aorist active variant, “soothe with sleep”
    "παρώξυνα": "παροξύνω", // imperfect, “provoked”
    "Πηγήν": "Πηγή", // Pege, the place named for its spring
    "πορρωτάης": "πόρρω", // superlative adverb, “very far away”
    "πόσειμι": "πρόειμι", // προϊών, “proceeding”
    "προσεπενείματα": "προσεπινέμω", // aorist middle, “took more for himself”
    "προσεπεφιλοτιμάω": "προσεπιφιλοτιμέομαι", // aorist middle, “bestowed in addition”
    "προσηέομαι": "προσίημι", // aorist middle participle, “having admitted”
    "προσήκαης": "προσίημι", // aorist middle, “received”
    "προσηκάμενος": "προσίημι", // aorist middle participle, “having received”
    "προστάζω": "πρόσταξις", // accusative plural, “orders”
    "προστάξεύς": "πρόσταξις", // accusative plural, “orders”
    "προσυπηντήκης": "προσυπαντάω", // pluperfect, “had ridden up to meet him”
    "πωρύω": "ἐπωρύω", // imperfect middle, “he howled”
    "ῥᾳδιουργότατος": "ῥᾳδιουργός", // superlative of “unscrupulous”
    "Ῥαίκτωρα": "Ῥαίκτωρ", // Raiktor, the monk
    "Ῥαϊμούς": "Ῥαϊμοῦντος", // Raymond
    "ῥῆγα": "ῥήξ", // accusative of the title “king”
    "ῥὴξ": "ῥήξ", // nominative of the title “king”
    "Ῥογέρα": "Ῥογέρης", // Roger, Robert's son
    "Ῥογέρας": "Ῥογέρης", // Roger, Robert's son
    "Ῥομπέρτης": "Ῥομπέρτος", // Robert
    "Σάξονες": "Σάξων", // Saxon
    "Σαξών": "Σάξων", // Saxon
    "σαφέστερός": "σαφής", // comparative of “clear”
    "σκοτοδίνης": "σκοτοδίνη", // genitive of “vertigo”
    "συγκεχυμένής": "συγκεχυμένως", // adverb, “in confusion”
    "συντεταγμέής": "συντεταγμένως", // adverb, “in formation”
    "ταὐτός": "αὐτός", // ταὐτό is the crasis of τὸ αὐτό
    "Σύροι": "Σύρος", // Syrian
    "σχετλω": "σχετλιάζω", // imperfect, “protested indignantly”
    "τοὐμός": "ἐμός", // τοὐμοῦ is the crasis of τοῦ and ἐμοῦ
    "τοὐπίσω": "ὀπίσω", // crasis of τὸ and ὀπίσω, “backward”
    "τούρκοι": "Τοῦρκος", // singular ethnonym, “Turk”
    "Τούρκοι": "Τοῦρκος", // Turk
    "Τοῦρκοι": "Τοῦρκος", // Turk
    "Τούρκος": "Τοῦρκος", // Turk
    "ὑπέδυς": "ὑποδύω", // aorist, “entered upon” the monastic life
    "ὑποδύομαι": "ὑποδύω", // middle, “plays the part of”
    "ὑπωλίσθαινός": "ὑπολισθαίνω", // imperfect, “slipped a little”
    "Φράγγοι": "Φράγγος", // Frank
    "Φράγγων": "Φράγγος", // Frank
    "Χωματηνοί": "Χωματηνός", // a soldier from Choma
    "Χώματς": "Χῶμα", // Choma, the place
  },
  NO_ENTRY: {
    "ἀναδεσμέω": "“tie up”: a variant the LSJ cites under ἀναδεσμεύω, not a headword",
    "ἀνθορκίζω": "“swear in return”: a compound neither dictionary lists",
    "ἀντιπροβάλλω": "“set up in opposition”: a compound neither dictionary lists",
    "ἀντισυμπλέκω": "“grapple in return”: a compound neither dictionary lists",
    "ἀπαράμιλλος": "“unrivalled”: a compound adjective neither dictionary lists",
    "διαβομβέω": "“buzz abroad, spread a report”: a compound neither dictionary lists",
    "διασαλπίζω": "“trumpet abroad”: a compound neither dictionary lists",
    "διοικονομέω": "“manage or arrange”: a compound neither dictionary lists",
    "διοργανόω": "“organize or shape”: a compound neither dictionary lists",
    "δομέστικος": "the domestic, a Byzantine military commander: later than either dictionary",
    "δυσφώρατος": "“hard to detect”: a compound adjective neither dictionary lists",
    "ἐκκυκάω": "“throw into confusion”: a compound neither dictionary lists",
    "ἐμβόημα": "“shout or battle cry”: a noun neither dictionary lists",
    "ἐμπνίγω": "“choke or drown in”: a compound neither dictionary lists",
    "ἐναποτίθημι": "“deposit in a place”: a compound neither dictionary lists",
    "ἐνατενίζω": "“gaze intently”: a compound neither dictionary lists",
    "ἐξυπανέχω": "“project from below”: a compound neither dictionary lists",
    "ἐπανασῴζω": "“restore or recover”: a compound neither dictionary lists",
    "ἐπιβραβεύω": "“grant or award”: a compound neither dictionary lists",
    "ἐπιστενόω": "“narrow or constrict”: a compound neither dictionary lists",
    "εὐαγγελικός": "“of the Gospel”: a Christian adjective neither dictionary lists",
    "θαρσοποιέω": "“encourage, give courage”: a compound neither dictionary lists",
    "θωρακίδιον": "“small piece of armor,” here a helmet visor: a diminutive neither dictionary lists",
    "καμινιαῖος": "“of a furnace”: a rare adjective neither dictionary lists",
    "κλωπετεύω": "“steal by stealth,” here of obtaining a victory: a rare verb neither dictionary lists",
    "Παλαμήδειος": "Palamedean, like the resourceful Palamedes: an adjective neither dictionary lists",
    "περιτέγγω": "“drench all over”: a compound neither dictionary lists",
    "πορφυρόθεν": "“from the purple,” here of the imperial swaddling clothes: a Byzantine adverb neither dictionary lists",
    "προσδοκήσιμος": "“to be expected”: a rare adjective neither dictionary lists",
    "προσεπιφιλοτιμέομαι": "“bestow in addition”: a compound neither dictionary lists",
    "προχρόνιος": "“earlier in time”: a compound adjective neither dictionary lists",
    "ῥήξ": "“king,” specifically a Western king: a Byzantine borrowing of Latin rex, later than either dictionary",
    "σκοτοδίνη": "“dizziness or vertigo”: the dictionaries list only σκοτοδινία",
    "σουλτάνος": "“sultan”: a medieval title, later than either dictionary",
    "συμπενθερία": "“relationship through one’s children’s marriage”: a Byzantine kinship term neither dictionary lists",
    "συμπένθερος": "“co-father-in-law,” the father of one’s child’s spouse: a Byzantine kinship term neither dictionary lists",
    "ὑπερλαμβάνω": "ὑπερείληφε, “has overtaken”: a compound neither dictionary lists",
    "ὑποκαλπάζω": "“canter or gallop”: a late compound neither dictionary lists",
    "φιλίως": "“in a friendly manner”: an adverb neither dictionary lists",
    "ψευδεπίπλαστος": "“falsely fabricated, counterfeit”: a compound neither dictionary lists",
    "ψευδοβασιλεύς": "“false emperor”: a Byzantine compound neither dictionary lists",
  },
  ENGLISH_FIXES: {
    "Alex. 1.1": [["phalanxes. I At that time", "phalanxes. At that time"]], // a stray chapter numeral
    "Alex. 1.8": [["demonstrations, 23] but", "demonstrations, but"], ["letter \" r \" his", "letter \"r\" his"]], // a page number
  },
};
