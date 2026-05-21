// Shared deck manifest — consumed by index.html (audience), presenter.html, renumber.mjs, export-pdf.mjs.
// notes = English speaking script, READ ALOUD. Written for the ear: short simple
// sentences, active voice, one idea per sentence. Blank lines (\n\n) separate sub-topics.
window.DECK_VER = 22;            // bump on slide/token change to bust file:// cache
window.DECK_WIDTH = 1920;
window.DECK_HEIGHT = 1080;
window.DECK_MANIFEST = [
  { file: "slides/01-title.html", label: "Title",
    notes: "Hello everyone. Today I'll present a 2015 paper. Its title is \"A Neural Algorithm of Artistic Style.\"\n\nLook at the dots behind the title. They show the whole idea. On one side, they form a calm grid. That is content — the shapes in a photo. On the other side, they swirl like a cloud. That is style — the texture of a painting.\n\nThis paper pulls the two apart. Then it puts them back together. And it trains no new model at all. Let me build this up from the basics." },

  { file: "slides/02-question.html", label: "The Question",
    notes: "Here is the whole paper in one question. Can we keep the shapes in a photo — the buildings, the outlines? And can we repaint them in another artist's style?\n\nPeople wanted this for a long time. In 2015, three researchers made it work. They turned the idea into a clear recipe. And they reused a network that already existed. They did not build a new one." },

  { file: "slides/03-ghibli-hook.html", label: "Ghibli Hook",
    notes: "You have probably seen this already. In March 2025, ChatGPT added an image tool. Everyone turned their photos into Studio-Ghibli pictures. It got so popular that OpenAI's CEO joked their computers were melting.\n\nSo how does it work? Take away the magic. You get the exact question from this 2015 paper. Take a photo. Keep its shapes. Repaint it in another style.\n\nToday's tools work differently inside. But the idea starts right here. Ten years ago." },

  { file: "slides/03b-example.html", label: "Content + style = result",
    notes: "Before any mechanics, here is what the paper actually produces.\n\nOn the left, a photo of Tübingen. That is our content. In the middle, Van Gogh's Starry Night. That is our style. On the right, the result.\n\nLook closely. The buildings and the river stay exactly where they were. But every brushstroke now comes from Van Gogh. Same structure, new style. That is the whole goal — now let's see how it works." },

  { file: "slides/04-roadmap.html", label: "Two Poles · Roadmap",
    notes: "Before any math, hold two ideas in your head.\n\nFirst, the key pair. Content means what is in the picture, and where. The layout. I'll always mark it in blue. Style means how we paint it. The texture and the colors. I'll always mark it in orange.\n\nSecond, think of the network as a judge. It does not paint. It only gives scores. We never change the network. We only change the picture. We fix it little by little, until the judge is happy.\n\nSo the rest of the talk is just three things. How we score content. How we score style. And how we fix the picture." },

  { file: "slides/div1-images.html", label: "Part 1 · Images are numbers",
    notes: "So that's the question and the plan.\n\nNow let's start at the very bottom. Part 1: to a computer, a picture is just numbers." },

  { file: "slides/05-pixel-tensor.html", label: "Image = numbers (live)",
    notes: "Let's start at the very bottom. What is a picture to a computer? It is not a picture. It is just a big grid of numbers.\n\nWatch. I point at one dot. You see three numbers — red, green, and blue. A color image is just height, times width, times three. Now I split it apart. One image is really three gray sheets, stacked together.\n\nBut here is the problem. At this level, shape and style are all mixed together. Nothing tells us which numbers are the building. Nothing tells us which are the brushstroke. So we need something better than raw dots." },

  { file: "slides/06-vgg-judge.html", label: "The network is a judge",
    notes: "We get that something better from a network called VGG. People already trained it to recognize objects in photos.\n\nNow, the most important idea in the talk. Normally we train a model. We change the model. Here we do the opposite. We freeze the network. It learns nothing new.\n\nInstead, the network acts as a judge. It asks two questions. Does this picture match the photo's shapes? Does it match the painting's texture? We read the two scores. Then we edit the picture, a little at a time. The judge never changes. Only the picture changes." },

  { file: "slides/div2-cnn.html", label: "Part 2 · How a CNN sees",
    notes: "Part 2: how does the network actually see an image?\n\nWe'll look at filters, feature maps, and the VGG-19 stack." },

  { file: "slides/07-conv.html", label: "Filter → response map (live)",
    notes: "So how does the judge look at an image? It uses a filter. A filter is a tiny window, three by three. It slides across the picture. It checks for one pattern.\n\nWatch as I switch filters. This filter finds vertical lines. It lights up on the house and the tree. This one finds the horizon. And this blur filter does the opposite. It smears the edges away.\n\nThe bright image on the right is the feature map. It simply shows where the pattern appears. Raw dots are plain numbers. A feature map is numbers that already mean something." },

  { file: "slides/08-notation.html", label: "One layer = a table",
    notes: "The paper writes one layer in shorthand. It uses a big letter F. Three labels go with it: which layer, which filter, and which spot.\n\nPut it together. One layer is just a table of numbers. The rows are the filters. The columns are the positions. For example: 64 filters, over a 56-by-56 grid. That gives 64 rows, and about 3,000 columns.\n\nHere is the key idea. Early layers see tiny patches. So they catch small things — edges, color, fine texture. Deep layers see wide areas. So they catch big things — parts, layout, whole objects. We use that difference next." },

  { file: "slides/08b-vgg-arch.html", label: "VGG-19 architecture",
    notes: "A quick word on VGG-19. Don't let the name scare you. It just stacks the filter trick many times. \"VGG\" is the Oxford lab that built it. \"19\" is the number of layers with weights.\n\nEach block feeds the next block. So the network climbs from simple to complex. The first layers catch edges and colors. The middle layers catch parts, like windows and wheels. The deepest layers catch whole objects and scenes. Letters build into words. Words build into sentences. It works the same way.\n\nBetween blocks, pooling shrinks the image. But it adds more filters. So we trade \"where\" for \"what.\"\n\nOne last point. The last three layers form a classifier. They shout \"it's a cat.\" This paper throws them away. We don't want the label. We want the feature maps in the middle. So we read content from the deep blocks. And we read style from shallow blocks up to deep ones." },

  { file: "slides/div3-content.html", label: "Part 3 · Keeping the content",
    notes: "Part 3, the first half of the problem.\n\nHow do we keep the photo's content — its structure?" },

  { file: "slides/09-reconstruct.html", label: "Deep = shape only (live)",
    notes: "The paper proves this with a simple test. You can run it live. I take an image. I keep only what one layer saw. Then I ask: which picture makes that?\n\nDrag the slider. At an early layer, we get the photo back, almost exactly. Now go deeper. The fine detail melts away. Only the big shapes and the layout stay.\n\nWatch the bar on the right. It grows. So the exact dots now differ a lot. But the shape stays. That is the proof. Deep layers drop the dots. They keep the structure." },

  { file: "slides/10-content-loss.html", label: "Content score",
    notes: "So we read content at a deep layer. We push the photo through the network. We push our draft image through the same network. We read both results. The content score is the squared difference between them. We measure how different they are, and add it all up. We square it, so every gap stays positive, and big gaps count more.\n\nThe fix is simple. Our image reacts differently from the photo somewhere. So we push the dots there, to close the gap.\n\nOne small note. Sometimes a unit in the network is switched off. Then no signal flows through it. That is the two-case rule on the right. It comes from the on-off switch inside the network." },

  { file: "slides/div4-style.html", label: "Part 4 · Borrowing the style",
    notes: "Part 4, the other half.\n\nHow do we capture style — the texture? This is the heart of the paper." },

  { file: "slides/11-style-intuition.html", label: "Style = what goes together",
    notes: "Now the other half — style. Style is trickier than shape. Here is Van Gogh's Starry Night. When we say \"Van Gogh style,\" we don't mean a star sits at one exact spot. We mean swirling strokes. Strong color contrast. Repeating curves. We mean which patterns show up together. So style is more like a recipe than a map.\n\nHere is a way to picture it. Content is the floor plan of a room. It says what goes where. Style is the materials list. It says how often wood, metal, and warm light show up. Two rooms can share the same materials list. They feel the same — even when the furniture sits in totally different places." },

  { file: "slides/12-gram.html", label: "Which patterns go together (live)",
    notes: "We capture style with the Gram matrix. Don't worry about the name. It is just a table. For every pair of filters, it asks one question. How often do these two light up in the same spots? If two filters fire together a lot, they belong together. So the table records which patterns appear together across the image.\n\nNow the key trick. Watch the demo. I drag the scramble slider. It shuffles all the positions by the same rule. The picture turns into mush. But the table barely moves.\n\nWhy? We already added everything up over all positions. So we already threw the location away. That is not a bug. That is the whole point. The table catches texture, not layout." },

  { file: "slides/div5-balance.html", label: "Part 5 · Balancing the two",
    notes: "Part 5. We put the two scores together.\n\nThen we watch them pull against each other — the alpha-beta balance." },

  { file: "slides/13-losses.html", label: "Adding the scores",
    notes: "Now we turn style into a score. Take one layer. Compare our table to the painting's table. Square the difference. We also divide by a scaling factor, so big layers don't drown out small ones.\n\nStyle needs several layers at once. Early layers carry fine texture. Deep layers carry big patterns. So we add them up, with weights.\n\nThe total score is simple. Take some content, plus some style. But that plus sign hides a tug-of-war. Chase only content, and you get the photo back. Chase only style, and the shapes melt into texture. The balance between them decides the result." },

  { file: "slides/14-alpha-beta.html", label: "Balancing the two (live)",
    notes: "Let's feel the tug-of-war live. On the left are the two inputs — the photo and the style. The big one on the right is the image we build.\n\nI slide toward style. The texture takes over. The shapes break down. And the content bar climbs. Now I slide back toward content. The shapes get sharp again. But the style bar grows.\n\nThe two bars never hit zero together. So it is a balance, not a perfect answer. Most good results sit in the middle." },

  { file: "slides/div6-optimize.html", label: "Part 6 · Sculpting the pixels",
    notes: "Part 6. So what actually changes to lower the score? We sculpt the image's pixels.\n\nI'll also cover the VGG and pooling choices here." },

  { file: "slides/15-optimize.html", label: "Change the image, not the model (live)",
    notes: "So we lower the score. But what actually changes — the model, or the image? The image.\n\nWatch. At step zero, it is pure noise. I drag forward. The dots move toward the target. And the error curve on the right drops. We use plain gradient descent — \"step downhill.\" But we apply it to the picture's dots, not the model.\n\nCompare it to normal training. Normal training changes the model's settings. Here we freeze the network. Only the picture moves. Remember one line. We don't train the network. We carve an image, using the scores the network gives us." },

  { file: "slides/16-vgg-pool.html", label: "Two design choices",
    notes: "Two design choices. One sentence each.\n\nFirst, why VGG? Its layers form a simple straight line. So we can easily say: this layer is content, those are style. It also learned to recognize objects. So its deep layers care about shape, not exact color.\n\nSecond, why average pooling? One option keeps only the strongest value in each area. That is fast. But it sends the fix to one spot. The result looks rough. Average pooling spreads the fix evenly. So the edits stay smooth. To carve an image gently, smooth wins." },

  { file: "slides/17-pipeline.html", label: "The whole loop",
    notes: "Let me put every piece into one picture. We have three images. The content photo, the style painting, and the image we build. All three go through the same frozen network. The photo sets a fixed target for shape. The painting sets fixed targets for texture. Only our image keeps changing.\n\nOur image gives live values. They build the content score, plus the style score. That is the total score. We find the direction that lowers it. Then we apply that direction to the picture's dots — not to the network.\n\nWe repeat the loop a few hundred times. Slowly, noise becomes a real image. It has the photo's shapes, and the painting's texture." },

  { file: "slides/div7-today.html", label: "Part 7 · Limits & today",
    notes: "Part 7, the last one.\n\nWhere does this method break? How does it relate to today's tools? And what about the ethics?" },

  { file: "slides/18-limits.html", label: "Four limits",
    notes: "It is a foundational paper. But it has real limits. And naming them shows you understand it.\n\nOne: it is slow. Every image needs hundreds of rounds. Today's tools do it in one shot. Two: its idea of style is narrow. It catches texture and color. It misses composition, meaning, and intent.\n\nThree: it can't do video directly. Run each frame alone, and the texture flickers. You need extra rules to keep frames steady. Four: shape and style never split cleanly. Even the authors admit that. It is only a rough split." },

  { file: "slides/19-modern.html", label: "How it relates to today",
    notes: "So how does this relate to today's tools? Students ask this the most. The honest answer: same goal, different method.\n\nThe 2015 method edits one image, dot by dot. It trains nothing. Today's tools work differently. Think of the tools behind those Ghibli pictures. They change the image-maker itself. They use huge data, or a small style add-on. They are fast and flexible. But they are harder to look inside.\n\nStill, one thread connects them all. Inside a network, separate what-it-is from how-it-looks. Then recombine." },

  { file: "slides/20-ethics.html", label: "Art & responsibility",
    notes: "Let's separate the technology from how we use it. The 2015 paper is science. It just shows what is possible. The big products today are a separate choice.\n\nThat choice raises the real questions. An artist's credit. Their consent. Their income. This matters most when a tool copies a personal style at scale — from work it scraped off the internet.\n\nSo keep two things apart. How the method works is one conversation. How responsibly we use it is another." },

  { file: "slides/21-questions.html", label: "Discussion Q1–Q7",
    notes: "Around thirty questions came in on the discussion board for this paper. I grouped them into seven themes. And I already wove each one in next to its concept. So this is a quick map, not a new lecture.\n\nQuickly. You don't need this exact network — just one with good visual sense. The separation is practical, not philosophical. The Gram matrix keeps texture but loses layout, and average pooling gives smoother edits. Video needs extra work to stop flicker. The Ghibli tools share the goal, but they change the model, not one image. Sound can work, but it needs its own setup. And on the art side: big access gains, but real credit, consent, and income questions.\n\nI'm happy to go deeper on any of these." },

  { file: "slides/22-takeaway.html", label: "Key Takeaway",
    notes: "Let me squeeze the whole talk into one sentence. People trained a network just to recognize objects. But it already held something more. It held a way to separate and recombine shape and style. And it needed no new training at all.\n\nWe read shape from the deep layers. We read style from those \"what-goes-together\" tables. Then we adjust the picture's dots to satisfy both.\n\nThat is the real contribution. The ability was already sitting inside the network. And it became the ancestor of every style tool we use today." },

  { file: "slides/23-references.html", label: "References & Thanks",
    notes: "These are the references. The original paper. The network it builds on. And the later work that made the idea faster and more flexible.\n\nThank you very much. I'm happy to take your questions." },
];
