/* Carte mentale : Algorithmic Thinking and Programming Structures */
CARTE.add("algo", F => { const R = String.raw, fcs = (w, h, a) => F.svg(w, h, a, "Flowchart"), ar = (x1, y1, x2, y2) => { const t = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => (x2 - 7 * Math.cos(t + o) * d).toFixed(1) + " " + (y2 - 7 * Math.sin(t + o) * d).toFixed(1); return '<path class="cm-ln" d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + '"/><path class="cm-ah" d="M' + x2 + " " + y2 + "L" + p(1, .45) + "L" + p(1, -.45) + 'z"/>' }, t = (x, y, s, b) => '<text text-anchor="middle" x="' + x + '" y="' + y + '"' + (b ? ' class="cm-b"' : "") + ">" + s + "</text>", rect = (x, y, w, h, r) => '<rect class="cm-bx" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '"/>', dia = (x, y, w, h) => '<path class="cm-bx" d="M' + x + " " + (y - h) + "L" + (x + w) + " " + y + "L" + x + " " + (y + h) + "L" + (x - w) + " " + y + 'z"/>';
return {
  sub: "Solve the problem on paper, then write it in Python: sequence, selection, loop, function.",
  b: [
    { ch: "algo-1", s: "Problem solving", t: "Problem solving", c: [
      ["A computer is literal", "It follows instructions but never fills in the blanks: every step must be **exact** and **in order**."],
      ["From problem to code", "", F.steps(["Define the problem", "Decompose it into small steps", "Draw the flow diagram", "Write the steps in words", "Code"])],
      ["Flowchart symbols", "", fcs(292, 132, rect(14, 6, 104, 28, 14) + t(66, 24, "start / end") + '<path class="cm-bx" d="M172 6H282L272 34H162z"/>' + t(222, 24, "input / output") + rect(14, 62, 104, 30) + t(66, 81, "process") + dia(222, 78, 62, 30) + t(222, 82, "decision") + ar(66, 118, 226, 118) + t(146, 112, "order"))],
      ["Subway or bus?", "Every diamond has two labelled exits; both paths meet again.", fcs(292, 206, rect(100, 2, 92, 24, 12) + t(146, 18, "Leave home") + ar(146, 26, 146, 42) + dia(146, 70, 66, 28) + t(146, 74, "Before 7 am?") + ar(80, 70, 50, 104) + ar(212, 70, 242, 104) + t(54, 80, "yes", 1) + t(240, 80, "no", 1) + rect(6, 106, 88, 26) + t(50, 123, "Subway") + rect(198, 106, 88, 26) + t(242, 123, "Bus") + ar(50, 132, 104, 178) + ar(242, 132, 188, 178) + rect(96, 178, 100, 24, 12) + t(146, 194, "Reach school"))],
      ["Four questions", "", F.ul(["What is the problem?", "What do I need to know?", "What do I already know?", "What links the two?"])],
      ["Words", "", F.tab(null, [["Decomposition", "smallest parts"], ["Sequence", "ordered steps"], ["Algorithm", "abstract, reusable"]])]
    ] },
    { ch: "algo-2", s: "Sequencing", t: "Sequencing", c: [
      ["Every program", "", F.flow(["Input", "Processing", "Output"])],
      ["Operators", "", F.tab(["Sign", "Example", "Result"], [["/", "12 / 2", "6.0 (a float)"], ["//", "13 // 5", "2"], ["%", "13 % 5", "3"], ["**&#42;&#42;**", "7 &#42;&#42; 2", "49"]])],
      ["// and % in a picture", "13 = 2 × 5 + 3", F.svg(292, 74, Array.from({ length: 13 }, (_, i) => '<rect x="' + (8 + i * 20 + Math.floor(i / 5) * 9) + '" y="8" width="17" height="24" rx="4" style="fill:var(--p' + (i < 10 ? 1 : 2) + ')"/>').join("") + '<text x="109" y="52" text-anchor="middle" class="cm-b">2 groups of 5</text><text x="256" y="52" text-anchor="middle" class="cm-b">3 left</text><text x="109" y="68" text-anchor="middle" class="cm-mu">13 // 5</text><text x="256" y="68" text-anchor="middle" class="cm-mu">13 % 5</text>', "13 objects in groups of 5")],
      ["Order of operations", "", F.pyr(["( )", "&#42;&#42;", "&#42;  /  //  %", "+  −"])],
      ["Three kinds of errors", "", F.tab(null, [["Syntax", "does not start"], ["Runtime", "starts, then stops"], ["Semantic", "runs, wrong result"]])],
      ["Print and comment", "", F.code('print("Total:", 12 + 3)  # comment\n→ Total: 15')]
    ] },
    { ch: "algo-3", s: "Variables, types", t: "Variables and data types", c: [
      ["A named box", "= stores, == compares.", F.svg(292, 66, '<rect class="cm-bx" x="96" y="22" width="100" height="38" rx="6"/><text x="146" y="46" text-anchor="middle" class="cm-b">18</text><text x="146" y="14" text-anchor="middle">age = 18</text>', "A variable is a named box")],
      ["Types", "", F.tab(null, [["int", "45"], ["float", "3.14"], ["str", '"text"'], ["bool", "True / False"]])],
      ["input() always gives text", "", F.code('age = input("Age? ")   # "18"\nage + 1                # TypeError\nage = int(input("Age? "))\nage + 1                # 19')],
      ["Cutting a string", "s[0] is P; s[2:5] takes positions 2, 3, 4: **tho**.", F.svg(292, 62, [..."Python"].map((c, i) => '<rect x="' + (17 + i * 43) + '" y="4" width="41" height="32" rx="5" class="cm-bx" style="' + (i > 1 && i < 5 ? "" : "fill:var(--surface)") + '"/><text x="' + (37.5 + i * 43) + '" y="25" text-anchor="middle" class="cm-b">' + c + '</text><text x="' + (37.5 + i * 43) + '" y="53" text-anchor="middle" class="cm-mu">' + i + "</text>").join(""), "Indexes of the word Python")],
      ["Collections", "", F.tab(["", "Written", "Changes?"], [["list", "[1, 2]", "yes"], ["tuple", "(1, 2)", "no"], ["dictionary", "{key: value}", "yes"]])],
      ["Logic", "", F.tab(null, [["and", "both true"], ["or", "at least one true"], ["not", "reverses"]])],
      ["Names", "Letters, numbers and _ ; no space, no number first, no reserved word. Capitals count."]
    ] },
    { ch: "algo-4", s: "Files, lists, OOP", t: "Files, libraries and objects", c: [
      ["Files", "", F.flow(["open()", "read / write", "close()"]) + F.tab(null, [['"w"', "**erases**, then writes"], ['"a"', "adds at the end"], ['"r"', "reads"]])],
      ["List methods", "Start: [5, 3, 8]", F.tab(null, [["append(1)", "[5, 3, 8, 1]"], ["insert(0, 9)", "[9, 5, 3, 8]"], ["remove(3)", "[5, 8] (the value)"], ["pop(0)", "[3, 8] (the index)"], ["extend([1, 2])", "[5, 3, 8, 1, 2]"]])],
      ["Function or method?", "", F.vs(["Function", ["len(x)", "max(x), sum(x)", "sorted(x)"]], ["Method", ["x.append(v)", 's.upper()', "after a dot"]])],
      ["random", "", F.code("import random\nrandom.choice(animals)\nrandom.randint(1, 6)   # 6 included\nrandom.shuffle(animals)")],
      ["Class and objects", "One blueprint, as many objects as you want.", F.svg(292, 158, rect(76, 4, 140, 62, 7) + t(146, 21, "class Student", 1) + t(146, 39, "name, grades") + t(146, 56, "average()") + ar(120, 66, 74, 96) + ar(172, 66, 218, 96) + rect(10, 98, 128, 54, 7) + t(74, 116, "student_1", 1) + t(74, 134, "Ben · 11.33") + rect(154, 98, 128, 54, 7) + t(218, 116, "student_2", 1) + t(218, 134, "Lea · 12.33"), "A class and two objects")],
      ["Four words", "", F.tab(null, [["Class", "blueprint"], ["Object", "instance"], ["Attribute", "data"], ["Method", "action"]])]
    ] },
    { ch: "algo-5", s: "Selections", t: "Selections: if, elif, else", c: [
      ["At most one block runs", "The **first** true condition wins.", F.code("if amount < 50:\n    fee = 5\nelif amount < 75:\n    fee = 3\nelse:\n    fee = 0")],
      ["The fee as a graph", "At exactly 50, 50 &lt; 50 is false: the fee is 3.", F.plot({ x: [0, 110], y: [0, 6.4], c: [{ pts: [[0, 5], [50, 5]], k: 1 }, { pts: [[50, 3], [75, 3]], k: 1 }, { pts: [[75, .04], [110, .04]], k: 1 }], p: [[50, 3, ""], [75, 0, ""]], tx: [[50, "50"], [75, "75"]], ty: [[5, "5"], [3, "3"]], xl: "amount", yl: "fee", h: 140 })],
      ["Flow", "", fcs(292, 178, dia(74, 32, 62, 26) + t(74, 36, "cond. 1?") + ar(136, 32, 186, 32) + t(158, 26, "true") + rect(188, 19, 92, 26) + t(234, 36, "if block") + ar(74, 58, 74, 74) + t(94, 70, "false") + dia(74, 100, 62, 26) + t(74, 104, "cond. 2?") + ar(136, 100, 186, 100) + t(158, 94, "true") + rect(188, 87, 92, 26) + t(234, 104, "elif block") + ar(74, 126, 74, 146) + t(94, 140, "false") + rect(28, 148, 92, 26) + t(74, 165, "else block"))],
      ["What counts as false", "False, None, 0, \"\", [], (), {}. But <b>\"0\"</b> is true: it is non-empty text."],
      ["Check before converting", "", F.code("if answer.isdigit():\n    number = int(answer)")],
      ["Traps", "", F.ul(["most restrictive condition first", "two separate **if**: both are tested", "else has no condition", "colon and indentation"])]
    ] },
    { ch: "algo-6", s: "While-loops", t: "While-loops", c: [
      ["Three ingredients", "", F.code("i = 0             # start value\nwhile i < 5:      # condition\n    print(i)\n    i = i + 1     # update")],
      ["The loop", "Zero turns are possible.", fcs(292, 160, rect(8, 4, 70, 26) + t(43, 21, "i = 0") + ar(43, 30, 43, 52) + dia(43, 78, 40, 26) + t(43, 82, "i < 5?".replace("<", "&lt;")) + ar(83, 78, 128, 78) + t(104, 71, "true") + rect(130, 65, 70, 26) + t(165, 82, "print(i)") + ar(200, 78, 218, 78) + rect(220, 65, 68, 26) + t(254, 82, "i + 1") + '<path class="cm-ln" d="M254 65V42H60"/>' + ar(70, 42, 48, 42) + ar(43, 104, 43, 130) + t(64, 122, "false") + rect(8, 132, 70, 26, 13) + t(43, 149, "after"))],
      ["Trace table", "One row per turn (i starts at 0, condition i &lt; 3).", F.tab(["i", "i &lt; 3", "output"], [["0", "true", "0"], ["1", "true", "1"], ["2", "true", "2"], ["3", "false", "stop"]])],
      ["Keywords", "", F.tab(null, [["break", "leaves the loop"], ["continue", "skips this turn"], ["else", "runs if there was no break"]])],
      ["Ask until it is valid", "", F.code('while len(code) != 5:\n    code = input("Code? ")')],
      ["Infinite loop", "No update, no end. With **continue**, update before."]
    ] },
    { ch: "algo-7", s: "For-loops", t: "For-loops", c: [
      ["Once per item", "", F.code('for name in ["Eva", "Tom"]:\n    print(name)')],
      ["range() stops before the end", "", F.svg(292, 116, [["range(4)", [0, 1, 2, 3]], ["range(2, 5)", [2, 3, 4]], ["range(1, 10, 4)", [1, 5, 9]]].map((r, j) => '<text x="0" y="' + (j * 34 + 18) + '" class="cm-b">' + r[0] + "</text>" + Array.from({ length: 11 }, (_, i) => '<circle cx="' + (112 + i * 17) + '" cy="' + (j * 34 + 14) + '" r="' + (r[1].includes(i) ? 7.5 : 2) + '" style="fill:' + (r[1].includes(i) ? "var(--p1)" : "var(--line)") + '"/>').join("")).join("") + Array.from({ length: 11 }, (_, i) => '<text class="cm-mu" text-anchor="middle" x="' + (112 + i * 17) + '" y="108">' + i + "</text>").join(""), "Values given by three calls to range")],
      ["for or while?", "", F.vs(["for", ["number of turns **known**", "for each…"]], ["while", ["number of turns **unknown**", "until, as long as…"]])],
      ["Total and average", "", F.code("total = 0            # before\nfor g in [12, 15, 9]:\n    total = total + g   # inside\nprint(total / 3)     # after → 12.0")],
      ["Nested loops", "3 outer × 4 inner = **12 turns**.", F.svg(292, 92, [0, 1, 2].map(i => '<text x="24" y="' + (i * 29 + 20) + '">i = ' + i + "</text>" + [0, 1, 2, 3].map(j => rect(72 + j * 53, i * 29 + 3, 49, 25, 5) + t(96.5 + j * 53, i * 29 + 20, i + ", " + j)).join("")).join(""), "Grid of 3 by 4 turns")],
      ["Traps", "", F.ul(["total = 0 **inside** the loop resets it", "break before print: not displayed"])]
    ] },
    { ch: "algo-8", s: "Functions", t: "Functions: parameters and return", c: [
      ["A machine", "", F.svg(292, 74, t(34, 25, "2", 1) + t(34, 57, "3", 1) + ar(44, 21, 90, 30) + ar(44, 53, 90, 44) + rect(92, 12, 108, 50, 8) + t(146, 33, "add(a, b)", 1) + t(146, 50, "a + b") + ar(200, 37, 244, 37) + t(262, 41, "5", 1) + t(222, 29, "return"), "add takes 2 and 3 and returns 5")],
      ["Model", "", F.code("def add(a, b):       # header\n    return a + b     # body\n\ntotal = add(2, 3)    # call")],
      ["Words", "", F.tab(null, [["Parameter", "in the definition: a, b"], ["Argument", "in the call: 2, 3"], ["Fruitful", "returns a value"], ["Void", "no return → None"]])],
      ["What happens", "", F.steps(["def: Python remembers the function", "call: it jumps to the function", "the body runs", "return: back to the call"])],
      ["Local and global", "", F.svg(292, 112, '<rect class="cm-bx" style="fill:var(--surface)" x="6" y="4" width="280" height="104" rx="10"/><text x="18" y="23" class="cm-b">Global: the whole program</text>' + rect(58, 38, 176, 58, 8) + t(146, 61, "Local", 1) + t(146, 80, "only inside the function"), "Local scope inside global scope")],
      ["print ≠ return", "print shows a value on the screen; return **gives it back** to the program and ends the function."]
    ] },
    { ch: "algo-9", s: "Bigger programs", t: "Functions in bigger programs", c: [
      ["One task, one function", "", F.tree("Main program", [["ask()", "reads the input"], ["calculate()", "returns the result"], ["save()", "writes in the file"]])],
      ["Method", "", F.flow(["List the tasks", "One function each", "Test alone", "Main program"])],
      ["ASCII", "", F.tab(["Characters", "Numbers"], [["0–9", "48–57"], ["A–Z", "65–90"], ["a–z", "97–122"]])],
      ["chr and ord", "", F.svg(292, 70, rect(20, 20, 70, 34, 7) + t(55, 42, "65", 1) + rect(202, 20, 70, 34, 7) + t(237, 42, '"A"', 1) + ar(92, 28, 200, 28) + ar(200, 47, 92, 47) + t(146, 20, "chr(65)") + t(146, 64, 'ord("A")'), "chr goes from number to character, ord goes back")],
      ["Shuffle a string", "A string cannot change, a list can.", F.flow(["list(s)", "random.shuffle()", '"".join()'])],
      ["Convert a temperature", "F = C × 9/5 + 32", F.plot({ x: [-20, 45], y: [-10, 118], c: [{ f: c => c * 9 / 5 + 32 }], p: [[20, 68, "20 → 68", 1, -58, -8]], tx: [[20, "20"], [40, "40"]], ty: [[68, "68"]], xl: "°C", yl: "°F", h: 155 })],
      ["Traps", "", F.ul(["str() before joining a digit", "shuffle() returns None", '"a" to keep the previous lines'])]
    ] },
    { ch: "algo-10", s: "Write, trace, fix", t: "Write, trace and fix a program", c: [
      ["Words → code", "", F.tab(["In the text", "Structure"], [["if… otherwise", "if / else"], ["for each", "for"], ["until, as long as", "while"], ["ignore", "continue"], ["takes… returns", "def / return"], ["add to the file", 'open(f, "a")']])],
      ["Write on paper", "", F.steps(["Underline inputs, rules, output", "Choose the types", "Choose the structure", "Use the exact names of the text", "Test the limit values: 50, 75…"])],
      ["Predict the output", "", F.ul(["print **before** or **after** the update?", "print **inside** or **outside** the loop?", "last value included?"])],
      ["Same loop, two outputs", "", F.vs(["print, then update", ["i = 1, while i &lt; 5", "→ 1 2 3 4"]], ["update, then print", ["i = 0, while i &lt; 10", "→ 1 to 10"]])],
      ["Hunt for mistakes", "", F.tree("Line by line", [["Names", "import, spelling, quotation marks"], ["Signs", "= or ==, colon, brackets"], ["Structure", "elif without if, while instead of for"], ["Meaning", "wrong number, sign or variable"]])]
    ] }
  ] } });
