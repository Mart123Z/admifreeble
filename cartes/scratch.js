/* Carte mentale : Computing Logic, Scratch (révision S1) */
CARTE.add("scratch", F => ({
  sub: "Objects, events, values, decisions, repetition: the logic behind every program.",
  b: [
    { ch: "scratch-1", s: "Sprites", t: "Sprites", c: [
      ["Sprite or backdrop?", "", F.vs(["Sprite", ["an object you program", "has costumes"]], ["Backdrop", ["the stage background", "**not** a sprite"]])],
      ["The stage", "The centre is (0, 0).", F.svg(292, 170, '<rect class="cm-bx" x="26" y="16" width="240" height="138" rx="4"/><path class="cm-ax" d="M26 85H266M146 16V154"/><circle class="cm-pt" cx="146" cy="85" r="4.5"/><text x="30" y="80">x −240</text><text x="262" y="80" text-anchor="end">x 240</text><text x="152" y="30">y 180</text><text x="152" y="148">y −180</text>', "Stage from −240 to 240 and from −180 to 180")],
      ["Five properties", "", F.ul(["position", "direction", "size", "visibility", "costume"])]
    ] },
    { ch: "scratch-2", s: "Functions", t: "Functions", c: [
      ["Function", "Reusable code that performs **one task**. Blocks run from top to bottom."],
      ["Does it wait?", "", F.vs(["Waits", ["say … for 2 seconds", "play sound until done", "glide", "wait"]], ["Does not wait", ["say …", "start sound", "move"]])],
      ["The trap", "The first message disappears at once.", F.blk([["lo", "say (Hello)"], ["lo", "say (Bye)"]])]
    ] },
    { ch: "scratch-3", s: "Events", t: "Events", c: [
      ["A trigger", "Two scripts with the same event run **in parallel**.", F.blk([["ev", "when ⚑ clicked"], ["mo", "move (10) steps"]])],
      ["Arrow keys", "", F.tab(null, [["→", "direction 90, move 10"], ["←", "direction −90, move 10"], ["↑", "change y by 10"], ["↓", "change y by −10"]])],
      ["Direction", "", F.svg(292, 126, '<circle class="cm-bx" cx="146" cy="63" r="34"/><path class="cm-ln" d="M146 63H172"/><path class="cm-ah" d="M170 58l9 5l-9 5z"/><text x="146" y="19" text-anchor="middle" class="cm-b">0</text><text x="190" y="67" class="cm-b">90</text><text x="146" y="115" text-anchor="middle" class="cm-b">180</text><text x="103" y="67" text-anchor="end" class="cm-b">−90</text>', "Directions: 0 up, 90 right, 180 down, −90 left")]
    ] },
    { ch: "scratch-4", s: "Values", t: "Values", c: [
      ["+ or join?", "", F.vs(["10 + 10", ["a calculation", "**20**"]], ["join 10 50", ["text side by side", "**1050**"]])],
      ["Operators first", "", F.flow(["Compute the inside", "Give the value", "Run the block"])],
      ["answer", "Holds what the user typed.", F.blk([["se", "ask (How many?) and wait"], ["lo", "say (answer)"]])]
    ] },
    { ch: "scratch-5", s: "Conditions", t: "Conditions", c: [
      ["if … then … else", "", F.tree("score &gt; 10 ?", [["true", "first branch"], ["false", "else branch"]])],
      ["Without else", "If false, **nothing** happens."],
      ["When is it checked?", "Only when the script reaches it. To check all the time, put it in a loop.", F.blk([["co", "forever"], ["co", "if (score &gt; 10) then", 1], ["lo", "say (You win!)", 2]])]
    ] },
    { ch: "scratch-6", s: "Loops", t: "Loops", c: [
      ["Three loops", "", F.tab(null, [["repeat (n)", "n times"], ["forever", "until the project stops"], ["repeat until", "until it becomes true"]])],
      ["Count the steps", "repeat 10 × move 10 = **100 steps**.", F.blk([["co", "repeat (10)"], ["mo", "move (10) steps", 1]])],
      ["repeat until x &gt; 100", "Stops **just past** 100. The number of rounds is not fixed."]
    ] },
    { ch: "scratch-7", s: "Variables", t: "Variables", c: [
      ["set or change?", "", F.vs(["set score to 0", ["gives a value"]], ["change score by 1", ["adds to it"]])],
      ["Follow the value", "", F.blk([["va", "set score to (5)"], ["va", "change score by (3)"], ["va", "change score by (−1)"]]) + F.flow(["5", "8", "7"])],
      ["Always start with set", "Variables do **not** go back to zero by themselves."]
    ] },
    { ch: "scratch-8", s: "Abstraction", t: "Abstraction", c: [
      ["My Block", "Define once, call anywhere.", F.blk([["my", "define jump (height)"], ["mo", "change y by (height)"], ["mo", "change y by (0 − height)"]])],
      ["Parameter", "The same block, another behaviour.", F.flow(["jump (20)", "jump (80)"])],
      ["The benefit", "**One** place to update. It does not make code faster, and it never runs if nobody calls it."]
    ] },
    { ch: "scratch-9", s: "Building a game", t: "Building from scratch", c: [
      ["Sprites communicate", "Several scripts can receive the same message.", F.flow(["broadcast", "when I receive"])],
      ["Clones", "Deleting a clone never deletes the original.", F.blk([["co", "when I start as a clone"], ["mo", "glide (1) secs to random position"], ["co", "delete this clone"]])],
      ["Which tool?", "", F.tab(null, [["Communicate", "broadcast"], ["Duplicate", "create clone"], ["Score", "a variable"]])]
    ] }
  ] }));
