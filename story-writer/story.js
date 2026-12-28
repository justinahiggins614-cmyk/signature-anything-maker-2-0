/* Story writer — deterministic seeded original stories, downloadable package. */
(function (root) {
  "use strict";
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function rng(seed){var a=hash(seed)||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  var GENRES={
    adventure:{places:["a harbor town at dawn","a mountain pass above the clouds","an old lighthouse on a black-rock shore","a market city of brass and bells"],quests:["carry a sealed map to the far tower","find the bell that rings without wind","cross the river before the flood","return the lost key to its door"]},
    mystery:{places:["a quiet library after closing","a train stopped between stations","a house where every clock disagrees","a gallery with one empty frame"],quests:["learn who moved the painting","find why the clocks disagree","follow the footprints that end mid-room","open the letter nobody sent"]},
    science:{places:["a laboratory under a glass dome","a station orbiting a blue planet","a workshop of humming machines","a garden where plants glow"],quests:["build a machine that measures silence","send a signal farther than anyone has","grow a plant that remembers light","map a signal nobody can explain"]},
    gentle:{places:["a small bakery on a rainy street","a garden behind a stone wall","a village where everyone waves","a porch facing the evening sea"],quests:["bake bread for the whole street","plant a tree for someone not yet born","mend the fence before winter","teach the cat a new trick"]}
  };
  var NAMES=["Mara","Juno","Ellis","Noor","Tomas","Ivy","Silas","Ana","Ruth","Kofi"];
  var FRIENDS=["an old mapmaker","a talking kettle","a one-eyed cat","a retired sailor","a clock repairer","a beekeeper"];
  function pick(r,arr){return arr[Math.floor(r()*arr.length)];}
  function writeStory(opts){
    opts=opts||{};
    var genre=GENRES[opts.genre]?opts.genre:"adventure";
    var seed=String(opts.seed||"boundless");
    var r=rng(genre+"|"+seed);
    var hero=opts.hero||pick(r,NAMES),place=pick(r,GENRES[genre].places),quest=pick(r,GENRES[genre].quests),friend=pick(r,FRIENDS);
    var title=opts.title||("The "+quest.replace(/^./,function(c){return c.toUpperCase();}));
    var chapters=[
      {h:"Chapter 1 — The Beginning",t:hero+" lived in "+place+". Every morning began the same way, until the morning it did not. A note waited on the door, unsigned, with one line: "+quest+". "+hero+" read it twice, packed a small bag, and stepped outside before courage could change its mind."},
      {h:"Chapter 2 — The Companion",t:"On the road, "+hero+" met "+friend+", who listened to the whole plan and nodded slowly. \u201cThen we had better start before the light changes,\u201d said the companion. Together they made a list, crossed out the impossible parts, and kept the brave ones."},
      {h:"Chapter 3 — The Hard Part",t:"The hard part was not the distance. It was the moment halfway, when the way back looked easier than the way forward. "+hero+" sat down, shared the last of the bread, and said the true thing out loud: \u201cI am scared, and I am going anyway.\u201d The road, hearing this, seemed to straighten."},
      {h:"Chapter 4 — The Turn",t:"What they found was not what the note promised. It was better: proof that small, steady work changes the shape of a place. "+hero+" did the next right thing, then the next, and the companion kept count so neither of them would forget how far they had come."},
      {h:"Chapter 5 — Home Again",t:"By the time "+hero+" returned to "+place+", the quest was done and the note had a signature at last: their own. Some doors only open from the inside. "+hero+" hung the bag by the door, ready for the next brave morning. The end."}
    ];
    var text=title+"\nA "+genre+" story · seed: "+seed+"\nBy Anonymous of Peace · Free to use\n\n"
      +chapters.map(function(c){return c.h+"\n\n"+c.t;}).join("\n\n")+"\n";
    return {title:title,genre:genre,seed:seed,hero:hero,chapters:chapters,text:text,
      files:{"story.txt":text,"story.json":JSON.stringify({title:title,genre:genre,seed:seed,hero:hero,chapters:chapters.map(function(c){return c.h;}),author:"Anonymous of Peace",free:true},null,2),
        "README.txt":title+"\nOriginal story generated in your browser. Same seed + genre = same story.\nBy Anonymous of Peace. Free to use.\n"}};
  }
  var api={writeStory:writeStory,GENRES:Object.keys(GENRES)};
  root.StoryWriter=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
