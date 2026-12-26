/* Carte mentale : LV1 espagnol (révision S1), avec la traduction française */
CARTE.add("lv1", F => ({
  sub: "Describir, expresar gustos, hacer planes. Décrire, dire ses goûts, faire des projets.",
  b: [
    { ch: "espagnol-4", n: "Unidad 4 · Verbos", s: "Presente, gerundio", t: "El presente y estar + gerundio", c: [
      ["Diptongación", "**Nosotros** y **vosotros** no cambian. <i>Ils ne changent pas.</i>", F.tab(null, [["e → ie", "quiero, queremos"], ["o → ue", "puedo, podemos"], ["e → i", "pido, pedimos"]])],
      ["Primera persona irregular", "", F.tab(null, [["-go", "hago, pongo, salgo, traigo, tengo, vengo, digo"], ["-zco", "conozco"], ["otros", "sé, doy, veo, soy, estoy, voy"]])],
      ["Estar + gerundio", "Acción en curso. <i>Être en train de.</i>", F.vs(["-ar", ["-ando", "cocinando"]], ["-er, -ir", ["-iendo", "comiendo"]])],
      ["Gerundios irregulares", "durmiendo · pidiendo · vistiendo · diciendo · leyendo · oyendo · yendo"]
    ] },
    { ch: "espagnol-4", n: "Unidad 4 · Familia", s: "Familia, describir", t: "La familia y la descripción", c: [
      ["¿Ser, tener, llevar, estar?", "", F.tab(null, [["ser", "alto, simpático"], ["tener", "los ojos azules, 22 años"], ["llevar", "gafas, un traje"], ["estar", "contento, casado **con**"]])],
      ["La familia", "", F.tab(null, [["suegro/a", "beau-père, belle-mère"], ["yerno, nuera", "gendre, bru"], ["cuñado/a", "beau-frère, belle-sœur"], ["sobrino, nieto, primo", "neveu, petit-fils, cousin"]])],
      ["Falso amigo", "", F.vs(["los padres", ["père et mère"]], ["los parientes", ["toute la famille"]])],
      ["Demostrativos", "Según la distancia. <i>Selon la distance.</i>", F.svg(292, 104, '<circle cx="24" cy="38" r="9" style="fill:var(--ink)"/><path class="cm-ax" d="M24 47V72M14 57H34M24 72L16 88M24 72L32 88"/>' + [[82, "este", "aquí"], [164, "ese", "ahí"], [248, "aquel", "allí"]].map((p, i) => '<rect class="cm-bx" x="' + (p[0] - 34) + '" y="22" width="68" height="30" rx="8" style="opacity:' + (1 - i * .2) + '"/><text x="' + p[0] + '" y="42" text-anchor="middle" class="cm-b">' + p[1] + '</text><text x="' + p[0] + '" y="72" text-anchor="middle">' + p[2] + "</text>").join("") + '<path class="cm-ax" d="M48 86H280"/><path class="cm-ah" d="M278 82l8 4l-8 4z"/>', "Este aquí, ese ahí, aquel allí")],
      ["Posesivos", "Concuerdan con la cosa poseída: **nuestros** libros. <i>Accord avec la chose possédée.</i>"]
    ] },
    { ch: "espagnol-6", n: "Unidad 6 · Gustos", s: "Gustar", t: "Expresar gustos", c: [
      ["Gustar", "", F.tree("(a mí) me, te, le, nos, os, les", [["gusta", "+ singular o infinitivo: me gusta bailar"], ["gustan", "+ plural: me gustan las tapas"]])],
      ["La escala", "Nunca « me encanta mucho ». <i>Jamais.</i>", F.bar([["me encanta", 5, "+ +"], ["me gusta mucho", 4, "+"], ["bastante", 3, "&nbsp;"], ["poco", 1.3, "−"], ["no me gusta nada", 0, "− −"]])],
      ["Reaccionar", "", F.tab(["", "Igual", "Diferente"], [["Me gusta", "A mí también", "A mí no"], ["No me gusta", "A mí tampoco", "A mí sí"]])],
      ["Dos trampas", "", F.ul(["A Marta **le** encantan (no « se »)", "A mí **me** gusta (pronombre obligatorio)"])]
    ] },
    { ch: "espagnol-6", n: "Unidad 6 · Comer", s: "Restaurante", t: "En el restaurante", c: [
      ["En la mesa", "", F.say([["Camarero", "¿Qué va a tomar?"], ["Cliente", "De primero, una ensalada. ¿Qué lleva?"], ["Cliente", "¿Me trae la cuenta, por favor?"]])],
      ["El orden", "", F.flow(["De primero", "De segundo", "De postre", "De beber"])],
      ["Tres verbos", "", F.tab(null, [["llevar", "contener; para llevar"], ["traer", "hacia mí"], ["poner", "servir"]])],
      ["Preposiciones", "", F.tab(null, [["de", "helado de chocolate"], ["a", "a la plancha"], ["con, sin", "sin cebolla"], ["por", "patatas por verdura (cambio)"]])],
      ["La carne", "", F.flow(["poco hecho", "al punto", "muy hecho"])],
      ["Comida de negocios", "Conocer a los invitados, salón privado, pago pactado, ir solo. <i>Addition réglée d’avance, sans accompagnant.</i>"]
    ] },
    { ch: "espagnol-7", n: "Unidad 7 · Planes", s: "Planes, obligación", t: "Planes y obligaciones", c: [
      ["Perífrasis", "", F.tab(null, [["ir **a**", "plan: voy a comer"], ["pensar", "intención"], ["querer", "deseo"], ["necesitar", "necesidad"]])],
      ["¿Tener que o hay que?", "", F.vs(["Tener que", ["obligación personal", "tengo que ir"]], ["Hay que", ["obligación general", "nunca con « yo »"]])],
      ["Hacer planes", "", F.say([["Proponer", "¿Te apetece ir al cine?"], ["Aceptar", "Vale. ¿Por qué no?"], ["Rechazar", "Lo siento, es que…"]])],
      ["Marcadores de futuro", "", F.flow(["esta tarde", "mañana", "la semana que viene", "el próximo año"])]
    ] },
    { ch: "espagnol-7", n: "Unidad 7 · Opinar", s: "Por / para", t: "Opinar, por y para", c: [
      ["¿Por o para?", "", F.vs(["Por", ["causa", "por la mañana", "por aquí", "por teléfono", "por 20 €"]], ["Para", ["finalidad", "para mañana (plazo)", "para Madrid", "para ti", "para mí (opinión)"]])],
      ["Opinar", "", F.ul(["(Yo) creo que…", "Para mí…", "Es importante **+ infinitivo** (sin « de »)"])],
      ["Pregunta y respuesta", "", F.flow(["¿Por qué?", "Porque…"])]
    ] }
  ] }));
