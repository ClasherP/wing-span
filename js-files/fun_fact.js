function updateFunFact(newText, speed = 40) {
    const el = document.getElementById("fun_facts");
    let currentText = el.textContent;

    return new Promise((resolve) => {
        // DELETE TEXT
        function deleteText() {
            if (currentText.length > 0) {
                currentText = currentText.slice(0, -1);
                el.textContent = currentText;
                setTimeout(deleteText, speed / 1.5);
            } else {
                typeText();
            }
        }

        // TYPE NEW TEXT
        let i = 0;
        function typeText() {
            if (i < newText.length) {
                el.textContent += newText.charAt(i);
                i++;
                setTimeout(typeText, speed);
            } else {
                resolve();
            }
        }

        deleteText();
    });
}

function return_fun_fast(){
  const birdFacts = [
  "Hummingbirds are the only birds that can fly backwards.",
  "Owls can rotate their heads up to 270 degrees.",
  "Penguins propose to their mates with pebbles.",
  "Flamingos are pink because of their diet of shrimp and algae.",
  "Some parrots can live over 80 years.",
  "The ostrich is the largest bird in the world.",
  "Kiwis lay eggs that are up to 20% of their body weight.",
  "Crows are considered among the most intelligent birds.",
  "Woodpeckers can peck up to 20 times per second.",
  "Eagles have eyesight up to 5 times stronger than humans.",
  "Ducks have waterproof feathers due to special oils.",
  "Swans mate for life in many cases.",
  "Pigeons can recognize themselves in mirrors.",
  "Albatrosses can fly for hours without flapping their wings.",
  "Chickens can remember over 100 different faces.",
  "Some birds sleep with one eye open.",
  "The fastest bird is the peregrine falcon, diving over 200 mph.",
  "Birds don’t have teeth; they use gizzards to grind food.",
  "A group of flamingos is called a 'flamboyance'.",
  "Hummingbird hearts can beat over 1,000 times per minute.",
  "Seagulls can drink both fresh and salt water.",
  "The lyrebird can mimic chainsaws and camera sounds.",
  "Peacocks spread their feathers to attract mates.",
  "Robins are often associated with winter and Christmas.",
  "The cassowary is considered one of the most dangerous birds.",
  "Bird bones are hollow to help with flight.",
  "Some parrots can learn hundreds of words.",
  "Owls can fly almost silently.",
  "The shoebill has a bill shaped like a shoe.",
  "Birds evolved from dinosaurs.",
  "Magpies are known to collect shiny objects.",
  "The Arctic tern migrates farther than any other bird.",
  "Birds have excellent color vision.",
  "Turkeys can blush when excited.",
  "The smallest bird is the bee hummingbird.",
  "Some birds use tools to find food.",
  "Crane dances are part of their mating rituals.",
  "The secretary bird hunts snakes on foot.",
  "Puffins use their beaks to carry multiple fish at once.",
  "Many birds sing to defend territory.",
  "The hoatzin chick has clawed wings when young.",
  "Some birds can imitate human speech.",
  "The golden eagle can spot prey from miles away.",
  "Weaver birds build intricate hanging nests.",
  "Birds have a higher body temperature than humans.",
  "The kakapo is a flightless parrot.",
  "Falcons have special teeth-like notches on their beaks.",
  "Some birds migrate at night using the stars.",
  "The bald eagle is a symbol of the United States.",
  "Birds preen their feathers to keep them in good condition.",
  "Some birds can see ultraviolet light, which humans cannot.",
  "The common swift can stay airborne for up to 10 months without landing.",
  "Parrotfish aren’t birds, but parrots are named for their similar beaks.",
  "Birds have three eyelids, including one for keeping eyes moist in flight.",
  "The great horned owl has incredible grip strength, up to 300 psi.",
  "Male birds often have brighter feathers to attract females.",
  "The bar-tailed godwit can fly over 7,000 miles non-stop.",
  "Birds don’t sweat; they cool down by panting.",
  "The horned lark sings while flying high in the sky.",
  "Some birds use ants to clean their feathers, called 'anting'.",
  "The harpy eagle has talons as large as a bear’s claws.",
  "Baby flamingos are born grey, not pink.",
  "Birds have lightweight skeletons with fused bones.",
  "The oilbird navigates using echolocation like bats.",
  "Some birds can nap while flying.",
  "The red-crowned crane is a symbol of longevity in Japan.",
  "Many seabirds have salt glands to remove salt from seawater.",
  "The kakapo is nocturnal and cannot fly.",
  "Birds’ lungs are more efficient than human lungs.",
  "The andean condor has one of the largest wingspans of any bird.",
  "Some ducks sleep while floating on water.",
  "The frigatebird can stay in the air for weeks at a time.",
  "Birds fluff up their feathers to stay warm.",
  "The emu cannot fly but can run up to 30 mph.",
  "Some birds recognize human faces and remember them.",
  "The northern cardinal gets its red color from its diet.",
  "Birds have a special organ called a syrinx to produce sound.",
  "The shoebill can stand still for hours waiting for prey.",
  "Some birds fake injury to distract predators from nests.",
  "The hoopoe has a distinctive crown of feathers it can raise.",
  "Birds can sense Earth’s magnetic field for navigation.",
  "The resplendent quetzal has extremely long tail feathers.",
  "The nightjar is active mostly at dusk and dawn.",
  "Some birds build fake nests to confuse predators.",
  "The gannet dives into water at high speeds to catch fish.",
  "Birds often bathe in dust instead of water.",
  "The kingfisher dives with incredible precision to catch fish.",
  "The jacana can walk on floating plants thanks to long toes.",
  "Some birds migrate in a V formation to save energy.",
  "The blackbird has a beautiful and complex song.",
  "Birds can hear lower frequencies than humans.",
  "The albatross has one of the longest lifespans among birds.",
  "Some birds change their plumage color with the seasons.",
  "The cuckoo lays its eggs in other birds’ nests.",
  "The pelican uses its pouch to catch fish.",
  "Birds can tilt their heads to better judge distance.",
  "The ibis was sacred in ancient Egypt.",
  "The starling can form huge swirling flocks called murmurations.",
  "Birds often sunbathe to maintain feather health.",
  "The raven is known for problem-solving and play behavior."];
  return birdFacts[Math.floor(Math.random() * birdFacts.length)]
}
setTimeout(() => {updateFunFact(return_fun_fast())},10000)
setInterval(() => {
    updateFunFact(return_fun_fast());
}, 120000);