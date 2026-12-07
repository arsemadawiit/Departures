
// ========================================
// 1. PAGE NAVIGATION
// ========================================

const intro = document.getElementById('introduction');
const packing = document.getElementById('packing');
const begin = document.getElementById('begin');
const third = document.getElementById('chapter-three');
const continueButton = document.getElementById('continue');


// Introduction to packing

begin.addEventListener('click', () => {
    begin.disabled = true;
    intro.classList.add('leaving');

    setTimeout(() => {
        intro.hidden = true;
        packing.hidden = false;
        window.scrollTo(0, 0);
        packing.focus();
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500);
});


// Packing back to introduction

document.getElementById('back').addEventListener('click', () => {
    packing.hidden = true;
    intro.hidden = false;
    intro.classList.remove('leaving');
    begin.disabled = false;
    begin.focus();
});


// Packing to Chapter 03

continueButton.addEventListener('click', () => {
    if (packed.size !== 3) return;

    packing.hidden = true;
    third.hidden = false;
    startMemoryChapter();
    window.scrollTo(0, 0);
    third.focus();
});


// Chapter 03 back to packing

document.getElementById('return-packing').addEventListener('click', () => {
    third.hidden = true;
    packing.hidden = false;
    window.scrollTo(0, 0);
    continueButton.focus();
});


// ========================================
// 2. MEMORY STORIES
// ========================================

const futureUses = {
    sweater: 'On a chilly commute or a lonely evening in her new apartment, this could offer Lydia warmth and a familiar feeling of being cared for.',
    letter: 'Before her first day at work, Lydia could reread these words when she doubts herself or feels overwhelmed.',
    photos: 'In an unfamiliar apartment, these photographs could remind Lydia of the people who know her best and encourage her to stay connected.',
    camera: 'A camera could give Lydia a reason to explore New York’s neighborhoods, notice small details, and make memories of her own.',
    journal: 'After long days at her first job, Lydia could write through her worries, celebrate small victories, and document the person she is becoming.',
    scarf: 'The familiar woven patterns could help Lydia feel connected to her family and heritage while creating new traditions in the city.'
};

const memories = {

    // Sweater

    sweater: {
        name: 'The sweater',
        title: 'A little piece of warmth.',
        text: 'My mother always told me to take a sweater, even when the sun was shining. I used to roll my eyes. Now, every loose thread reminds me of the way she cared for me without having to say a word.'
    },


    // Letter

    letter: {
        name: 'The letter',
        title: 'Words to carry.',
        text: 'A handwritten letter from someone who believed in me before I believed in myself. I have read it so many times that the paper is soft at the folds. Perhaps I will need those words again.'
    },


    // Photographs

    photos: {
        name: 'The photographs',
        title: 'The days we cannot repeat.',
        text: 'Our favorite places, familiar faces, and afternoons that seemed ordinary at the time. Looking at these photographs, I wonder when a place stops being where you live and starts being somewhere you remember.'
    },


    // Camera

    camera: {
        name: 'The camera',
        title: 'Through his lens.',
        text: 'It was my father’s camera. He taught me to notice the little things — the way light falls through a window, the faces around a dinner table, and how ordinary moments become memories.'
    },


    // Journal

    journal: {
        name: 'The journal',
        title: 'Pages of who I used to be.',
        text: 'Its pages hold the parts of me I never said out loud. Dreams, fears, sketches, and unfinished thoughts. Some pages are filled with excitement about the future, while others are filled with uncertainty. Perhaps one day, I will look back and realize how far I have come.'
    },


    // Scarf

    scarf: {
        name: 'The scarf',
        title: 'Woven with memories.',
        text: 'My grandmother gave me this scarf years ago. I remember watching her carefully fold it before placing it in my hands. Its familiar patterns remind me of family gatherings, stories shared across generations, and the little traditions that made home feel like home.'
    }

};


// ========================================
// 3. MEMORY POPUP VARIABLES
// ========================================

const dialog = document.getElementById('memory');
const packButton = document.getElementById('pack-item');

const packed = new Set();
const explored = new Set();

let currentItem = null;

const objects = document.querySelectorAll('.object');


// ========================================
// 4. OPEN OBJECT MEMORIES
// ========================================

objects.forEach(button => {

    button.addEventListener('click', () => {

        // Identify the selected object

        currentItem = button.dataset.item;

        const memory = memories[currentItem];

        if (!memory) return;
        explored.add(currentItem);
        updatePacking();


        // Display the associated memory

        document.getElementById('memory-label').textContent =
            memory.name.toUpperCase();

        document.getElementById('memory-title').textContent =
            memory.title;

        document.getElementById('memory-text').textContent =
            memory.text;

        document.getElementById('memory-future').textContent = futureUses[currentItem];


        // Display the object illustration

        document.getElementById('memory-icon').setAttribute(
            'href',
            '#' + currentItem
        );


        // Update the packing button

        updateMemoryButton();


        // Open the memory popup

        dialog.showModal();

    });

});


// ========================================
// 5. MEMORY POPUP BUTTONS
// ========================================

// Change button depending on whether the item is packed

function updateMemoryButton() {

    const selected = packed.has(currentItem);

    packButton.textContent = selected
        ? 'Remove from suitcase'
        : 'Pack this item →';

    packButton.disabled = !selected && packed.size === 3;

    document.getElementById('memory-status').textContent =
        packButton.disabled
            ? 'Your suitcase is full. Remove another item to make room.'
            : '';

}


// Keep browsing button

document.getElementById('browse').addEventListener('click', () => {
    dialog.close();
});


// Close memory popup

document.getElementById('close-memory').addEventListener('click', () => {
    dialog.close();
});


// Pack or remove the selected object

packButton.addEventListener('click', () => {

    const isAdding = !packed.has(currentItem) && packed.size < 3;
    if (packed.has(currentItem)) {

        packed.delete(currentItem);

    } else if (packed.size < 3) {

        packed.add(currentItem);

    }

    updatePacking();

    dialog.close();
    if (isAdding) animatePacking(currentItem);

});


// ========================================
// 6. SUITCASE SELECTION AND PROGRESS
// ========================================

function updatePacking() {

    // Update the appearance of each object

    objects.forEach(button => {

        const selected = packed.has(button.dataset.item);

        button.classList.toggle('is-packed', selected);
        button.classList.toggle('is-explored', explored.has(button.dataset.item));
        button.setAttribute('aria-label', memories[button.dataset.item].name + (selected ? ', packed' : explored.has(button.dataset.item) ? ', memory explored' : ', explore memory'));

        button.querySelector('small').textContent = selected
            ? '✓ Packed · view memory'
            : explored.has(button.dataset.item) ? 'Memory explored · revisit ↗' : 'Explore memory ↗';

    });


    // Display packed objects inside the suitcase

    document.getElementById('packed-items').innerHTML =
        [...packed].map(item => `
            <svg aria-hidden="true">
                <use href="#${item}"/>
            </svg>
        `).join('');


    document.getElementById('explored-counter').textContent = `${explored.size} / 6 memories explored`;

    // Update the packing counter

    document.getElementById('counter').textContent =
        `${packed.size} / 3 items packed`;


    // Enable Continue when three objects are packed

    continueButton.disabled = packed.size !== 3;


    // Update the instructions

    document.getElementById('packing-hint').textContent =
        packed.size === 3
            ? 'Your suitcase is ready. You can still change your choices.'
            : 'Choose three objects to continue.';

}


// ========================================
// 7. INITIALIZE PACKING EXPERIENCE
// ========================================

updatePacking();


// ========================================
// 8. CHAPTER 03: REFLECTING ON THE KEEPSAKES
// ========================================

// New narrative moments, separate from the packing memories.
const reflections = {
    sweater: {
        story: 'I fold the sweater slowly, remembering the hands that used to straighten my collar before I left the house. In New York, I will be getting ready for work on my own. I wonder if this sweater will make those mornings feel a little less unfamiliar.',
        question: 'When I miss home in New York, what will help me most?',
        choices: ['The comfort of being cared for', 'The courage to care for myself'],
        replies: ['Even far away, I can remember that I have been loved.', 'Perhaps learning to care for myself is another way of carrying her love.']
    },
    letter: {
        story: 'I unfold the letter one last time. The words have not changed, but I have. When I walk into my new workplace for the first time, I might need that encouragement more than ever.',
        question: 'What should these words remind me of on my first day at work?',
        choices: ['Someone believes in me', 'I can believe in myself'],
        replies: ['I do not have to face every uncertainty alone.', 'I can take the next step even without knowing what comes after it.']
    },
    photos: {
        story: 'I trace the edges of the photographs. The streets and faces look exactly as I remember them, even though time has already changed so much. I imagine these photographs on the wall of my new apartment in New York. I cannot fit those days into a suitcase, but I can remember them.',
        question: 'How can these memories support me as I build new connections?',
        choices: ['As a place I can return to in my mind', 'As a beginning, not an ending'],
        replies: ['Distance cannot erase the moments that shaped me.', 'There will be new photographs, and these will still matter.']
    },
    camera: {
        story: 'I turn the camera over in my hands. I imagine the first photograph I might take in New York, perhaps on a walk through a neighborhood I have never visited. Maybe the light will be different. Maybe I will notice something I have never seen before.',
        question: 'What will I look for as I explore New York?',
        choices: ['Little reminders of home', 'Something entirely new'],
        replies: ['The familiar can appear in places I never expected.', 'I want to leave room for the world to surprise me.']
    },
    journal: {
        story: 'I find an unfinished sentence near the end of the journal. I wrote it on a day when leaving still felt far away. Soon, these pages could hold stories about my first job, a new city, and the little things I learn about living on my own.',
        question: 'What do I want to record as I begin my first job?',
        choices: ['A reminder of who I have been', 'A chance to discover who I can become'],
        replies: ['I do not need to abandon my past to move forward.', 'I can begin again without having all the answers.']
    },
    scarf: {
        story: 'I run my fingers over the woven patterns. Each thread belongs to something larger, just as the stories I grew up hearing belong to generations before me. I wonder how I will make space for those traditions in my new life in New York.',
        question: 'How will I carry my heritage into my new life in New York?',
        choices: ['Keep familiar traditions close', 'Share them and make new traditions'],
        replies: ['Small rituals can make an unfamiliar room feel like home.', 'What I inherit can grow without losing its meaning.']
    }
};

const reflectionAnswers = new Map();
let memoryOrder = [];
let memoryIndex = 0;
const finishMemories = document.getElementById('finish-memories');
const previousMemory = document.getElementById('previous-memory');
const nextMemory = document.getElementById('next-memory');

function startMemoryChapter() {
    memoryOrder = [...packed];
    // Remove reflections for objects no longer packed.
    for (const item of reflectionAnswers.keys()) {
        if (!packed.has(item)) reflectionAnswers.delete(item);
    }
    memoryIndex = 0;
    showKeepsake();
}

function showKeepsake() {
    const item = memoryOrder[memoryIndex];
    if (!item) return;
    const reflection = reflections[item];
    document.getElementById('chapter-memory-icon').setAttribute('href', '#' + item);
    document.getElementById('chapter-memory-name').textContent = memories[item].name;
    document.getElementById('chapter-memory-number').textContent = `KEEPSAKE ${String(memoryIndex + 1).padStart(2, '0')} / 03`;
    document.getElementById('chapter-memory-title').textContent = memories[item].title;
    document.getElementById('chapter-memory-story').textContent = reflection.story;
    document.getElementById('chapter-memory-question').textContent = reflection.question;

    const choices = document.getElementById('reflection-choices');
    choices.replaceChildren();
    reflection.choices.forEach((label, index) => {
        const button = document.createElement('button');
        button.className = 'reflection-choice';
        button.textContent = label;
        button.addEventListener('click', () => {
            reflectionAnswers.set(item, index);
            updateReflection();
        });
        choices.appendChild(button);
    });
    updateReflection();
    const letter = document.getElementById('memory-letter');
    letter.classList.remove('turn-page');
    void letter.offsetWidth;
    letter.classList.add('turn-page');
}

function updateReflection() {
    const item = memoryOrder[memoryIndex];
    const answer = reflectionAnswers.get(item);
    document.querySelectorAll('#reflection-choices .reflection-choice').forEach((button, index) => {
        button.classList.toggle('chosen', answer === index);
        button.setAttribute('aria-pressed', String(answer === index));
    });
    document.getElementById('reflection-response').textContent = answer === undefined ? '' : reflections[item].replies[answer];
    const tabs = document.getElementById('keepsake-tabs');
    tabs.replaceChildren();
    memoryOrder.forEach((key, index) => {
        const button = document.createElement('button');
        button.className = 'keepsake-tab' + (index === memoryIndex ? ' active' : '');
        button.innerHTML = `<svg aria-hidden="true"><use href="#${key}"/></svg><small>${memories[key].name}${reflectionAnswers.has(key) ? ' ✓' : ''}</small>`;
        button.setAttribute('aria-pressed', String(index === memoryIndex));
        button.addEventListener('click', () => { memoryIndex = index; showKeepsake(); });
        tabs.appendChild(button);
    });
    const count = memoryOrder.filter(key => reflectionAnswers.has(key)).length;
    document.getElementById('memory-progress').textContent = `${count} / 3 memories reflected on`;
    previousMemory.disabled = memoryIndex === 0;
    nextMemory.disabled = memoryIndex === memoryOrder.length - 1;
    finishMemories.disabled = count !== 3;
    document.getElementById('reflection-hint').textContent = count === 3
        ? 'You have reflected on every keepsake. Your journey can continue.'
        : 'Choose a reflection for each of your three keepsakes to continue.';
}

previousMemory.addEventListener('click', () => {
    if (memoryIndex > 0) { memoryIndex--; showKeepsake(); }
});
nextMemory.addEventListener('click', () => {
    if (memoryIndex < memoryOrder.length - 1) { memoryIndex++; showKeepsake(); }
});
finishMemories.addEventListener('click', () => {
    if (memoryOrder.some(item => !reflectionAnswers.has(item))) return;
    third.hidden = true;
    const fourth = document.getElementById('chapter-four');
    fourth.hidden = false;
    startSelectionChapter();
    window.scrollTo(0, 0);
    fourth.focus();
});
document.getElementById('return-memories').addEventListener('click', () => {
    document.getElementById('chapter-four').hidden = true;
    third.hidden = false;
    window.scrollTo(0, 0);
    finishMemories.focus();
});


// ========================================
// 9. CHAPTER 04: LETTING GO
// ========================================
const farewells = {
    sweater: ['I leave the sweater folded on the chair. I can almost hear my mother reminding me to take it.', 'I will find warmth in new places, but I will remember yours.'],
    letter: ['I smooth the letter and place it on the desk. I have read it enough to know the words by heart.', 'Your words have already become part of me.'],
    photos: ['I arrange the photographs on the table. The faces look back at me, familiar and unchanged.', 'These days are mine to remember, wherever I go.'],
    camera: ['I put the camera back on its shelf. The light through the window catches its worn edges.', 'I will keep noticing the little things you taught me to see.'],
    journal: ['I close the journal and rest my hand on its cover. The unfinished pages belong to a different chapter of my life.', 'I can write a new story without losing the old one.'],
    scarf: ['I fold the scarf carefully, following the creases my grandmother left in the fabric.', 'The traditions you gave me will travel with me in other ways.']
};
const fourth = document.getElementById('chapter-four');
const fifth = document.getElementById('chapter-five');
const finishSelection = document.getElementById('finish-selection');
let goodbyeItem = null;
let goodbyeAnswer = null;

function startSelectionChapter() {
    const leftBehind = Object.keys(memories).filter(item => !packed.has(item));
    if (!leftBehind.includes(goodbyeItem)) {
        goodbyeItem = null;
        goodbyeAnswer = null;
    }
    const area = document.getElementById('goodbye-objects');
    area.replaceChildren();
    leftBehind.forEach(item => {
        const button = document.createElement('button');
        button.className = 'goodbye-object';
        button.dataset.item = item;
        button.innerHTML = `<svg aria-hidden="true"><use href="#${item}"/></svg><strong>${memories[item].name}</strong><small>Say goodbye ↗</small>`;
        button.addEventListener('click', () => {
            if (goodbyeItem !== item) goodbyeAnswer = null;
            goodbyeItem = item;
            showFarewell();
        });
        area.appendChild(button);
    });
    showFarewell();
}

function showFarewell() {
    document.querySelectorAll('.goodbye-object').forEach(button => {
        const chosen = button.dataset.item === goodbyeItem;
        button.classList.toggle('chosen', chosen);
        button.setAttribute('aria-pressed', String(chosen));
    });
    document.getElementById('farewell-note').hidden = !goodbyeItem;
    if (goodbyeItem) {
        document.getElementById('farewell-title').textContent = memories[goodbyeItem].name;
        document.getElementById('farewell-story').textContent = farewells[goodbyeItem][0];
        const choices = document.getElementById('farewell-choices');
        choices.replaceChildren();
        ['Thank you for what you gave me.', 'It is time to make room for something new.'].forEach((label, index) => {
            const button = document.createElement('button');
            button.className = 'reflection-choice farewell-choice';
            button.textContent = label;
            button.addEventListener('click', () => {
                goodbyeAnswer = index;
                updateFarewell();
            });
            choices.appendChild(button);
        });
    }
    updateFarewell();
}

function updateFarewell() {
    document.querySelectorAll('.farewell-choice').forEach((button, index) => {
        button.classList.toggle('chosen', goodbyeAnswer === index);
        button.setAttribute('aria-pressed', String(goodbyeAnswer === index));
    });
    const ready = goodbyeItem !== null && goodbyeAnswer !== null;
    document.getElementById('farewell-response').textContent = !ready ? '' : goodbyeAnswer === 0
        ? farewells[goodbyeItem][1]
        : 'Leaving this behind does not erase its meaning. I can carry the memory without carrying the object.';
    finishSelection.disabled = !ready;
    document.getElementById('selection-hint').textContent = ready
        ? 'You are ready to leave. Your three packed keepsakes are still with you.'
        : 'Choose an object and a farewell to continue.';
}

finishSelection.addEventListener('click', () => {
    if (finishSelection.disabled) return;
    fourth.hidden = true;
    fifth.hidden = false;
    startDeparture();
    window.scrollTo(0, 0);
    fifth.focus();
});
document.getElementById('return-selection').addEventListener('click', () => {
    fifth.hidden = true;
    fourth.hidden = false;
    window.scrollTo(0, 0);
    finishSelection.focus();
});


// ========================================
// 10. CHAPTER 05: DEPARTURE
// ========================================
const departureNext = document.getElementById('departure-next');
const departurePostcard = document.getElementById('departure-postcard');
let departureIndex = 0;
let departureScenes = [];

function startDeparture() {
    departureIndex = 0;
    departureScenes = [
        { title: 'One last look.', text: 'It is morning. My flight to New York is waiting, and my suitcase is finally packed. ' + farewells[goodbyeItem][0], action: 'Leave for the airport →' },
        { title: 'Between two places.', text: 'From the plane window, home grows smaller. ' + [...packed].map(item => travelLines[item]).join(' ') + ' I do not know what waits for me in New York, but I know what I carry.', action: 'Look toward the horizon →' },
        { title: 'Hello, New York.', text: (goodbyeAnswer === 0 ? farewells[goodbyeItem][1] : 'Leaving something behind does not erase its meaning. I can carry the memory without carrying the object.') + ' The city stretches out before me. My first job, unfamiliar streets, and a life I have yet to build. I am still nervous, but I am ready to begin.', action: 'See Lydia’s keepsake →' }
    ];
    departurePostcard.hidden = true;
    departureNext.hidden = false;
    showDepartureScene();
}

function showDepartureScene() {
    const scene = departureScenes[departureIndex];
    document.getElementById('departure-title').textContent = scene.title;
    document.getElementById('departure-line').textContent = scene.text;
    departureNext.textContent = scene.action;
    fifth.dataset.beat = String(departureIndex);
    const steps = document.getElementById('departure-steps');
    steps.textContent = `Moment ${departureIndex + 1} / ${departureScenes.length}`;
    const copy = fifth.querySelector('.departure-copy');
    copy.classList.remove('turn-page');
    void copy.offsetWidth;
    copy.classList.add('turn-page');
}

departureNext.addEventListener('click', () => {
    if (departureIndex < departureScenes.length - 1) {
        departureIndex++;
        showDepartureScene();
        return;
    }
    const keepsakes = document.getElementById('departure-keepsakes');
    keepsakes.replaceChildren();
    packed.forEach(item => {
        const card = document.createElement('article');
        card.className = 'departure-keepsake';
        card.innerHTML = `<svg aria-hidden="true"><use href="#${item}"/></svg><h4>${memories[item].name}</h4>`;
        const note = document.createElement('p');
        note.textContent = reflections[item].replies[reflectionAnswers.get(item)];
        card.appendChild(note);
        keepsakes.appendChild(card);
    });
    document.getElementById('departure-farewell').textContent = 'I said goodbye to ' + memories[goodbyeItem].name.toLowerCase() + '. ' + (goodbyeAnswer === 0 ? farewells[goodbyeItem][1] : 'I can carry the memory without carrying the object.');
    departureNext.hidden = true;
    departurePostcard.hidden = false;
    departurePostcard.setAttribute('tabindex', '-1');
    departurePostcard.focus({preventScroll: true});
    departurePostcard.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
});

document.getElementById('restart-journey').addEventListener('click', () => {
    window.location.reload();
});

// ========================================
// 11. FINAL EXPERIENCE POLISH
// ========================================
const travelLines = {
    sweater: 'I carry a little of my mother’s warmth.',
    letter: 'I carry words that remind me to believe in myself.',
    photos: 'I carry the faces and places I never want to forget.',
    camera: 'I carry a way of seeing the beauty in ordinary things.',
    journal: 'I carry the story I am still writing.',
    scarf: 'I carry the traditions woven into my life.'
};

// Animate the selected keepsake from its original location to the suitcase.
function animatePacking(item) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const source = packing.querySelector(`[data-item="${item}"] svg`);
    const destination = document.querySelector('#packed-items svg:last-child');
    if (!source || !destination) return;
    const a = source.getBoundingClientRect();
    const b = destination.getBoundingClientRect();
    if (!a.width || !b.width) return;
    const flying = source.cloneNode(true);
    flying.classList.add('flying-keepsake');
    Object.assign(flying.style, {left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px'});
    document.body.appendChild(flying);
    destination.style.visibility = 'hidden';
    const motion = flying.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${b.left + b.width/2 - a.left - a.width/2}px, ${b.top + b.height/2 - a.top - a.height/2}px) scale(${Math.min(b.width/a.width,b.height/a.height)})`, opacity: .9 }
    ], {duration: 650, easing: 'cubic-bezier(.22,.75,.28,1)', fill: 'forwards'});
    const cleanup = () => { flying.remove(); destination.style.visibility = ''; };
    motion.onfinish = cleanup;
    motion.oncancel = cleanup;
}

// The browser print dialog lets the audience keep their personalized ending.
document.getElementById('save-postcard').addEventListener('click', () => window.print());
