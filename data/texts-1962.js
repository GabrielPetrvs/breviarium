// ============================================================
//  TEXTS-1962.JS — Textos do Breviário Romano de 1962
//
//  ESTRUTURA DO JSON:
//  TEXTS_1962[chave_do_dia][id_da_hora] = { titulo, sections: [...] }
//
//  chave_do_dia: "default" (feria/dominica comum) ou "YYYY-MM-DD" (festa própria)
//
//  Tipos de section:
//    { type: "rubric",    text }
//    { type: "heading",   text }
//    { type: "antiphon",  text }
//    { type: "psalm",     title, verses: [{num, a, b}] }
//    { type: "versicle",  v, r }          ← V. / R.
//    { type: "lectio",    text, dropcap }
//    { type: "doxology",  text }
//    { type: "divider" }
// ============================================================

const TEXTS_1962 = {

  // ──────────────────────────────────────────────────────────
  //  TEXTOS PADRÃO (Feria / Dominica per annum)
  // ──────────────────────────────────────────────────────────
  "default": {

    // ── MATUTINUM ─────────────────────────────────────────
    "matutinum": {
      titulo: "Matutinum",
      subtitulo: "Ad Matutinum",
      sections: [
        { type: "rubric", text: "Incipit Matutinum. Sacerdos dicit:" },
        { type: "versicle", v: "Domine, labia mea aperies.", r: "Et os meum annuntiabit laudem tuam." },
        { type: "divider" },
        { type: "heading", text: "Invitatorium" },
        { type: "antiphon", text: "Venite, exsultemus Domino: * iubilemus Deo, salutari nostro; præoccupemus faciem eius in confessione, et in psalmis iubilemus ei." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 94 — Venite" },
        {
          type: "psalm",
          title: "Ps. 94",
          verses: [
            { num: "1", a: "Venite, exsultemus Domino,", b: "iubilemus Deo salutari nostro." },
            { num: "2", a: "Præoccupemus faciem eius in confessione,", b: "et in psalmis iubilemus ei." },
            { num: "3", a: "Quoniam Deus magnus Dominus,", b: "et Rex magnus super omnes deos." },
            { num: "4", a: "Quia in manu eius sunt omnes fines terræ,", b: "et altitudines montium ipsius sunt." },
            { num: "5", a: "Quoniam ipsius est mare, et ipse fecit illud,", b: "et aridam fundaverunt manus eius." },
            { num: "6", a: "Venite, adoremus et procidamus,", b: "et ploremus ante Dominum qui fecit nos." },
            { num: "7", a: "Quia ipse est Dominus Deus noster,", b: "nos autem populus eius et oves pascuæ eius." },
            { num: "8", a: "Hodie si vocem eius audieritis,", b: "nolite obdurare corda vestra." },
            { num: "9", a: "Sicut in exacerbatione secundum diem tentationis in deserto,", b: "ubi tentaverunt me patres vestri, probaverunt et viderunt opera mea." },
            { num: "10", a: "Quadraginta annis offensus fui generationi illi,", b: "et dixi: Semper hi errant corde." },
            { num: "11", a: "Et isti non cognoverunt vias meas:", b: "ut iuravi in ira mea: si introibunt in requiem meam." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "rubric", text: "Hymnus sequitur pro tempore anni." },
      ]
    },

    // ── LAUDES ────────────────────────────────────────────
    "laudes": {
      titulo: "Laudes",
      subtitulo: "Ad Laudes Matutinas",
      sections: [
        { type: "rubric", text: "Absoluta prima Nocturnorum parte, incipiunt Laudes." },
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus" },
        { type: "lectio", dropcap: true, text: "Splendor paternæ gloriæ, * de luce lucem proferens, lux lucis et fons luminis, * diem dies illuminans. Verusque sol, illabere * micans nitore perpeti, iubarque Sancti Spiritus * infunde nostris sensibus." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 92 — Dominus regnavit" },
        { type: "antiphon", text: "Allelúia, allelúia, allelúia. ✶" },
        {
          type: "psalm",
          title: "Ps. 92",
          verses: [
            { num: "1", a: "Dominus regnavit, decorem indutus est:", b: "indutus est Dominus fortitudinem, et præcinxit se." },
            { num: "2", a: "Etenim firmavit orbem terræ,", b: "qui non commovebitur." },
            { num: "3", a: "Parata sedes tua ex tunc:", b: "a sæculo tu es." },
            { num: "4", a: "Elevaverunt flumina, Domine,", b: "elevaverunt flumina vocem suam." },
            { num: "5", a: "Elevaverunt flumina fluctus suos,", b: "a vocibus aquarum multarum." },
            { num: "6", a: "Mirabiles elationes maris:", b: "mirabilis in altis Dominus." },
            { num: "7", a: "Testimonia tua credibilia facta sunt nimis:", b: "domum tuam decet sanctitudo, Domine, in longitudinem dierum." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Allelúia, allelúia, allelúia." },
        { type: "divider" },
        { type: "heading", text: "Capitulum" },
        { type: "lectio", dropcap: true, text: "Benedictus Deus et Pater Domini nostri Iesu Christi, Pater misericordiarum et Deus totius consolationis, qui consolatur nos in omni tribulatione nostra." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "heading", text: "Versiculus" },
        { type: "versicle", v: "Repleti sumus mane misericordia tua.", r: "Et exsultavimus, et delectati sumus omnibus diebus nostris." },
        { type: "divider" },
        { type: "heading", text: "Antiphona ad Benedictus" },
        { type: "antiphon", text: "Benedictus Dominus Deus Israël, * quia visitavit et fecit redemptionem plebis suæ." },
        { type: "divider" },
        { type: "heading", text: "Canticum Zachariae — Benedictus (Lc. 1, 68–79)" },
        {
          type: "psalm",
          title: "Lc. 1",
          verses: [
            { num: "68", a: "Benedíctus Dóminus, Deus Israël,", b: "quia visitávit et fecit redemptiónem plebis suæ." },
            { num: "69", a: "Et eréxit cornu salútis nobis,", b: "in domo David púeri sui." },
            { num: "70", a: "Sicut locútus est per os sanctórum,", b: "qui a sǽculo sunt, prophetárum eius." },
            { num: "71", a: "Salútem ex inimícis nostris,", b: "et de manu ómnium qui odérunt nos." },
            { num: "72", a: "Ad faciéndam misericórdiam cum pátribus nostris,", b: "et memorári testaménti sui sancti." },
            { num: "73", a: "Iusiurándum quod iurávit ad Abraham patrem nostrum,", b: "datúrum se nobis." },
            { num: "74", a: "Ut sine timóre, de manu inimicórum nostrórum liberáti,", b: "serviámus illi." },
            { num: "75", a: "In sanctitáte et iustítia coram ipso,", b: "ómnibus diébus nostris." },
            { num: "76", a: "Et tu, puer, prophéta Altíssimi vocáberis:", b: "præíbis enim ante fáciem Dómini paráre vias eius." },
            { num: "77", a: "Ad dandam sciéntiam salútis plebi eius,", b: "in remissiónem peccatórum eórum." },
            { num: "78", a: "Per víscera misericórdiæ Dei nostri,", b: "in quibus visitávit nos Oriens ex alto." },
            { num: "79", a: "Illumináre his qui in ténebris et in umbra mortis sedent,", b: "ad dirigéndos pedes nostros in viam pacis." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Benedictus Dominus Deus Israël, * quia visitavit et fecit redemptiónem plebis suæ." },
        { type: "divider" },
        { type: "heading", text: "Oratio" },
        { type: "rubric", text: "Sacerdos dicit orationem proprii diei." },
        { type: "versicle", v: "Dominus vobiscum.", r: "Et cum spiritu tuo." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
        { type: "versicle", v: "Fidelium animæ per misericordiam Dei requiescant in pace.", r: "Amen." },
      ]
    },

    // ── PRIMA ─────────────────────────────────────────────
    "prima": {
      titulo: "Prima",
      subtitulo: "Ad Primam",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Iam lucis orto sidere" },
        { type: "lectio", dropcap: true, text: "Iam lucis orto sidere * Deum precemur supplices, ut in diurnis actibus * nos servet a nocentibus. Linguam refrenans temperet, * ne litis horror insonet, visum fovendo contegat, * ne vanitates hauriat. Sint pura cordis intima, * absistet et luxuria, carnis terat superbiam * potus cibique parcitas." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 53 — Deus, in nomine tuo" },
        {
          type: "psalm",
          title: "Ps. 53",
          verses: [
            { num: "3", a: "Deus, in nomine tuo salvum me fac,", b: "et in virtute tua iudica me." },
            { num: "4", a: "Deus, exaudi orationem meam,", b: "auribus percipe verba oris mei." },
            { num: "5", a: "Quoniam alieni insurrexerunt adversum me,", b: "et fortes quæsierunt animam meam." },
            { num: "6", a: "Ecce enim Deus adiuvat me,", b: "et Dominus susceptor est animæ meæ." },
            { num: "7", a: "Averte mala inimicis meis,", b: "et in veritate tua disperde illos." },
            { num: "8", a: "Voluntarie sacrificabo tibi,", b: "et confitebor nomini tuo, Domine, quoniam bonum est." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "divider" },
        { type: "versicle", v: "Christe, Fili Dei vivi, miserere nobis.", r: "" },
        { type: "versicle", v: "Qui surrexisti a mortuis, miserere nobis.", r: "" },
        { type: "versicle", v: "Exsurge, Christe, adiuva nos,", r: "et libera nos propter nomen tuum." },
      ]
    },

    // ── TERTIA ────────────────────────────────────────────
    "tertia": {
      titulo: "Tertia",
      subtitulo: "Ad Tertiam",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Nunc Sancte nobis Spiritus" },
        { type: "lectio", dropcap: true, text: "Nunc Sancte nobis Spiritus, * unum Patri cum Filio, dignare promptus ingeri * nostro refusus pectori. Os, lingua, mens, sensus, vigor * confessionem personent, flammescat igne caritas, * accendat ardor proximos." },
        { type: "divider" },
        { type: "heading", text: "Capitulum" },
        { type: "lectio", text: "Regi sæculorum immortali et invisibili, soli Deo honor et gloria in sæcula sæculorum. Amen." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Mitte eis, Domine, auxilium de sancto.", r: "Et de Sion tuere eos." },
        { type: "versicle", v: "Esto eis, Domine, turris fortitudinis.", r: "A facie inimici." },
        { type: "versicle", v: "Domine, exaudi orationem meam.", r: "Et clamor meus ad te veniat." },
        { type: "rubric", text: "Oratio proprii diei." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── SEXTA ─────────────────────────────────────────────
    "sexta": {
      titulo: "Sexta",
      subtitulo: "Ad Sextam",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Rector potens, verax Deus" },
        { type: "lectio", dropcap: true, text: "Rector potens, verax Deus, * qui temperas rerum vices, splendore mane instruis * et ignibus meridiem. Exstingue flammas litium, * aufer calorem noxium, confer salutem corporum * veramque pacem cordium." },
        { type: "divider" },
        { type: "heading", text: "Capitulum" },
        { type: "lectio", text: "Obsecro vos, fratres, per misericordiam Dei, ut exhibeatis corpora vestra hostiam viventem, sanctam, Deo placentem." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Dirigatur, Domine, oratio mea.", r: "Sicut incensum in conspectu tuo." },
        { type: "rubric", text: "Oratio proprii diei." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── NONA ──────────────────────────────────────────────
    "nona": {
      titulo: "Nona",
      subtitulo: "Ad Nonam",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Rerum Deus tenax vigor" },
        { type: "lectio", dropcap: true, text: "Rerum Deus tenax vigor, * immotus in te permanens, lucis diurnæ tempora * successibus determinans. Largire clarum vespere, * quo vita nusquam decidat, sed præmium mortis sacræ * perennis instet gloria." },
        { type: "divider" },
        { type: "heading", text: "Capitulum" },
        { type: "lectio", text: "Benedictus Dominus die quotidie: prosperum iter dabit nobis Deus salutarium nostrorum." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Custodi nos, Domine, ut pupillam oculi.", r: "Sub umbra alarum tuarum protege nos." },
        { type: "rubric", text: "Oratio proprii diei." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── VESPERAE ──────────────────────────────────────────
    "vesperae": {
      titulo: "Vesperae",
      subtitulo: "Ad Vesperas",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 109 — Dixit Dominus" },
        { type: "antiphon", text: "Dixit Dominus Domino meo: * Sede a dextris meis." },
        {
          type: "psalm",
          title: "Ps. 109",
          verses: [
            { num: "1", a: "Dixit Dominus Domino meo:", b: "Sede a dextris meis." },
            { num: "2", a: "Donec ponam inimicos tuos,", b: "scabellum pedum tuorum." },
            { num: "3", a: "Virgam virtutis tuæ emittet Dominus ex Sion:", b: "dominare in medio inimicorum tuorum." },
            { num: "4", a: "Tecum principium in die virtutis tuæ in splendoribus sanctorum:", b: "ex utero ante luciferum genui te." },
            { num: "5", a: "Iuravit Dominus et non pœnitebit eum:", b: "Tu es sacerdos in æternum secundum ordinem Melchisedech." },
            { num: "6", a: "Dominus a dextris tuis:", b: "confregit in die iræ suæ reges." },
            { num: "7", a: "Iudicabit in nationibus, implebit ruinas:", b: "conquassabit capita in terra multorum." },
            { num: "8", a: "De torrente in via bibet:", b: "propterea exaltabit caput." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Dixit Dominus Domino meo: * Sede a dextris meis." },
        { type: "divider" },
        { type: "heading", text: "Capitulum" },
        { type: "lectio", text: "Benedictus Deus et Pater Domini nostri Iesu Christi, qui benedixit nos in omni benedictione spirituali in cælestibus in Christo." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Lucis Creator optime" },
        { type: "lectio", dropcap: true, text: "Lucis Creator optime, * lucem dierum proferens, primordiis lucis novæ * mundi parans originem. Qui mane iunctum vesperi * diem vocari præcipis, tetrum chaos illabitur; * audi preces cum fletibus." },
        { type: "divider" },
        { type: "heading", text: "Antiphona ad Magnificat" },
        { type: "antiphon", text: "Deposuit potentes de sede, * et exaltavit humiles." },
        { type: "divider" },
        { type: "heading", text: "Canticum B. Mariæ V. — Magnificat (Lc. 1, 46–55)" },
        {
          type: "psalm",
          title: "Lc. 1",
          verses: [
            { num: "46", a: "Magníficat * ánima mea Dóminum.", b: "" },
            { num: "47", a: "Et exsultávit spíritus meus *", b: "in Deo salutári meo." },
            { num: "48", a: "Quia respéxit humilitátem ancíllæ suæ:", b: "ecce enim ex hoc beátam me dicent omnes generatiónes." },
            { num: "49", a: "Quia fecit mihi magna qui potens est:", b: "et sanctum nomen eius." },
            { num: "50", a: "Et misericórdia eius a progénie in progénies *", b: "timéntibus eum." },
            { num: "51", a: "Fecit poténtiam in bráchio suo:", b: "dispérsit supérbos mente cordis sui." },
            { num: "52", a: "Depósuit poténtes de sede,", b: "et exaltávit húmiles." },
            { num: "53", a: "Esuriéntes implévit bonis:", b: "et dívites dimísit inánes." },
            { num: "54", a: "Suscépit Ísraël púerum suum,", b: "recordátus misericórdiæ suæ." },
            { num: "55", a: "Sicut locútus est ad patres nostros,", b: "Ábraham et sémini eius in sǽcula." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Deposuit potentes de sede, * et exaltávit húmiles." },
        { type: "divider" },
        { type: "versicle", v: "Dominus vobiscum.", r: "Et cum spiritu tuo." },
        { type: "rubric", text: "Oratio proprii diei, deinde:" },
        { type: "versicle", v: "Dominus vobiscum.", r: "Et cum spiritu tuo." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
        { type: "versicle", v: "Fidelium animæ per misericordiam Dei requiescant in pace.", r: "Amen." },
      ]
    },

    // ── COMPLETORIUM ──────────────────────────────────────
    "completorium": {
      titulo: "Completorium",
      subtitulo: "Ad Completorium",
      sections: [
        { type: "rubric", text: "Ante Completorium fit Confessio. Postea:" },
        { type: "versicle", v: "Iube, Domne, benedicere.", r: "" },
        { type: "rubric", text: "Benedictio: Noctem quietam et finem perfectum concedat nobis Dominus omnipotens. Amen." },
        { type: "heading", text: "Lectio brevis (1 Petr. 5, 8–9)" },
        { type: "lectio", dropcap: true, text: "Fratres: Sobrii estote, et vigilate: quia adversarius vester diabolus, tamquam leo rugiens, circuit, quærens quem devoret: cui resistite fortes in fide. Tu autem, Domine, miserere nobis." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Adiutorium nostrum in nomine Domini.", r: "Qui fecit cælum et terram." },
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Te lucis ante terminum" },
        { type: "lectio", dropcap: true, text: "Te lucis ante términum, * rerum Creátor, póscimus, ut solita cleméntia * sis præsul ad custódiam. Procul recédant sómnia, * et nóctium phantásmata; hostemque nostrum cómprime, * ne polluántur córpora." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 4 — Cum invocarem" },
        { type: "antiphon", text: "Miserere nobis, Domine, * miserere nobis." },
        {
          type: "psalm",
          title: "Ps. 4",
          verses: [
            { num: "2", a: "Cum invocarem exaudivit me Deus iustitiæ meæ:", b: "in tribulatione dilatasti mihi." },
            { num: "3", a: "Miserere mei,", b: "et exaudi orationem meam." },
            { num: "4", a: "Filii hominum, usquequo gravi corde?", b: "ut quid diligitis vanitatem et quæritis mendacium?" },
            { num: "5", a: "Et scitote quoniam mirificavit Dominus sanctum suum:", b: "Dominus exaudiet me cum clamavero ad eum." },
            { num: "6", a: "Irascimini et nolite peccare:", b: "quæ dicitis in cordibus vestris, in cubilibus vestris compungimini." },
            { num: "7", a: "Sacrificate sacrificium iustitiæ et sperate in Domino:", b: "multi dicunt: quis ostendit nobis bona?" },
            { num: "8", a: "Signatum est super nos lumen vultus tui, Domine:", b: "dedisti lætitiam in corde meo." },
            { num: "9", a: "A fructu frumenti, vini et olei sui", b: "multiplicati sunt." },
            { num: "10", a: "In pace in idipsum dormiam et requiescam:", b: "quoniam tu, Domine, singulariter in spe constituisti me." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Miserere nobis, Domine, * miserere nobis." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 90 — Qui habitat" },
        {
          type: "psalm",
          title: "Ps. 90",
          verses: [
            { num: "1", a: "Qui habitat in adiutorio Altissimi,", b: "in protectione Dei cæli commorabitur." },
            { num: "2", a: "Dicet Domino: Susceptor meus es tu et refugium meum,", b: "Deus meus, sperabo in eum." },
            { num: "3", a: "Quoniam ipse liberavit me de laqueo venantium", b: "et a verbo aspero." },
            { num: "4", a: "Scapulis suis obumbrabit tibi,", b: "et sub pennis eius sperabis." },
            { num: "5", a: "Scuto circumdabit te veritas eius:", b: "non timebis a timore nocturno." },
            { num: "6", a: "A sagitta volante in die,", b: "a negotio perambulante in tenebris, ab incursu et dæmonio meridiano." },
            { num: "7", a: "Cadent a latere tuo mille,", b: "et decem millia a dextris tuis: ad te autem non appropinquabit." },
            { num: "11", a: "Quoniam angelis suis mandavit de te,", b: "ut custodiant te in omnibus viis tuis." },
            { num: "12", a: "In manibus portabunt te,", b: "ne forte offendas ad lapidem pedem tuum." },
            { num: "13", a: "Super aspidem et basiliscum ambulabis,", b: "et conculcabis leonem et draconem." },
            { num: "14", a: "Quoniam in me speravit, liberabo eum:", b: "protegam eum, quoniam cognovit nomen meum." },
            { num: "15", a: "Clamabit ad me, et ego exaudiam eum,", b: "cum ipso sum in tribulatione: eripiam eum et glorificabo eum." },
            { num: "16", a: "Longitudine dierum replebo eum,", b: "et ostendam illi salutare meum." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 133 — Ecce nunc" },
        {
          type: "psalm",
          title: "Ps. 133",
          verses: [
            { num: "1", a: "Ecce nunc benedicite Dominum,", b: "omnes servi Domini." },
            { num: "2", a: "Qui statis in domo Domini,", b: "in atriis domus Dei nostri." },
            { num: "3", a: "In noctibus extollite manus vestras in sancta,", b: "et benedicite Dominum." },
            { num: "4", a: "Benedicat te Dominus ex Sion,", b: "qui fecit cælum et terram." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Miserere nobis, Domine, * miserere nobis." },
        { type: "divider" },
        { type: "heading", text: "Capitulum (1 Thess. 5, 23)" },
        { type: "lectio", text: "Deus pacis sanctificet vos per omnia: et integer spiritus vester et anima et corpus sine querela in adventu Domini nostri Iesu Christi servetur." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Custodi nos, Domine, ut pupillam oculi.", r: "Sub umbra alarum tuarum protege nos." },
        { type: "divider" },
        { type: "heading", text: "Antiphona B. Mariæ V. — Salve Regina" },
        { type: "rubric", text: "Post Pentecostem usque ad Adventum:" },
        { type: "antiphon", text: "Salve, Regina, mater misericordiæ; vita, dulcedo et spes nostra, salve. Ad te clamamus, exsules filii Evæ. Ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, o pia, o dulcis Virgo Maria." },
        { type: "versicle", v: "Ora pro nobis, sancta Dei Genetrix.", r: "Ut digni efficiamur promissionibus Christi." },
        { type: "divider" },
        { type: "heading", text: "Oratio" },
        { type: "lectio", text: "Omnipotens sempiterne Deus, qui gloriosam Virginem Mariam, in conceptu et partu, ab omni macula immunem esse voluisti: concede nobis; ut eius intercessione, ab omnibus malis liberati, in pace et concordia vivere possimus. Per Christum Dominum nostrum." },
        { type: "versicle", v: "Amen.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "Divinum auxilium maneat semper nobiscum.", r: "Amen." },
      ]
    }
  }
};
