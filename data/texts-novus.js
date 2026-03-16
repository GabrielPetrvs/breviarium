// ============================================================
//  TEXTS-NOVUS.JS — Liturgia Horarum (Editio Typica, 1971)
//
//  Mesma estrutura de TEXTS_1962.
//  Preencha com os textos próprios conforme o saltério semanal.
// ============================================================

const TEXTS_NOVUS = {

  "default": {

    // ── OFFICIUM LECTIONIS ────────────────────────────────
    "officium_lect": {
      titulo: "Officium Lectionis",
      subtitulo: "Liturgia Horarum",
      sections: [
        { type: "versicle", v: "Domine, labia mea aperies.", r: "Et os meum annuntiabit laudem tuam." },
        { type: "divider" },
        { type: "heading", text: "Invitatorium — Psalmus 94" },
        { type: "antiphon", text: "Venite, adoremus Dominum." },
        {
          type: "psalm",
          title: "Ps. 94",
          verses: [
            { num: "1", a: "Venite, exsultemus Domino,", b: "iubilemus Deo salutari nostro." },
            { num: "2", a: "Præoccupemus faciem eius in confessione,", b: "et in psalmis iubilemus ei." },
            { num: "3", a: "Quoniam Deus magnus Dominus,", b: "et Rex magnus super omnes deos." },
            { num: "6", a: "Venite, adoremus et procidamus,", b: "et ploremus ante Dominum qui fecit nos." },
            { num: "7", a: "Quia ipse est Dominus Deus noster,", b: "nos autem populus eius et oves pascuæ eius." },
            { num: "8", a: "Hodie si vocem eius audieritis,", b: "nolite obdurare corda vestra." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "divider" },
        { type: "rubric", text: "Hymnus, Psalmi et Lectiones proprii temporis vel sanctorum sequuntur." },
      ]
    },

    // ── LAUDES ────────────────────────────────────────────
    "laudes": {
      titulo: "Laudes",
      subtitulo: "Liturgia Horarum — Laudes Matutinæ",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus" },
        { type: "lectio", dropcap: true, text: "Splendor paternæ gloriæ, * de luce lucem proferens, lux lucis et fons luminis, * diem dies illuminans. Verusque sol, illabere * micans nitore perpeti, iubarque Sancti Spiritus * infunde nostris sensibus." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 62 — Sitivit anima mea" },
        { type: "antiphon", text: "Deus, Deus meus es tu, * de luce vigilo ad te." },
        {
          type: "psalm",
          title: "Ps. 62",
          verses: [
            { num: "2", a: "Deus, Deus meus es tu,", b: "de luce vigilo ad te." },
            { num: "3", a: "Sitivit in te anima mea,", b: "desideravit te caro mea." },
            { num: "4", a: "In terra deserta et invia et inaquosa,", b: "sic in sanctuario apparui tibi." },
            { num: "5", a: "Ut viderem potentiam tuam et gloriam tuam,", b: "sicut te vidi in sanctuario." },
            { num: "6", a: "Quoniam melior est misericordia tua super vitas:", b: "labia mea laudabunt te." },
            { num: "7", a: "Sic benedicam te in vita mea:", b: "et in nomine tuo levabo manus meas." },
            { num: "8", a: "Sicut adipe et pinguedine repleatur anima mea,", b: "et labiis exsultationis laudabit os meum." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Deus, Deus meus es tu, * de luce vigilo ad te." },
        { type: "divider" },
        { type: "heading", text: "Canticum — Dan. 3, 57–88.56" },
        { type: "antiphon", text: "Benedicite, omnia opera Domini, Domino." },
        {
          type: "psalm",
          title: "Dan. 3",
          verses: [
            { num: "57", a: "Benedicite, omnia opera Domini, Domino:", b: "laudate et superexaltate eum in sæcula." },
            { num: "58", a: "Benedicite, angeli Domini, Domino:", b: "benedicite, cæli, Domino." },
            { num: "59", a: "Benedicite, aquæ omnes quæ super cælos sunt, Domino:", b: "benedicite, omnes virtutes Domini, Domino." },
            { num: "60", a: "Benedicite, sol et luna, Domino:", b: "benedicite, stellæ cæli, Domino." },
            { num: "74", a: "Benedicite, filii hominum, Domino:", b: "laudate et superexaltate eum in sæcula." },
            { num: "88", a: "Benedicamus Patrem et Filium cum Sancto Spiritu,", b: "laudemus et superexaltemus eum in sæcula." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Benedicite, omnia opera Domini, Domino." },
        { type: "divider" },
        { type: "heading", text: "Canticum Zachariae — Benedictus" },
        { type: "antiphon", text: "Illumina, Domine, * sedentes in tenebris et umbra mortis." },
        {
          type: "psalm",
          title: "Lc. 1",
          verses: [
            { num: "68", a: "Benedíctus Dóminus, Deus Israël,", b: "quia visitávit et fecit redemptiónem plebis suæ." },
            { num: "69", a: "Et eréxit cornu salútis nobis,", b: "in domo David púeri sui." },
            { num: "76", a: "Et tu, puer, prophéta Altíssimi vocáberis:", b: "præíbis enim ante fáciem Dómini paráre vias eius." },
            { num: "77", a: "Ad dandam sciéntiam salútis plebi eius,", b: "in remissiónem peccatórum eórum." },
            { num: "78", a: "Per víscera misericórdiæ Dei nostri,", b: "in quibus visitávit nos Oriens ex alto." },
            { num: "79", a: "Illumináre his qui in ténebris et in umbra mortis sedent,", b: "ad dirigéndos pedes nostros in viam pacis." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "Illumina, Domine, * sedentes in tenebris et umbra mortis." },
        { type: "divider" },
        { type: "versicle", v: "Dominus vobiscum.", r: "Et cum spiritu tuo." },
        { type: "rubric", text: "Oratio proprii diei." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── HORÆ MINORES ──────────────────────────────────────
    "tertia": {
      titulo: "Hora Tertia",
      subtitulo: "Liturgia Horarum",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Nunc Sancte nobis Spiritus" },
        { type: "lectio", dropcap: true, text: "Nunc Sancte nobis Spiritus, * unum Patri cum Filio, dignare promptus ingeri * nostro refusus pectori." },
        { type: "rubric", text: "Psalmi et capitulum proprii sequuntur." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    "sexta": {
      titulo: "Hora Sexta",
      subtitulo: "Liturgia Horarum",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Rector potens, verax Deus" },
        { type: "lectio", dropcap: true, text: "Rector potens, verax Deus, * qui temperas rerum vices, splendore mane instruis * et ignibus meridiem." },
        { type: "rubric", text: "Psalmi et capitulum proprii sequuntur." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    "nona": {
      titulo: "Hora Nona",
      subtitulo: "Liturgia Horarum",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Rerum Deus tenax vigor" },
        { type: "lectio", dropcap: true, text: "Rerum Deus tenax vigor, * immotus in te permanens, lucis diurnæ tempora * successibus determinans." },
        { type: "rubric", text: "Psalmi et capitulum proprii sequuntur." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── VESPERAE ──────────────────────────────────────────
    "vesperae": {
      titulo: "Vesperae",
      subtitulo: "Liturgia Horarum — Vesperæ",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Lucis Creator optime" },
        { type: "lectio", dropcap: true, text: "Lucis Creator optime, * lucem dierum proferens, primordiis lucis novæ * mundi parans originem. Qui mane iunctum vesperi * diem vocari præcipis, tetrum chaos illabitur; * audi preces cum fletibus." },
        { type: "divider" },
        { type: "rubric", text: "Psalmi et capitulum proprii sequuntur." },
        { type: "divider" },
        { type: "heading", text: "Canticum B. Mariæ V. — Magnificat (Lc. 1, 46–55)" },
        { type: "antiphon", text: "Deposuit potentes de sede, * et exaltavit humiles." },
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
        { type: "rubric", text: "Oratio proprii diei." },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    },

    // ── COMPLETORIUM ──────────────────────────────────────
    "completorium": {
      titulo: "Completorium",
      subtitulo: "Liturgia Horarum — Completorium",
      sections: [
        { type: "versicle", v: "Deus, in adjutorium meum intende.", r: "Domine, ad adjuvandum me festina." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen. Allelúia." },
        { type: "divider" },
        { type: "heading", text: "Examen conscientiæ" },
        { type: "rubric", text: "Breve examen conscientiæ fiat. Postea actus pœnitentialis:" },
        { type: "versicle", v: "Confiteor Deo omnipotenti et vobis, fratres, quia peccavi nimis cogitatione, verbo, opere et omissione: mea culpa, mea culpa, mea maxima culpa.", r: "" },
        { type: "divider" },
        { type: "heading", text: "Hymnus — Te lucis ante terminum" },
        { type: "lectio", dropcap: true, text: "Te lucis ante términum, * rerum Creátor, póscimus, ut solita cleméntia * sis præsul ad custódiam. Procul recédant sómnia, * et nóctium phantásmata; hostemque nostrum cómprime, * ne polluántur córpora. Præsta, Pater piíssime, * Patríque compar Unice, cum Spíritu Paráclito * regnans per omne sǽculum." },
        { type: "divider" },
        { type: "heading", text: "Psalmus 90 — Qui habitat" },
        { type: "antiphon", text: "In manu tua, Domine, commendo spiritum meum." },
        {
          type: "psalm",
          title: "Ps. 90",
          verses: [
            { num: "1", a: "Qui habitat in adiutorio Altissimi,", b: "in protectione Dei cæli commorabitur." },
            { num: "2", a: "Dicet Domino: Susceptor meus es tu et refugium meum,", b: "Deus meus, sperabo in eum." },
            { num: "5", a: "Non timebis a timore nocturno,", b: "a sagitta volante in die." },
            { num: "11", a: "Quoniam angelis suis mandavit de te,", b: "ut custodiant te in omnibus viis tuis." },
            { num: "14", a: "Quoniam in me speravit, liberabo eum:", b: "protegam eum, quoniam cognovit nomen meum." },
            { num: "15", a: "Clamabit ad me, et ego exaudiam eum:", b: "cum ipso sum in tribulatione." },
            { num: "16", a: "Longitudine dierum replebo eum,", b: "et ostendam illi salutare meum." },
          ]
        },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen." },
        { type: "antiphon", text: "In manu tua, Domine, commendo spiritum meum." },
        { type: "divider" },
        { type: "heading", text: "Capitulum (1 Thess. 5, 23)" },
        { type: "lectio", text: "Deus pacis sanctificet vos per omnia: et integer spiritus vester et anima et corpus sine querela in adventu Domini nostri Iesu Christi servetur." },
        { type: "versicle", v: "Deo gratias.", r: "" },
        { type: "divider" },
        { type: "versicle", v: "In manus tuas, Domine, commendo spiritum meum.", r: "In manus tuas, Domine, commendo spiritum meum." },
        { type: "versicle", v: "Redemisti nos, Domine, Deus veritatis.", r: "Commendo spiritum meum." },
        { type: "doxology", text: "Glória Patri, et Fílio, * et Spirítui Sancto." },
        { type: "versicle", v: "In manus tuas, Domine, commendo spiritum meum.", r: "" },
        { type: "divider" },
        { type: "heading", text: "Antiphona B. Mariæ V. — Salve Regina" },
        { type: "antiphon", text: "Salve, Regina, mater misericordiæ; vita, dulcedo et spes nostra, salve. Ad te clamamus, exsules filii Evæ. Ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, o pia, o dulcis Virgo Maria." },
        { type: "versicle", v: "Ora pro nobis, sancta Dei Genetrix.", r: "Ut digni efficiamur promissionibus Christi." },
        { type: "divider" },
        { type: "versicle", v: "Benedicamus Domino.", r: "Deo gratias." },
      ]
    }
  }
};
