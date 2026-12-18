/* Computing Logic (Scratch) : les 3 examens blancs (page #scratch-final).
   - Mock exam 1 : toutes les questions des quiz des chapitres, dans le désordre (lues dans les
     chapitres eux-mêmes, donc toujours à jour), complétées à 50.
   - Mock exams 2 et 3 : 50 questions écrites pour l'examen.
   Mode examen : 2 h, cases à cocher partout, rien n'indique combien de réponses sont justes,
   correction à la fin, ou après chaque question si l'élève active l'interrupteur (préférence « instant »). Une question compte si TOUTES les bonnes réponses, et elles seules, sont cochées.
   L'examen en cours est gardé (clé « run ») : on peut fermer la page et revenir, le chrono continue.
   Écrire une question : Q(chapitre, énoncé, scripts ou 0, [options, * devant les justes], explication). */
(function () {
  "use strict";
  const MIN = 120, NBQ = 50, FID = "final-scratch-v2";
  const CHN = ["", "I. Sprites", "II. Functions", "III. Events", "IV. Values", "V. Conditions", "VI. Loops", "VII. Variables", "VIII. Abstraction", "IX. Building from scratch"];
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- Blocs : "m:move (10) steps" ; (x) = valeur, [x] = menu, {o …} opérateur, {v x} variable, {s x} capteur, {m x} mouvement, {p x} paramètre.
     Bloc en C : ["c:repeat (10)", [blocs], [blocs du else]] ---------- */
  const CAT = { m: "motion", l: "looks", u: "sound", e: "events", c: "control", s: "sensing", o: "operators", v: "variables", p: "myblocks" };
  function txt(s) {
    let i = 0;
    const go = end => {
      let h = "";
      while (i < s.length && s[i] !== end) {
        const c = s[i++];
        if (c === "(") { const j = s.indexOf(")", i); h += `<span class="sb-in">${esc(s.slice(i, j))}</span>`; i = j + 1; }
        else if (c === "[") { const j = s.indexOf("]", i); h += `<span class="sb-dd">${esc(s.slice(i, j))} ▾</span>`; i = j + 1; }
        else if (c === "{") { const k = s[i]; i += 2; const n = go("}"); i++; h += `<span class="${k === "o" ? "sb-op" : "sb-rep"} sb-${CAT[k]}">${n}</span>`; }
        else if (c === "⚑") h += '<span class="sb-flag">⚑</span>';
        else h += esc(c);
      }
      return h;
    };
    return go("");
  }
  const HAT = /^(when |define )/;
  function blk(b) {
    const a = Array.isArray(b), s = a ? b[0] : b, k = CAT[s[0]], t = s.slice(2), one = `<div class="sb sb-${k}${HAT.test(t) ? " sb-hat" : ""}">${txt(t)}</div>`;
    if (!a) return one;
    return `<div class="sb-c sb-${k}">${one}` + b.slice(1).map((l, i) => (i ? `<div class="sb sb-${k} sb-mid">else</div>` : "") + `<div class="sb-inner">${l.map(blk).join("")}</div>`).join("") + `<div class="sb-foot sb-${k}"></div></div>`;
  }
  const code = st => st ? `<div class="sbs">${st.map(l => `<div class="sb-stack">${l.map(blk).join("")}</div>`).join("")}</div>` : "";
  const Q = (ch, q, st, o, e) => ({ ch, q: q + code(st), o: o.map(x => esc(x.replace(/^\*/, ""))), a: o.map((x, i) => x[0] === "*" ? i : -1).filter(i => i >= 0), e: esc(e) });
  const F = "e:when ⚑ clicked";

  /* ---------- 5 questions qui complètent les 45 des quiz dans le Mock exam 1 ---------- */
  const PLUS = [
    Q(2, "What does the sprite do?", [["l:say (Hi!)", "l:say (Bye!) for (2) seconds"]], ["*“Hi!” is replaced at once by “Bye!”", "It says “Hi!” for 2 seconds, then “Bye!”", "It says “Hi!” and never says “Bye!”", "It shows both messages in two bubbles"], "“say” without a duration does not wait for the next block."),
    Q(3, "The left arrow script contains “point in direction (90)”, then “move (10) steps”. What happens when you press the left arrow?", 0, ["*The sprite moves to the right", "The sprite moves to the left", "The sprite does not move at all", "The sprite moves up"], "Direction 90 faces right."),
    Q(4, "What does the sprite say?", [["l:say {o join (Score: ) {o (3) + (4)}}"]], ["*Score: 7", "Score: 34", "Score: 3 + 4", "7"], "The sum is computed first, then joined to the text."),
    Q(6, "How many times does the sprite meow?", [[["c:repeat (3)", [["c:repeat (2)", ["u:play sound [Meow] until done"]]]]]], ["*6", "5", "3", "2"], "3 rounds of 2 rounds: 3 × 2 = 6."),
    Q(7, "What is the value of Lives after the green flag is clicked?", [[F, "v:set [Lives] to (3)", ["c:repeat (2)", ["v:change [Lives] by (-1)"]]]], ["*1", "3", "2", "−2"], "3 − 1 − 1 = 1.")
  ];

  /* ---------- Mock exam 2 ---------- */
  const E2 = [
    Q(1, "Which of the following can be changed with a Looks block?", 0, ["*The costume of the sprite", "*The size of the sprite", "The direction of the sprite", "The position of the sprite"], "Costume and size are Looks. Direction and position are Motion."),
    Q(1, "Where is the sprite after this script?", [["m:go to x: (150) y: (-100)"]], ["In the top left area of the stage", "In the top right area of the stage", "In the bottom left area of the stage", "*In the bottom right area of the stage"], "Positive x = right, negative y = down."),
    Q(1, "A sprite is facing right (direction 90). Which blocks, used alone, make it face left?", 0, ["*point in direction (-90)", "point in direction (180)", "*turn ↻ (180) degrees", "*turn ↺ (180) degrees"], "−90 is left, 180 is down. A half turn from the right also ends on the left, whichever way you turn."),
    Q(1, "Which statements about the backdrop are true?", 0, ["*It belongs to the stage", "It is a sprite that cannot be moved", "*It can change while the project is running", "A project can only have one backdrop"], "The backdrop is the background of the stage, not a sprite, and a project can have several."),
    Q(1, "What is the difference between a costume and a sprite?", 0, ["A costume is a sprite that has no script", "*A costume is one of the looks of a sprite", "A costume is a sprite placed on the backdrop", "There is no difference, they are two names for the same thing"], "One sprite can have several costumes; they all share the scripts of the sprite."),
    Q(1, "A sprite runs the block “hide”. Which statements are true?", 0, ["*Its scripts can still run", "It is deleted from the project", "*It can appear again with “show”", "It goes back to the centre of the stage"], "“hide” only changes the visibility."),
    Q(2, "The sprite starts at x: 0 and faces right. What is its x position after this script?", [["m:move (10) steps", "m:move (20) steps", "m:change x by (-5)"]], ["30", "35", "*25", "−5"], "0 + 10 + 20 − 5 = 25."),
    Q(2, "Which of these blocks wait until they are finished before the next block runs?", 0, ["*say (Hi) for (2) seconds", "start sound [Meow]", "*glide (1) secs to x: (0) y: (0)", "*play sound [Meow] until done"], "“start sound” starts the sound and goes straight to the next block."),
    Q(2, "The user only has time to read “Bye!”. Which changes let the user read “Hi!” first?", [["l:say (Hi!)", "l:say (Bye!) for (2) seconds"]], ["*Put “wait (2) seconds” between the two blocks", "Put “wait (2) seconds” at the end of the script", "*Replace the first block with “say (Hi!) for (2) seconds”", "Replace the second block with “say (Bye!)” without a duration"], "Something must wait between the two messages."),
    Q(2, "In which direction is the last movement of the sprite?", [["m:glide (1) secs to x: (100) y: (0)", "c:wait (1) seconds", "m:glide (1) secs to x: (100) y: (100)"]], ["*Up", "Down", "To the right", "To the left"], "x stays at 100 and y goes from 0 to 100: the sprite goes up."),
    Q(2, "Which statements about functions are true?", 0, ["*A function performs a specific task", "*A function can be made of several blocks", "*A function can be used more than once", "A function can only contain blocks that move a sprite"], "A function is a block, or a combination of blocks, of reusable code for one task."),
    Q(3, "What happens when the user presses the space key once?", [["e:when [space] key pressed", "m:change y by (50)", "c:wait (1) seconds", "m:change y by (-50)"]], ["The sprite goes up and stays there", "*The sprite goes up, then comes back down", "The sprite goes down, then comes back up", "Nothing, because the green flag must be clicked first"], "+50 goes up, −50 brings it back one second later."),
    Q(3, "Which of these blocks can start a script?", 0, ["*when ⚑ clicked", "*when I receive [start]", "wait (1) seconds", "*when this sprite clicked"], "The three hat blocks are events. “wait” only pauses a script that is already running."),
    Q(3, "The left arrow key must move the sprite to the left. What can you put under “when [left arrow] key pressed”?", 0, ["*“change x by (-10)” alone", "“change y by (-10)” alone", "*“point in direction (-90)”, then “move (10) steps”", "“point in direction (90)”, then “move (10) steps”"], "Going left means a smaller x, or direction −90 and then a move."),
    Q(3, "What happens when the green flag is clicked?", [[F, "l:say (Hello!) for (3) seconds"], [F, "m:glide (2) secs to x: (100) y: (0)"]], ["*The sprite moves while it says “Hello!”", "The sprite moves 3 seconds after the click", "The sprite says “Hello!” but does not move", "Only the first script that was created runs"], "Two scripts with the same event start at the same time."),
    Q(3, "When you press the left arrow, the sprite moves left but it is upside down. What explains this?", [["e:when [left arrow] key pressed", "m:point in direction (-90)", "m:move (10) steps"]], ["*The rotation style is “all around”", "The rotation style is “left-right”", "The rotation style is “don’t rotate”", "The direction should be 90 instead of −90"], "With “all around”, the costume really turns. “left-right” only flips it."),
    Q(3, "How many times must the green flag be clicked before this script can work?", [["e:when [a] key pressed", "l:next costume"]], ["*0 times", "Once", "Twice", "Once for each press of the key"], "The key is the event: the green flag plays no role here."),
    Q(4, "What does the sprite say?", [["l:say {o join (20) (5)}"]], ["25", "*205", "100", "20 + 5"], "join sticks the two values together as text."),
    Q(4, "What does the sprite say?", [["l:say {o {o (2) + (3)} * (4)}"]], ["14", "24", "*20", "234"], "The inner block is computed first: 2 + 3 = 5, then 5 × 4 = 20."),
    Q(4, "The user types Lea. What does the sprite say?", [["s:ask (What’s your name?) and wait", "l:say {o join (Hello ) {s answer}}"]], ["Hello answer", "*Hello Lea", "Lea", "Hello What’s your name?"], "“answer” is replaced by what the user typed."),
    Q(4, "The user types 5. What does the sprite say?", [["s:ask (Pick a number) and wait", "l:say {o join {s answer} {s answer}} for (2) seconds", "l:say {o {s answer} + {s answer}} for (2) seconds"]], ["10, then 55", "*55, then 10", "10, then 10", "55, then 55"], "join gives the text 55, + gives the sum 10."),
    Q(4, "Which of these blocks give the value 12?", 0, ["*(10) + (2)", "*join (1) (2)", "join (10) (2)", "*(6) * (2)"], "join (10) (2) gives 102."),
    Q(4, "The user types 18, then Lille. What is in “answer” at the end?", [["s:ask (How old are you?) and wait", "s:ask (Where do you live?) and wait"]], ["18", "*Lille", "18Lille", "18 and Lille, in a list"], "“answer” only keeps the last thing typed. To keep both, store the first one in a variable."),
    Q(5, "What does the sprite say when the green flag is clicked?", [[F, ["c:if {o (8) < (5)} then", ["l:say (A) for (2) seconds"]], "l:say (B) for (2) seconds"]], ["Only “A”", "*Only “B”", "“A”, then “B”", "Nothing"], "8 < 5 is false, so the inside is skipped. The block below the “if” still runs."),
    Q(5, "The user types 10. What does the sprite say?", [["s:ask (Pick a number) and wait", ["c:if {o {s answer} > (10)} then", ["l:say (Big)"], ["l:say (Small)"]]]], ["Big, because 10 is a big number", "*Small, because 10 > 10 is false", "Nothing, because 10 is exactly the limit", "Big, then Small, because both branches run"], "10 is not greater than 10: the “else” branch runs."),
    Q(5, "The user types 15. What does the sprite say?", [["s:ask (Pick a number) and wait", ["c:if {o {s answer} > (10)} then", [["c:if {o {s answer} > (20)} then", ["l:say (High)"], ["l:say (Medium)"]]], ["l:say (Low)"]]]], ["High", "*Medium", "Low", "Medium, then Low"], "15 > 10 is true, then 15 > 20 is false: “Medium”."),
    Q(5, "Which of these blocks can be placed in the condition slot of an “if” block?", 0, ["*touching [edge] ?", "x position", "*(x position) > (50)", "*key [space] pressed?"], "A condition must be true or false. “x position” is a number."),
    Q(5, "The flag is clicked when the sprite is at x: 0. Later, the sprite is moved to x: 200 and says nothing. Why?", [[F, ["c:if {o {m x position} > (100)} then", ["l:say (Far!)"]]]], ["*The condition was checked only once", "The condition is false when x is 200", "The sprite must be exactly at x: 100", "The “if” block is missing an “else”"], "The script ended just after the click. A “forever” loop would keep checking."),
    Q(5, "Which statements about “if … then … else” are true?", 0, ["*One of the two branches runs", "The two branches run one after the other", "*The “else” branch runs when the condition is false", "The “else” branch runs when the condition is true"], "Exactly one branch runs each time the block is reached."),
    Q(6, "The sprite starts at x: −50 and faces right. What is its x position at the end?", [[["c:repeat (5)", ["m:move (20) steps"]]]], ["100", "*50", "150", "−30"], "5 × 20 = 100 steps, and −50 + 100 = 50."),
    Q(6, "How many times does “next costume” run?", [[["c:repeat (4)", ["l:next costume", ["c:repeat (2)", ["l:next costume"]]]]]], ["6", "8", "*12", "16"], "Each of the 4 rounds runs it 1 + 2 = 3 times: 4 × 3 = 12."),
    Q(6, "Which of these loops can end without anyone stopping the project?", 0, ["*repeat (10)", "*repeat (1000)", "forever", "*repeat until ‹touching [edge] ?›"], "Only “forever” never ends on its own. 1000 rounds is a lot, but it is finite."),
    Q(6, "The sprite is at x: 150 when this script starts. What happens?", [[["c:repeat until {o {m x position} > (100)}", ["m:move (10) steps"]]]], ["*The sprite does not move", "The sprite moves 10 steps once", "The sprite moves until it reaches the edge", "The sprite goes back to x: 100"], "The condition is checked before each round, and it is already true."),
    Q(6, "Why is it impossible to attach a block under a “forever” loop?", 0, ["*Because the loop never ends", "Because the loop runs too fast", "Because the loop has no condition", "Because the loop only accepts one block"], "The script would never reach the next block."),
    Q(6, "The size of the sprite is 100 %. What is its size after this script?", [[["c:repeat (10)", ["l:change size by (10)"]]]], ["110 %", "*200 %", "1000 %", "100 %"], "10 rounds × 10 = +100, so 200 %."),
    Q(7, "What is the value of Score at the end?", [[F, "v:set [Score] to (10)", "v:change [Score] by (5)", "v:set [Score] to (3)", "v:change [Score] by (4)"]], ["22", "19", "*7", "4"], "“set” replaces everything that came before: 3 + 4 = 7."),
    Q(7, "The flag is clicked, then the sprite is clicked 4 times. What is the value of Lives?", [[F, "v:set [Lives] to (5)"], ["e:when this sprite clicked", "v:change [Lives] by (-1)"]], ["*1", "4", "5", "9"], "5 − 4 = 1."),
    Q(7, "A game ends with Score at 30. No block uses “set [Score]”. The player clicks the green flag again. What is the value of Score?", 0, ["0", "*30", "60", "It is empty"], "A variable keeps its value until a block changes it."),
    Q(7, "The value of Score is 8. Which blocks, used alone, bring it to 10?", 0, ["*change [Score] by (2)", "change [Score] by (10)", "set [Score] to (2)", "*set [Score] to (10)"], "“change” adds to the value, “set” replaces it."),
    Q(7, "How many steps does the sprite move in total?", [[F, "v:set [Speed] to (5)", ["c:repeat (3)", ["m:move {v Speed} steps", "v:change [Speed] by (5)"]]]], ["15", "20", "*30", "45"], "5 + 10 + 15 = 30: the speed grows at each round."),
    Q(7, "What can a variable store?", 0, ["*A number", "*A word", "*What the user typed", "A sprite with all its scripts"], "Variables store numbers or text, and “answer” is one or the other."),
    Q(8, "The flag is clicked once. How many times does the sprite go up?", [["p:define Jump", "m:change y by (50)", "c:wait (1) seconds", "m:change y by (-50)"], [F, "p:Jump", "p:Jump"]], ["Once", "*Twice", "Never", "Four times"], "The block is called twice, and each call goes up once."),
    Q(8, "How many steps does the sprite move in total?", [["p:define Square {p size}", ["c:repeat (4)", ["m:move {p size} steps", "m:turn ↻ (90) degrees"]]], [F, "p:Square (50)"]], ["50", "90", "*200", "360"], "The parameter size is 50, and the loop runs 4 times: 4 × 50 = 200."),
    Q(8, "When do the blocks under “define” run?", 0, ["*When a running script calls the block", "When the green flag is clicked, in all cases", "When the block is created in My Blocks", "When the sprite is clicked, in all cases"], "Defining a block does not run it."),
    Q(8, "Which statements about My Blocks are true?", 0, ["*They can have a parameter", "*They can contain a loop", "*They can be called several times", "They run faster than the other blocks"], "They make the code cleaner and easier to update, not faster."),
    Q(8, "The sprite must jump 50 with one key and 100 with another. What is the cleanest solution?", 0, ["*One “Jump” block with a parameter for the height", "Two “Jump” blocks with the same content copied by hand", "One “Jump” block without a parameter, called with both keys", "No custom block, and all the details repeated under each key"], "The parameter changes the version, and the code stays in one place."),
    Q(9, "One sprite runs “broadcast [start]”. Three sprites have “when I receive [start]” and one sprite has “when I receive [stop]”. How many sprites react?", 0, ["0", "1", "*3", "4"], "Every script waiting for that message runs, and only those."),
    Q(9, "How many copies of the sprite exist at the end, with the original?", [[F, ["c:repeat (5)", ["c:create clone of [myself]"]]]], ["5", "*6", "1", "10"], "5 clones + the original."),
    Q(9, "What should a game do when the green flag is clicked?", 0, ["*Set the score to 0", "*Put the sprites at their starting position", "Broadcast the “game over” message", "Create one variable for each point"], "Variables and positions keep their last value, so they must be reset."),
    Q(9, "Which script does a clone run when it is created?", 0, ["The one under “when ⚑ clicked”", "*The one under “when I start as a clone”", "The one under “create clone of [myself]”", "The one under “delete this clone”"], "“when I start as a clone” is the event of each new clone.")
  ];

  /* ---------- Mock exam 3 ---------- */
  const E3 = [
    Q(1, "Which statement describes a sprite?", 0, ["*An object on the stage that follows scripts", "A picture used as the background of the stage", "A block that starts a script when it is clicked", "A set of sounds that the project can play"], "A sprite is an object that can be programmed."),
    Q(1, "Where does the sprite end?", [["m:go to x: (0) y: (0)", "m:glide (1) secs to x: (0) y: (-150)"]], ["At the top, in the centre", "*At the bottom, in the centre", "On the left, at mid-height", "On the right, at mid-height"], "x stays at 0 and y becomes negative: the sprite goes down."),
    Q(1, "What can be different between two sprites of the same project?", 0, ["*Their size", "*Their direction", "*Their scripts", "The backdrop behind them"], "Each sprite has its own properties and scripts. The backdrop belongs to the stage."),
    Q(1, "What is the size of the sprite at the end?", [["l:set size to (50) %", "l:change size by (50)"]], ["50 %", "75 %", "*100 %", "150 %"], "“set” puts it at 50, “change” adds 50."),
    Q(1, "Which blocks can show the sprite walking by changing its image?", 0, ["*next costume", "next backdrop", "*switch costume to [costume2]", "start sound [Footsteps]"], "An animation switches between the costumes of the sprite."),
    Q(1, "Which of these points are on the stage?", 0, ["*x: 200, y: 100", "x: 0, y: 250", "*x: −240, y: 0", "x: 300, y: 50"], "x goes from −240 to 240, y from −180 to 180."),
    Q(2, "The sprite starts at x: 0, y: 0 and faces right. Where is it at the end?", [["m:move (50) steps", "m:turn ↻ (90) degrees", "m:move (50) steps"]], ["x: 100, y: 0", "x: 50, y: 50", "*x: 50, y: −50", "x: 0, y: −100"], "After a clockwise quarter turn from the right, the sprite faces down."),
    Q(2, "When does the message appear?", [["u:start sound [Meow]", "l:say (Hi!) for (2) seconds"]], ["*As soon as the sound starts", "When the sound has finished", "2 seconds after the sound starts", "Only when the sound is turned off"], "“start sound” does not wait for the end of the sound."),
    Q(2, "About how long does this script take?", [["l:say (Ready?) for (2) seconds", "c:wait (1) seconds", "m:glide (3) secs to x: (0) y: (0)"]], ["2 seconds", "3 seconds", "5 seconds", "*6 seconds"], "Each of the three blocks waits for its own duration: 2 + 1 + 3 = 6."),
    Q(2, "The sprite is at x: −100. The user clicks this script and sees no movement. Why?", [["m:move (50) steps", "m:go to x: (-100) y: (0)"]], ["*No block waits between the two movements", "The “go to” block runs before the “move” block", "The “move” block does not work outside a loop", "The two blocks cannot be in the same script"], "The sprite moves and comes back at once, too fast to be seen."),
    Q(2, "Which statements about a stack of blocks are true?", 0, ["*It runs from top to bottom", "*Changing the order can change the result", "All its blocks start at the same time", "Its longest block always runs first"], "A stack is a sequence: the order of the blocks is the order of the actions."),
    Q(3, "The user holds down the up arrow key. What happens?", [["e:when [up arrow] key pressed", "m:change y by (5)"]], ["*The sprite goes up several times", "The sprite goes up 5 steps and stops", "The sprite goes up until the green flag is clicked", "The sprite does not move until the key is released"], "The script runs again and again while the key is held down."),
    Q(3, "Which statements are true?", [["e:when [right arrow] key pressed", "m:point in direction (90)", "m:move (10) steps"], ["e:when [left arrow] key pressed", "m:point in direction (-90)", "m:move (10) steps"], ["e:when [up arrow] key pressed", "m:change y by (-10)"], ["e:when [down arrow] key pressed", "m:change y by (-10)"]], ["*The up arrow moves the sprite down", "*The left arrow moves the sprite left", "*The down arrow moves the sprite down", "The right arrow moves the sprite left"], "Only the up arrow is wrong: it needs “change y by (10)”."),
    Q(3, "What happens when you click on the sprite?", [["e:when this sprite clicked", "l:say (Ouch!) for (1) seconds"], [F, "m:move (10) steps"]], ["*It says “Ouch!”", "It moves 10 steps", "It says “Ouch!” and moves 10 steps", "Nothing happens"], "Each script waits for its own event."),
    Q(3, "Which of these can start a script in Scratch?", 0, ["*Pressing a key", "*Clicking on a sprite", "*Receiving a message", "Renaming a sprite"], "They match “when key pressed”, “when this sprite clicked” and “when I receive”."),
    Q(3, "A cat and a dog both have a script under “when ⚑ clicked”. What happens when the flag is clicked?", 0, ["*Both scripts start together", "The dog waits until the cat has finished", "Only the sprite selected in the list reacts", "The first click is for the cat, the second for the dog"], "One event can start several scripts, in several sprites."),
    Q(3, "What happens when you press the left arrow key?", [["e:when [left arrow] key pressed", "m:set rotation style [don’t rotate]", "m:point in direction (-90)", "m:move (10) steps"]], ["The sprite does not move", "*The sprite moves left and its image does not change", "The sprite moves left and its image is upside down", "The sprite moves right and its image does not change"], "“don’t rotate” only fixes the image: the direction is still −90."),
    Q(4, "What does the sprite say?", [["l:say {o join (Level ) {o (1) + (1)}}"]], ["*Level 2", "Level 11", "Level 1 + 1", "Level"], "The sum is computed first, then joined to the text."),
    Q(4, "What does the sprite say?", [["l:say {o (10) - {o (2) * (3)}}"]], ["24", "*4", "16", "10 - 6"], "The inner block comes first: 2 × 3 = 6, then 10 − 6 = 4."),
    Q(4, "The user types the word two. How far does the sprite move?", [["s:ask (How many steps?) and wait", "m:move {s answer} steps"]], ["2 steps, because Scratch understands the word", "*0 steps, because the word is not a number", "3 steps, because the word has three letters", "10 steps, because it is the default value"], "Text that is not a number counts as 0 in a number slot."),
    Q(4, "The user types 7. What does the sprite say?", [["s:ask (How old are you?) and wait", "l:say {o join {o {s answer} + (1)} ( years)}"]], ["71 years", "*8 years", "7 years", "7 + 1 years"], "7 + 1 is computed first, then joined to “ years”."),
    Q(4, "Which statements about the “answer” block are true?", 0, ["*It keeps the last thing typed", "It keeps all the answers in order", "*It can be used in a calculation", "*It can be used in a “join” block"], "A new question replaces the previous answer."),
    Q(4, "Which of these blocks give 100?", 0, ["*(50) + (50)", "join (50) (50)", "*join (10) (0)", "*(200) / (2)"], "join (50) (50) gives 5050."),
    Q(5, "The sprite is at x: 0. What does it say?", [[["c:if {o {m x position} < (0)} then", ["l:say (Left)"], ["l:say (Right)"]]]], ["“Left”, because 0 is in the middle of the stage", "*“Right”, because 0 is not smaller than 0", "Nothing, because 0 is neither left nor right", "Both, because 0 is the limit between the two"], "0 < 0 is false, so the “else” branch runs."),
    Q(5, "The user types 30. What does the sprite say?", [["s:ask (Pick a number) and wait", ["c:if {o {s answer} > (10)} then", ["l:say (A) for (1) seconds"]], ["c:if {o {s answer} > (20)} then", ["l:say (B) for (1) seconds"]]]], ["Only “A”", "Only “B”", "*“A”, then “B”", "Nothing"], "These are two separate “if” blocks: both are checked, and both are true."),
    Q(5, "The user types 30. What does the sprite say?", [["s:ask (Pick a number) and wait", ["c:if {o {s answer} > (10)} then", ["l:say (A) for (1) seconds"], [["c:if {o {s answer} > (20)} then", ["l:say (B) for (1) seconds"]]]]]], ["*Only “A”", "Only “B”", "“A”, then “B”", "Nothing"], "The second “if” is in the “else” branch, and the first condition is already true."),
    Q(5, "The value of Score is 10. Which conditions are true?", 0, ["*Score = 10", "Score > 10", "*Score > 9", "*Score < 11"], "10 is not greater than itself."),
    Q(5, "The sprite should say “Ouch!” each time it touches the edge, but it stays silent. Which change solves the problem?", [[F, ["c:if {s touching [edge] ?} then", ["l:say (Ouch!) for (1) seconds"]]]], ["*Put the “if” inside a “forever” loop", "Put the “if” inside a “repeat (1)” loop", "Add an “else” branch to the “if” block", "Add a second “when ⚑ clicked” block"], "Here the condition is checked only once, just after the click."),
    Q(5, "The condition of an “if … then” block is false. What happens?", 0, ["*The script goes on below the “if”", "The script stops at the “if”", "The script waits until it becomes true", "The blocks inside the “if” run once"], "Only the inside is skipped."),
    Q(6, "Where is the sprite at the end?", [[["c:repeat (4)", ["m:move (50) steps", "m:turn ↻ (90) degrees"]]]], ["*At its starting point", "200 steps to the right", "50 steps to the right", "50 steps lower"], "It draws a square and comes back."),
    Q(6, "The sprite starts at x: 0 and faces right. How many times does “move” run?", [[["c:repeat until {o {m x position} > (20)}", ["m:move (10) steps"]]]], ["1", "2", "*3", "20"], "At x: 20 the condition is still false, so there is one more round. The loop stops at x: 30."),
    Q(6, "Which statements about loops are true?", 0, ["*A loop can contain another loop", "*“repeat until” stops when its condition is true", "“forever” stops after its last block", "“repeat (0)” runs its blocks once"], "“forever” starts again after its last block, and “repeat (0)” does nothing."),
    Q(6, "What does the sprite say?", [[["c:repeat (4)", ["l:say (Hi) for (1) seconds"]], "l:say (Bye) for (1) seconds"]], ["“Hi” and “Bye”, four times each", "*“Hi” four times, then “Bye” once", "“Hi” once, then “Bye” four times", "“Hi” four times, and never “Bye”"], "“Bye” is under the loop, not inside it."),
    Q(6, "What does the sprite do?", [[F, ["c:forever", ["m:move (10) steps", "m:if on edge, bounce"]]]], ["*It keeps moving and turns back at the edge", "It moves to the edge and stops there", "It moves 10 steps and bounces only once", "It leaves the stage and comes back on the other side"], "“forever” repeats the move and the bounce until the project stops."),
    Q(6, "The sprite faces right. Which scripts move it as far as “repeat (6)” with “move (10) steps” inside?", 0, ["*“repeat (3)” with “move (20) steps” inside", "“repeat (10)” with “move (10) steps” inside", "*“repeat (2)” with “move (30) steps” inside", "*“move (60) steps” alone"], "6 × 10 = 60 steps, like 3 × 20, 2 × 30 or 60."),
    Q(7, "What are the values at the end?", [["v:set [A] to (5)", "v:set [B] to {v A}", "v:change [A] by (1)"]], ["*A is 6 and B is 5", "A is 6 and B is 6", "A is 5 and B is 5", "A is 5 and B is 6"], "B copies the value of A at that moment. It does not follow A afterwards."),
    Q(7, "Which statements are true?", [[F, "v:set [Score] to (0)", ["c:forever", [["c:if {s touching [Apple] ?} then", ["v:change [Score] by (1)", "m:go to [random position]"]]]]]], ["*Score goes up when the sprite touches the apple", "Score goes up at each round of the loop", "*Score goes back to 0 at each new game", "Score stops when it reaches 10"], "The condition controls the point, and “set” resets the score at the start."),
    Q(7, "What is the value of Count at the end?", [["v:set [Count] to (1)", ["c:repeat (4)", ["v:change [Count] by (2)"]]]], ["3", "8", "*9", "12"], "1 + 4 × 2 = 9."),
    Q(7, "Each game must start with 3 lives. Where do you put “set [Lives] to (3)”?", 0, ["*Under “when ⚑ clicked”", "Inside the “forever” loop of the game", "Under “when this sprite clicked”", "Under “when I receive [game over]”"], "In the loop, the lives would go back to 3 all the time."),
    Q(7, "What is the size of the sprite at the end?", [["v:set [Score] to (80)", "l:set size to {v Score} %", "v:change [Score] by (40)"]], ["40 %", "*80 %", "100 %", "120 %"], "The size was set when Score was 80. Changing Score later does not change the size."),
    Q(7, "Which statements about “set” and “change” are true?", 0, ["*“set” replaces the value", "*“change” adds to the value", "“set” only works with 0", "“change” cannot make a value smaller"], "“change” with a negative number makes the value smaller."),
    Q(8, "What does the sprite say?", [["p:define Greet {p name}", "l:say {o join (Hello ) {p name}} for (2) seconds"], [F, "p:Greet (Tom)", "p:Greet (Ana)"]], ["“Hello name”, two times", "*“Hello Tom”, then “Hello Ana”", "“Hello Ana” only", "“Hello TomAna”"], "Each call gives its own value to the parameter."),
    Q(8, "The value of Score is 5. The user presses the r key. What is the value of Score?", [["p:define Reset", "m:go to x: (0) y: (0)", "v:set [Score] to (0)"], ["e:when [r] key pressed", "p:Reset"]], ["*0", "5", "10", "It is empty"], "The key calls “Reset”, which sets Score to 0."),
    Q(8, "What do you gain with one custom block in place of the same blocks copied in many scripts?", 0, ["*The scripts are shorter to read", "*There is only one place to correct", "The sprite moves faster", "The events are no longer needed"], "That is the aim of abstraction. The block must still be called, after an event."),
    Q(8, "You replace “move (10) steps” with “move (20) steps” under “define Walk”. What changes?", 0, ["*Every script that calls “Walk”", "Only the first script that calls “Walk”", "Only the scripts that you create afterwards", "Nothing, until you create the block again"], "The definition is shared by all the calls."),
    Q(8, "Which situation is an example of abstraction?", 0, ["*You call “Jump” without rewriting its details", "You write each step of the jump in every script", "You add a second costume to show the jump better", "You put the jump in a loop so that it never stops"], "Abstraction hides the details inside a single block."),
    Q(9, "When does the backdrop change?", [[F, ["c:forever", [["c:if {s touching [Ghost] ?} then", ["e:broadcast [lose]"]]]]], ["e:when I receive [lose]", "l:switch backdrop to [Game over]"]], ["When the green flag is clicked", "*When the player touches the ghost", "When the player clicks the ghost", "When the “forever” loop ends"], "The touch sends the message, and the message starts the second script."),
    Q(9, "A script runs “broadcast [go]”, but no script has “when I receive [go]”. What happens?", 0, ["*Nothing reacts and the script goes on", "The project stops with an error message", "All the scripts of the project start", "The script waits until a sprite replies"], "The message is sent, but nobody is listening."),
    Q(9, "What happens to each clone?", [["c:when I start as a clone", "m:glide (2) secs to x: (0) y: (-150)", "c:delete this clone"]], ["*It moves, then disappears", "It moves, then stays at the bottom", "It moves, then becomes the original sprite", "It disappears before it moves"], "The blocks run in order, and the original sprite is not affected."),
    Q(9, "Your game has ten identical enemies, a number of points, and all the sprites must stop at the end. Which tools are suitable?", 0, ["*Clones for the enemies", "*A variable for the points", "*A broadcast for the end of the game", "A backdrop for each enemy"], "One tool for each need: copies, a value that changes, a message to everyone.")
  ];

  /* ---------- Examen 1 : les quiz des chapitres ---------- */
  function quizzes() {
    const out = [];
    for (let n = 1; n <= 9; n++) (CH["scratch-" + n]().qcmSeries || []).forEach(s => s.q.forEach(q => out.push({
      ch: n, o: q.o, a: [].concat(q.a),
      q: q.q.replace(/\s*\(multiple answers[^)]*\)/i, ""),                       // rien ne doit annoncer plusieurs réponses
      e: (q.e || "").replace(/^Only option A describes/, "Only this answer describes")
    })));
    return out.concat(PLUS);
  }
  const EX = [
    { name: "Mock exam 1", key: "best", desc: "The 45 questions of the 9 weekly quizzes, plus 5 others, in random order", q: quizzes },
    { name: "Mock exam 2", key: "best1", desc: "New questions on the 9 chapters", q: () => E2 },
    { name: "Mock exam 3", key: "best2", desc: "New questions on the 9 chapters", q: () => E3 }
  ];

  const CSS = `
.sx-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:16px 0}
.sx-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:6px}
.sx-card b{font-family:var(--f-display);font-size:21px}.sx-card p{margin:0;color:var(--muted);font-size:14.5px;flex:1}.sx-card small{font-size:13.5px;color:var(--muted)}
.sx-card .btn{margin-top:8px;min-height:44px}
.sx-rules{margin:0;padding-left:20px;color:var(--ink);font-size:15px}.sx-rules li{margin:4px 0}
.sx{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:clamp(14px,3vw,26px)}
.sx-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px;color:var(--muted);margin-bottom:12px}
.sx-time{margin-left:auto;font-family:var(--f-mono);font-weight:600;font-size:17px;color:var(--ink);font-variant-numeric:tabular-nums}.sx-time.low{color:var(--bad,#B3261E)}
.sx .opt .l{border-radius:6px}.sx .opt.sel .l{background:var(--accent);color:var(--accent-ink,#fff);border-color:var(--accent)}
.sx-nav{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.sx-nav .btn{min-height:44px}.sx-nav .sp{flex:1}
.sx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line)}
.sx-grid button{min-height:40px;border:1px solid var(--line);border-radius:8px;background:none;color:var(--muted);font:500 14px/1 var(--f-mono);cursor:pointer;position:relative;padding:0}
.sx-grid .an{background:var(--accent-soft);color:var(--ink);border-color:var(--accent)}.sx-grid .cu{outline:2px solid var(--accent);outline-offset:1px}
.sx-grid .fl:after{content:"";position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:50%;background:#C98A00}
.sx-key{font-size:13px;color:var(--muted);margin:10px 0 0}
.sx-ask{border:1px solid var(--accent);border-radius:10px;padding:14px;margin-top:14px}.sx-ask p{margin:0 0 10px}
.sx-big{font-family:var(--f-display);font-size:52px;font-weight:700;line-height:1}
.sx-ch{display:grid;gap:7px;margin:18px 0}.sx-ch div{display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr) 48px;gap:10px;align-items:center;font-size:14.5px}.sx-ch i{display:block;height:8px;border-radius:9px;background:var(--line);overflow:hidden}.sx-ch i u{display:block;height:100%;background:var(--accent)}.sx-ch span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.sx-r{border-top:1px solid var(--line);padding:18px 0}.sx-r .q-text{font-size:19px;margin:4px 0 10px}.sx-r .hd{font-size:13.5px;color:var(--muted)}.sx-r .hd b.ok{color:var(--ok,#23704A)}.sx-r .hd b.ko{color:var(--bad,#B3261E)}
.sx-o{list-style:none;margin:0;padding:0;display:grid;gap:5px}.sx-o li{border:1px solid var(--line);border-radius:8px;padding:8px 11px;font-size:15px;display:flex;gap:10px;justify-content:space-between;align-items:baseline}
.sx-o li.g{border-color:#3E9A6A;background:color-mix(in srgb,#3E9A6A 12%,transparent)}.sx-o li.w{border-color:#C9483F;background:color-mix(in srgb,#C9483F 11%,transparent)}.sx-o em{font-style:normal;font-size:12.5px;color:var(--muted);flex:none}
.sx-r .ex{margin:9px 0 0;font-size:15px;color:var(--muted)}
.sx-sw{display:flex;align-items:center;gap:12px;width:100%;min-height:44px;background:none;border:0;padding:6px 0;margin:10px 0 0;color:var(--ink);font:inherit;font-size:15.5px;font-weight:500;text-align:left;cursor:pointer}
.sx-sw i{flex:none;width:44px;height:26px;border-radius:99px;background:var(--muted);position:relative;transition:background .2s}.sx-sw i:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}
.sx-sw[aria-checked=true] i{background:var(--accent)}.sx-sw[aria-checked=true] i:after{transform:translateX(18px)}.sx-sw:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:8px}
.sx .sx-top+.sx-sw{margin:-4px 0 12px;font-size:14px}
.sx-grid .ok{background:color-mix(in srgb,#3E9A6A 18%,transparent);border-color:#3E9A6A;color:var(--ink)}.sx-grid .ko{background:color-mix(in srgb,#C9483F 16%,transparent);border-color:#C9483F;color:var(--ink)}
.sx-fb{border-radius:10px;border:1px solid #C9483F;background:color-mix(in srgb,#C9483F 9%,transparent);padding:12px 14px;margin-top:14px;font-size:15.5px}.sx-fb.ok{border-color:#3E9A6A;background:color-mix(in srgb,#3E9A6A 10%,transparent)}.sx-fb p{margin:4px 0 0}
@media(max-width:520px){.sx-ch div{grid-template-columns:minmax(0,130px) minmax(0,1fr) 40px;font-size:13.5px}.sx-nav .btn{flex:1 1 40%}.sx-nav .sp{display:none}}`;

  function render(p, { shuffle, store }) {
    if (!document.getElementById("sx-css")) { const s = document.createElement("style"); s.id = "sx-css"; s.textContent = CSS; document.head.appendChild(s); }
    p.innerHTML = '<div class="sx-zone"></div>';
    const Z = p.firstChild; let R = null, qs = null, tick = null;
    const save = () => store.set("run", R);
    /* R.v = questions déjà corrigées (verrouillées) quand « Show the answer after each question » est activé */
    const inst = () => store.get("instant", false) === true;
    const sw = () => `<button type="button" class="sx-sw" role="switch" aria-checked="${inst()}"><i></i><span>Show the answer after each question</span></button>`;
    const bindSw = fn => { Z.querySelector(".sx-sw").onclick = e => { store.set("instant", !inst()); e.currentTarget.setAttribute("aria-checked", inst()); fn && fn(); }; };
    const opts = (q, s, ord) => `<ul class="sx-o">${ord.map(k => { const g = q.a.includes(k), m = s.includes(k); return `<li class="${g ? "g" : m ? "w" : ""}"><span>${q.o[k]}</span><em>${g ? (m ? "Correct, ticked" : "Correct, not ticked") : m ? "Wrong, ticked" : ""}</em></li>`; }).join("")}</ul>`;
    const left = () => Math.max(0, Math.round((R.end - Date.now()) / 1000));
    const clock = s => Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    const dur = s => s >= 3600 ? Math.floor(s / 3600) + " h " + String(Math.floor(s / 60) % 60).padStart(2, "0") + " min" : Math.max(1, Math.round(s / 60)) + " min";
    const top = () => { const y = Z.getBoundingClientRect().top; if (y < 0) window.scrollBy(0, y - 90); };
    const good = (q, s) => s.length === q.a.length && q.a.every(k => s.includes(k));

    function home() {
      clearInterval(tick); R = store.get("run", null); if (R && (!EX[R.x] || EX[R.x].q().length !== R.o.length)) R = null;
      if (R && left() === 0) { qs = EX[R.x].q(); return finish(true); }
      Z.innerHTML = `<ul class="sx-rules"><li><b>${NBQ} questions in 2 hours.</b> The clock keeps running if you close the page, and your answers are kept.</li><li>A question can have <b>one or several correct answers</b>. Nothing tells you which case it is.</li><li>You get the point only if you tick all the correct answers and no wrong one.</li><li>The answers are shown at the end, or after each question if you turn this on:</li></ul>${sw()}
<div class="sx-list">${EX.map((x, i) => { const b = store.get(x.key, null), on = R && R.x === i; return `<div class="sx-card"><b>${x.name}</b><p>${x.desc}</p><small>${on ? "In progress: " + R.s.filter(s => s.length).length + " / " + NBQ + " answered" : b === null ? "Not done yet" : "Best score: " + b + " / " + NBQ}</small><button type="button" class="btn${!R || on ? " pri" : ""}" data-x="${i}">${on ? "Continue" : "Start"}</button></div>`; }).join("")}</div><div class="sx-msg"></div>`;
      bindSw();
      Z.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
        const x = +b.dataset.x; if (R && R.x === x) { qs = EX[x].q(); return run(); }
        if (R) return ask(Z.querySelector(".sx-msg"), `${EX[R.x].name} is in progress. Starting ${EX[x].name} erases its answers.`, "Start " + EX[x].name, () => begin(x));
        begin(x);
      });
    }
    function ask(box, text, yes, fn) { box.innerHTML = `<div class="sx-ask" role="alert"><p>${text}</p><div class="sx-nav" style="margin:0"><button type="button" class="btn pri" data-y>${yes}</button><button type="button" class="btn" data-n>Cancel</button></div></div>`; box.querySelector("[data-y]").onclick = fn; box.querySelector("[data-n]").onclick = () => { box.innerHTML = ""; }; box.querySelector("[data-y]").focus(); }
    function begin(x) {
      qs = EX[x].q(); const last = t => /^None of the above/.test(t);
      R = { x, i: 0, end: Date.now() + MIN * 60000, o: shuffle(qs.map((_, k) => k)), p: qs.map(q => { const k = shuffle(q.o.map((_, j) => j)); return k.filter(j => !last(q.o[j])).concat(k.filter(j => last(q.o[j]))); }), s: qs.map(() => []), f: [], v: [] };
      save(); run();
    }
    function run() {
      clearInterval(tick); draw();
      tick = setInterval(() => { if (!Z.isConnected) return clearInterval(tick); const s = left(), t = Z.querySelector(".sx-time"); if (t) { t.textContent = clock(s); t.classList.toggle("low", s < 600); } if (!s) finish(true); }, 1000);
    }
    /* R.o = ordre des questions ; R.p[q] = ordre des options ; R.s[q] = options cochées (numéros d'origine) */
    function draw() {
      R.v = R.v || []; const n = R.o[R.i], q = qs[n], sel = R.s[n], done = R.v.includes(n), right = good(q, sel), fl = R.f.includes(n), s = left();
      Z.innerHTML = `<div class="sx"><div class="sx-top"><span>${EX[R.x].name} · question ${R.i + 1} / ${qs.length}</span><span class="sx-time${s < 600 ? " low" : ""}" role="timer" aria-label="Time left">${clock(s)}</span></div>${sw()}
<div class="q-text">${q.q}</div>${done ? opts(q, sel, R.p[n]) + `<div class="sx-fb${right ? " ok" : ""}" role="status" tabindex="-1"><b>${right ? "Correct" : "Not correct"}</b>${q.e ? `<p>${q.e}</p>` : ""}</div>` : `<div class="opts">${R.p[n].map((k, j) => `<button type="button" class="opt${sel.includes(k) ? " sel" : ""}" role="checkbox" aria-checked="${sel.includes(k)}" data-k="${k}"><span class="l">${"ABCDE"[j]}</span><span>${q.o[k]}</span></button>`).join("")}</div>${inst() ? `<div class="sx-nav"><button type="button" class="btn pri" data-c${sel.length ? "" : " disabled"}>Check my answer</button></div>` : ""}`}
<div class="sx-nav"><button type="button" class="btn" data-go="-1"${R.i ? "" : " disabled"}>← Back</button><button type="button" class="btn" data-f aria-pressed="${fl}">${fl ? "Unmark" : "Mark for later"}</button><span class="sp"></span>${R.i + 1 < qs.length ? `<button type="button" class="btn${inst() && !done ? "" : " pri"}" data-go="1">Next →</button>` : '<button type="button" class="btn pri" data-end>Finish the exam</button>'}</div>
<div class="sx-grid" role="group" aria-label="Questions">${R.o.map((m, j) => `<button type="button" data-j="${j}" class="${R.v.includes(m) ? (good(qs[m], R.s[m]) ? "ok" : "ko") : R.s[m].length ? "an" : ""}${j === R.i ? " cu" : ""}${R.f.includes(m) ? " fl" : ""}" aria-label="Question ${j + 1}${R.s[m].length ? ", answered" : ""}${R.f.includes(m) ? ", marked" : ""}">${j + 1}</button>`).join("")}</div>
<p class="sx-key">Filled: answered. Dot: marked for later.${R.v.length ? " Green: correct. Red: not correct." : ""}</p>${R.i + 1 < qs.length ? '<div class="sx-nav"><button type="button" class="btn" data-end>Finish the exam</button></div>' : ""}<div class="sx-msg"></div></div>`;
      bindSw(draw);
      const ck = Z.querySelector("[data-c]"); if (ck) ck.onclick = () => { R.v.push(n); save(); draw(); const fb = Z.querySelector(".sx-fb"); fb.focus({ preventScroll: true }); fb.scrollIntoView({ block: "nearest" }); };
      const to = j => { R.i = j; save(); draw(); top(); };
      Z.querySelectorAll(".opt").forEach(b => b.onclick = () => { const k = +b.dataset.k, h = sel.indexOf(k); h < 0 ? sel.push(k) : sel.splice(h, 1); b.classList.toggle("sel", h < 0); b.setAttribute("aria-checked", h < 0); Z.querySelector(".sx-grid .cu").classList.toggle("an", sel.length > 0); if (ck) ck.disabled = !sel.length; save(); });
      Z.querySelectorAll("[data-go]").forEach(b => b.onclick = () => to(R.i + +b.dataset.go));
      Z.querySelectorAll("[data-j]").forEach(b => b.onclick = () => to(+b.dataset.j));
      Z.querySelector("[data-f]").onclick = () => { fl ? R.f.splice(R.f.indexOf(n), 1) : R.f.push(n); save(); draw(); };
      Z.querySelectorAll("[data-end]").forEach(b => b.onclick = () => { const e = R.s.filter(x => !x.length).length; ask(Z.querySelector(".sx-msg"), e ? `${e} question${e > 1 ? "s have" : " has"} no answer. Finish anyway?` : "All the questions are answered. Finish and see your score?", "Finish the exam", () => finish(false)); });
    }
    function finish(late) {
      clearInterval(tick); const X = EX[R.x], used = MIN * 60 - left(), ok = R.o.map(n => good(qs[n], R.s[n])), score = ok.filter(Boolean).length;
      store.set(X.key, Math.max(store.get(X.key, 0) || 0, score)); store.set("run", null);
      const by = CHN.map((name, c) => { const l = R.o.map((n, j) => [qs[n].ch, ok[j]]).filter(x => x[0] === c); return { name, t: l.length, g: l.filter(x => x[1]).length }; }).filter(c => c.t);
      const D = R; R = null;
      const show = all => D.o.map((n, j) => {
        if (!all && ok[j]) return ""; const q = qs[n], s = D.s[n];
        return `<div class="sx-r"><div class="hd">Question ${j + 1} · ${CHN[q.ch]} · <b class="${ok[j] ? "ok" : "ko"}">${ok[j] ? "Correct" : s.length ? "Not correct" : "No answer"}</b></div><div class="q-text">${q.q}</div>${opts(q, s, D.p[n])}${q.e ? `<p class="ex">${q.e}</p>` : ""}</div>`;
      }).join("") || "<p>Every answer is correct.</p>";
      Z.innerHTML = `<div class="sx"><div class="sx-top"><span>${X.name} · result</span></div><div class="sx-big">${score} / ${qs.length}</div><p>${(score / qs.length * 20).toFixed(1)} / 20 · ${late ? "time is up" : "done in " + dur(used)}</p>
<div class="sx-ch">${by.map(c => `<div><span>${c.name}</span><i><u style="width:${c.g / c.t * 100}%"></u></i><span>${c.g} / ${c.t}</span></div>`).join("")}</div>
<div class="sx-nav"><button type="button" class="btn pri" data-h>Back to the exams</button><button type="button" class="btn" data-a aria-pressed="false">Show all the questions</button></div><h3 style="margin:24px 0 8px">Your mistakes</h3><div class="sx-cor">${show(false)}</div></div>`;
      Z.querySelector("[data-h]").onclick = () => { home(); top(); };
      Z.querySelector("[data-a]").onclick = e => { const b = e.currentTarget, a = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", a); b.textContent = a ? "Show only my mistakes" : "Show all the questions"; Z.querySelector("h3").textContent = a ? "All the questions" : "Your mistakes"; Z.querySelector(".sx-cor").innerHTML = show(a); };
      top();
    }
    home();
  }

  CH["scratch-final"] = () => ({ id: FID, sections: [], diagrams: "", flashcards: [], qcm: [], qcmSeries: [], noDrill: true, only: ["exam"], extraTabs: [{ id: "exam", label: "Mock exams", count: 3 * NBQ, render }] });
  window.SCREX = { EX };
})();
