import React from "react";
import "../styles/ArtGallery.css";
import "../styles/Projects.css";
import "../styles/ProjectLog.css";
import FadeInSection from "./FadeInSection";
import { Link, useParams } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import InstagramIcon from "@mui/icons-material/Instagram";

const projectLogs = {
  "pc": {
    title: "Building my first PC: the Rei build",
    date: "May 2023",
    description: "My first build with an AMD Ryzen 7 5800X and an RTX 4070 Ti. This was made with the intention of high-end video gaming, game development, and machine learning.",
    image: "/assets/hardware/pc/images/header.png",
    logs: [
      {
        title: "0. where it started",
        content: [
          { type: "text", value: "I didn't pick white because it was trending. I picked white because of Rei Ayanami. If you know, you know. Neon Genesis Evangelion has this whole color language around Rei: white plugsuit, pale skin, quiet and a little strange. I wanted the build to feel like that. Something cold but also clean." },
          { type: "text", value: "I even put a Rei figure inside the case once it was done, tucked in the corner behind the GPU. That aesthetic decision made everything else downstream easier. White case, white motherboard shroud, white pump head on the AIO, white GPU cooler. Once you commit to a standard, you stop second-guessing individual parts." },
          { type: "image", value: "/assets/hardware/pc/images/extra.png" }
        ]
      },
      {
        title: "1. picking parts",
        content: [
          { type: "text", value: "Start with PCPartPicker. Seriously, use it before you buy a single thing. It checks compatibility automatically and tracks price history so you know if something is on sale or just perpetually listed at a fake discount." },
          { type: "text", value: "The most important compatibility relationship is CPU to motherboard. They have to share the same socket. I was on AMD's AM4 platform, so my Ryzen 7 5800X and NZXT N7 B550 board just work together without any adapters." },
          { type: "list", title: "Complete list of my parts:", items: [
            "CPU: AMD Ryzen 7 5800X, 8 cores",
            "Cooler: NZXT Kraken Z63 RGB, 280mm AIO liquid cooler",
            "Motherboard: NZXT N7 B550, white shroud",
            "RAM: Corsair Vengeance RGB Pro, 32GB DDR4-3200",
            "Storage: Samsung 970 Evo Plus 1TB NVMe",
            "GPU: Gigabyte AERO OC RTX 4070 Ti",
            "Case: HYTE Y60",
            "PSU: EVGA SuperNOVA 850W Gold (SFX form factor)",
            "Fans: Lian Li Uni Fan SL, mix of 120mm and 140mm"
          ]}
        ]
      },
      {
        title: "2. the case",
        content: [
          { type: "text", value: "The HYTE Y60 is the whole reason this build looks the way it does. The front and right side panels are one continuous wraparound piece of tempered glass. The inside of the case is the display." },
          { type: "text", value: "Before I even installed a single part, I sat and thought about where every cable was going to run." },
          { type: "tip", value: "Buy white or braided cables that match your theme. Use a lot of velcro tape to tie them all together." },
          { type: "image", value: "/assets/hardware/pc/images/extra2.png" }
        ]
      },
      {
        title: "3. motherboard outside the case first",
        content: [
          { type: "text", value: "This is the move that separates a calm build from a frustrating one. Before the board goes into the case, do this on the box it came in:" },
          { type: "list", items: [
            "Seat the CPU (lift the lever, drop it in, it only fits one way, never force it)",
            "Install the RAM (push down until both clips click, do it with some force, they resist)",
            "Slot in the NVMe SSD (tiny M.2 stick, goes in at an angle, screw it flat)"
          ]},
          { type: "text", value: "Doing this on a flat surface with good lighting means you're not doing it blind inside a case. The CPU especially: you get one shot before you're bending pins." },
          { type: "tip", value: "Ground yourself before touching anything. Static discharge can kill components silently and you won't know until the first boot fails." }
        ]
      },
      {
        title: "4. the AIO cooler",
        content: [
          { type: "text", value: "The Kraken Z63 is a 280mm radiator, meaning it has two 140mm fans attached to it. It mounts to the top of the Y60. The hoses attach to the CPU block and route up to the radiator." },
          { type: "text", value: "The order matters: mount the fans to the radiator first, then mount the radiator to the case, then route the hoses down to the CPU. Don't do it the other way around or you'll be twisting the hoses in awkward angles." },
          { type: "text", value: "The CPU block has thermal paste pre-applied. Don't add more unless you clean it off first." }
        ]
      },
      {
        title: "6. the GPU",
        content: [
          { type: "text", value: "The RTX 4070 Ti AERO OC is a triple-fan card and it is big. It seats in the top PCIe x16 slot. Push it in until you hear the clip at the end of the slot click. Then screw it to the case's expansion bracket at the back." },
          { type: "text", value: "The Y60 has a built-in GPU support bracket because HYTE knows that a card this heavy will physically sag over time and stress the slot. Use it. It takes two minutes to clip in." },
          { type: "text", value: "The GPU needs two 8-pin PCIe power connectors from the PSU. Route those cables so they enter from the side closest to the case edge, not across the face of the GPU where they'll be visible through the glass." },
          { type: "image", value: "/assets/hardware/pc/images/extra3.png" }
        ]
      },
      {
        title: "7. fans",
        content: [
          { type: "text", value: "Lian Li Uni fans are the cleanest fan solution I've found for a build like this. They daisy-chain: each fan connects to the next, and one cable runs back to the controller. For a case where cables are visible, going from eight individual cables to two is significant." },
          { type: "text", value: "I ran 120mm fans at the top (mounted to the radiator) and 140mm fans on the side panel. The airflow direction matters: top fans exhaust out, side fans bring air in across the GPU." },
          { type: "tip", value: "Check which way airflow goes before you mount fans. There's a small arrow on the frame showing airflow direction. It's easy to install them backwards." }
        ]
      },
      {
        title: "8. first boot",
        content: [
          { type: "text", value: "This is the moment. Everything is in. You plug in the monitor, keyboard, and power. You press the button." },
          { type: "text", value: "Either something happens or nothing does." },
          { type: "text", value: "Mine worked on the first try although I was really terrified it would not. I genuinely sat back and stared for about a minute." },
          { type: "text", value: "The only advice I would give here is to be very meticulous with each part. I advise following a YouTube tutorial closely and/or instructions from whatever AI you prefer. Do not do guesswork and document everything. It helps when things fall apart." },
          { type: "text", value: "Anyway, after that Windows was installed in twelve minutes and then GPU drivers from Nvidia's site." }
        ]
      },
      {
        title: "How it looks now",
        content: [
          { type: "text", value: "I like this build especially because it reads quiet and deliberate, the same way Rei does. It's not screaming for attention with aggressive RGB. It just sits there looking cold, and if you look close enough you notice the figure, and then you either get it or you don't." },
          { type: "text", value: "That's the build." }
        ]
      }
    ]
  },
  "mom-magnet": {
    title: "Building a fridge magnet that misses you when you don't call your mom",
    date: "December 2026",
    description: "I wanted to call my mom more, so I built an e-ink fridge magnet with a little creature inside who walks away from me the longer I don't.",
    badge: { text: "Code on GitHub", href: "https://github.com/gazijarin/call-mom-magnet" },
    video: "/assets/hardware/mom-magnet/magnet.mp4",
    videoLabel: "The magnet on a fridge. The creature drifts away day by day, then comes back with hearts when a phone taps the magnet and calls Mom",
    imageCaption: "on my fridge, sped up so you don't have to wait twelve days",
    heroStyle: { maxWidth: "80%", margin: "40px auto" },
    logs: [
      {
        title: "0. where it started",
        content: [
          { type: "text", value: "I don't call my mom as much as I should. I wanted something in my apartment that would make me feel a little guilty about it, and the fridge is the one place I walk past every single day." },
          { type: "text", value: "The idea is that there's a creature living in the magnet. Right after I call my mom she's up close to the screen with hearts around her head, and then every day I don't call, she walks a bit further down this empty backrooms hallway. By day five she's tiny and crying. By day ten she's gone through the doorway at the end and it's just a hallway with a flickering light, which honestly makes me feel terrible, so it works." },
          { type: "text", value: "To get her back I tap my phone on the little heart on the front. That calls my mom, and the magnet sees that I called and brings her back." }
        ]
      },
      {
        title: "1. the parts",
        content: [
          { type: "text", value: "Same as my other builds, I'm listing these the way I'd want someone to explain them to me." },
          { type: "list", items: [
            "The brain and the screen: Elecrow CrowPanel 4.2\" e-paper. It's an ESP32-S3 (a tiny computer with WiFi) that comes with the screen already attached, so there's no wiring between the two. E-paper is the same kind of screen a Kindle has. It only uses power when the picture changes, which is what makes a battery-powered magnet possible at all.",
            "The battery: a 2000mAh LiPo. It's flat, so it hides behind the screen. My rough guess is a few months per charge.",
            "The tap: an NTAG215 NFC sticker, 25mm. Get the anti-metal kind. Regular NFC stickers don't work well when they're sitting on metal, and a fridge is a lot of metal.",
            "The magnets: six of them, 10 x 3mm. They're small but they snap together hard enough to chip, so glue them in one at a time and keep the others far away.",
            "The case: two 3D printed pieces, a frame for the front and a back that clicks into it.",
            "Everything else: soldering iron, heat-shrink tubing, super glue."
          ]},
          { type: "tip", value: "Before you build anything, stick a loose magnet on your fridge. A lot of stainless steel doors aren't actually magnetic. If yours isn't, try the side." }
        ]
      },
      {
        title: "2. how it works",
        content: [
          { type: "text", value: "I assumed the magnet and my phone would have to talk to each other somehow, but they never do. The NFC sticker doesn't even have anything saved on it. My iPhone just recognizes that specific sticker and runs a shortcut, and the shortcut does two things: it writes the word \"called\" to a free website called Adafruit IO, and then it calls my mom. The magnet checks that same website over WiFi." },
          { type: "diagram", value: "  [ iPhone ]  -- tap -->  [ NFC sticker ]\n      |\n      |  runs a shortcut\n      |\n      +-->  calls my mom\n      |\n      +-->  writes \"called\"  -->  [ Adafruit IO ]\n                                        |\n                                        |  checked over WiFi\n                                        v\n                                   [ magnet ]" },
          { type: "text", value: "To save battery it's asleep almost the whole time. During the day it wakes up every five minutes so she can blink, and every thirty minutes it checks if I've called. At night it only checks every three hours and she doesn't blink, because she's asleep too." }
        ]
      },
      {
        title: "3. the art",
        content: [
          { type: "text", value: "There are 20 different screens for how far away she is, and each one has a second version where she blinks, or cries, or one of the ceiling lights flickers. Only a small part of the picture is different between the two, so the screen can swap them quickly without doing that full black flash e-paper does." },
          { type: "image", value: "/assets/hardware/mom-magnet/days.png", alt: "Day 0, day 5 and day 10" },
          { type: "text", value: "This is day 0, day 5 and day 10. The screen is 400 x 300 and everything is only black or white. If you zoom in, all the grey in the hallway is just tiny dots." },
          { type: "text", value: "And here's every screen in a row, the way they look before they go on the magnet:" },
          { type: "image", value: "/assets/hardware/mom-magnet/story.gif", alt: "The creature starts happy and close, then drifts down an empty hallway until she's gone" }
        ]
      },
      {
        title: "4. things that went wrong",
        content: [
          { type: "text", value: "There are two versions of the same board: Elecrow sells a v1.0 and a v1.2 under the exact same name, and they have completely different screen chips inside. They even disagree on how to say \"I'm busy\". One turns a pin on while it's working and the other turns it off. Mine is the v1.2, which also needs an extra pin powered on before the screen does anything. If yours stays blank, check which version you have first." },
          { type: "text", value: "It kept getting the wrong time: the board doesn't know what time it is, so it has to ask the internet. Sometimes the answer it got back was a saved copy from a few minutes earlier. That matters when the whole project is about how long it's been since something happened. The fix was adding a different number to the end of every request so it never gets an old answer." },
          { type: "text", value: "The battery didn't fit: the battery comes with a PH2.0 plug and the board has an SH1.0 socket, which is much smaller. So the battery's plug has to come off and a new one gets soldered on." },
          { type: "tip", value: "Cut the battery wires one at a time. If you cut both at once the scissors connect them and short the battery. And check plus and minus against the markings on the board, because the wire colors don't always match." }
        ]
      },
      {
        title: "5. the case",
        content: [
          { type: "text", value: "I wanted it to look thin, but there's a battery and six magnets that have to go somewhere. So the frame on the front is slim, and everything thick is in a smaller box behind the screen where you can't see it from the front. It ends up looking like it's floating a little bit off the fridge." },
          { type: "image", value: "/assets/hardware/mom-magnet/inside.png", alt: "The layers of the case: frame, board, battery, back and magnets" },
          { type: "text", value: "The NFC sticker goes on the inside, right behind the heart. The plastic there is under a millimeter thick so the phone can still read it." }
        ]
      },
      {
        title: "6. if you want to make one",
        content: [
          { type: "text", value: "I put all of it on my GitHub: the code, the art, the files for the case, and the steps in order. You can swap in your own character if you want, or make it about someone other than your mom. I'd just ask that you don't sell her." },
          { type: "text", value: "Also, call your mom." }
        ]
      }
    ]
  },
  "cyborg-eye": {
    title: "Building a cyborg eye out of my own eye",
    date: "October 2026",
    description: "I filmed my own eye, turned it into pixels, and put it on a tiny round screen that blinks, winks, and looks where I'm turning my head.",
    image: "/assets/hardware/cyborg-eye/header.jpg",
    imageCaption: "me and my other eye",
    heroStyle: { maxWidth: "60%", margin: "40px auto" },
    logs: [
      {
        title: "0. where it started",
        content: [
          { type: "text", value: "I've always liked cyborg characters, but the eye is usually just a glowing red dot. I wanted one that looked like it used to be my actual eye before something happened to it." },
          { type: "text", value: "So I propped up my phone, filmed my eye for about a minute while I blinked and looked around and winked, and used that footage for everything. The screen is 32mm across, so the eye on it is about life size." },
          { type: "video", value: "/assets/hardware/cyborg-eye/eye.mp4", label: "The pixel eye blinking, glancing left and right, smiling and winking", maxWidth: "420px" },
          { type: "text", value: "This is what plays on it. Those are all my real blinks." }
        ]
      },
      {
        title: "1. the parts",
        content: [
          { type: "text", value: "This one has a surprisingly short parts list, because the main board does almost everything." },
          { type: "list", items: [
            "The brain and the screen: Waveshare ESP32-S3 Touch LCD 1.28. It's a round 240 x 240 screen with the computer already on the back of it. It also has a motion sensor built in, which I ended up using a lot more than I expected.",
            "The battery: a small square LiPo, about 25mm on each side. It goes behind my ear instead of on my face, I'll get to that.",
            "The housing: 3D printed in one piece, plus a cap that presses into the back so the electronics never touch my skin."
          ]}
        ]
      },
      {
        title: "2. making it look like a cyborg",
        content: [
          { type: "text", value: "I wrote a Python script that takes frames from the video and restyles them. First it flattens the colors so it looks like anime shading, then it turns everything into chunky pixels, then it cools the colors down, then it replaces my iris with a grey one that has a sharper pupil. You can watch it happen one step at a time here:" },
          { type: "video", value: "/assets/hardware/cyborg-eye/build-log.mp4", label: "The eye changing step by step, from phone video to finished cyborg eye", maxWidth: "480px" },
          { type: "text", value: "The black squares are fake dead pixels. I added four of them so the screen looks damaged, and they stay in the same spot in every frame, the way real ones would." },
          { type: "text", value: "The hardest part was the eyelashes. Once you shrink them down to pixels that big, they just turn into a grey smudge. I had to make the script treat the lashes separately, so each pixel there ends up as mostly lash or mostly skin instead of a blend of the two." }
        ]
      },
      {
        title: "3. the animation",
        content: [
          { type: "text", value: "The whole thing is only eight pictures. Everything the eye does is just those eight shown in a different order." },
          { type: "image", value: "/assets/hardware/cyborg-eye/frames.png", alt: "The eight frames: open, half, low, closed, look left, look right, smile and wink" },
          { type: "text", value: "A blink is five of them in a row, and it takes about a fifth of a second:" },
          { type: "code", value: "void blink() {\n  const uint16_t *seq[] = {eye_half, eye_low, eye_closed,\n                           eye_low, eye_half};\n  const uint16_t ms[] = {30, 30, 60, 40, 40};\n  play(seq, ms, 5);\n}" },
          { type: "tip", value: "Make the timing random. Mine blinks every 2.5 to 6 seconds, and about one in five times it blinks twice. If it's perfectly regular it looks like a screensaver." }
        ]
      },
      {
        title: "4. making it follow my head",
        content: [
          { type: "text", value: "When you turn your head, your eyes actually move first and your head catches up. You never think about it, but it looks wrong when it's missing." },
          { type: "text", value: "So the motion sensor checks how fast I'm turning. If I start turning left, the eye looks left right away. The tricky case is turning back to the front, because technically that's a turn to the right, and you don't want it to look right. So the code keeps track of which way I was facing and lets the eye go back to the middle instead." },
          { type: "text", value: "If I'm not moving it still looks around on its own every so often. It smiles sometimes, and every minute or so it winks." }
        ]
      },
      {
        title: "5. the housing",
        content: [
          { type: "text", value: "The first version was a round cap with some flat circuit lines coming off it. It held the screen fine but it looked like a gadget stuck to a face, and I wanted it to look like it was growing out of one." },
          { type: "image", value: "/assets/hardware/cyborg-eye/evolution.jpg", alt: "Three versions of the housing, from a plain cap to branching tendrils" },
          { type: "text", value: "By the third version it had these thick tendrils coming out of the cup toward my ear, my eyebrow and my cheek, with thinner circuit lines branching off between them. The whole shape is made by code too. It's wrapped around a rough model of my head so that it curves the way my face does." },
          { type: "video", value: "/assets/hardware/cyborg-eye/turntable.mp4", label: "The 3D printed housing spinning around", maxWidth: "480px" }
        ]
      },
      {
        title: "6. where the battery goes",
        content: [
          { type: "text", value: "I didn't want a battery sitting on my face, both for the weight and because it's a battery on my face. It hangs behind my ear in a little pod with a hook, kind of like the end of a pair of glasses, and one thin cable runs from there to the eye." },
          { type: "text", value: "It also means nothing pulls on the eyepiece when I talk. There's no power switch, I just unplug the cable." },
          { type: "tip", value: "If you're going to film a screen, check it on your phone camera first. Mine is set so the backlight flickers 20,000 times a second, which is fast enough that the camera doesn't pick up those dark bands." }
        ]
      },
      {
        title: "How it looks now",
        content: [
          { type: "text", value: "It's a bit unsettling to hold your own eye and have it wink at you, but I think that means it came out right." }
        ]
      }
    ]
  },
  "grass-cyberdeck": {
    title: "Grass Cyberdeck build",
    date: "May 2026",
    description: "I wanted a tiny computer that played old Pokemon, lived inside a wooden box, and looked like something a forest witch would own if forest witches did retro emulation.",
    badge: { text: "Featured in Teen Vogue", href: "https://www.teenvogue.com/story/diy-cyberdecks-newest-analog-trend-taking-social-media" },
    image: "/assets/hardware/grass-cyberdeck/header.JPG",
    imageCaption: "the first time it booted Pokemon, lid open, moss not even glued in yet",
    heroStyle: { maxWidth: "60%", margin: "40px auto" },
    logs: [
      {
        title: "0. where it started",
        content: [
          { type: "text", value: "I didn't set out to build a \"cyberdeck.\" I set out to play Pokemon Red in a way that felt like mine. Everyone has the games on their phone. That's exactly why I didn't want them on my phone. I wanted to open a little wooden box, see a screen glow up out of a bed of moss, and play the same game I played as a kid but through something I'd actually made with my hands." },
          { type: "text", value: "I'm not a hardware person. The plan was an 8 x 5 x 3 inch wooden keepsake box (the kind sold for jewelry), stuffed with just enough computer to run Game Boy games, and decorated like a tiny terrarium." },
          { type: "text", value: "A handheld that's also a houseplant." }
        ]
      },
      {
        title: "1. the parts",
        content: [
          { type: "text", value: "I'm listing these the way I wish someone had explained them to me, because I bought the wrong version of two things before I understood what I was looking at." },
          { type: "list", items: [
            "The brain: Raspberry Pi 3B+. I started out wanting the tiny Pi Zero 2W, and honestly it would have run Pokemon fine. I switched to the 3B+ because the power board I wanted attaches more reliably to it, and because I figured I might want the headroom later.",
            "The power: PiSugar 3 Plus. This is the part that makes it portable. It's a 5000mAh battery that clips onto the back of the Pi using little spring-loaded pogo pins (no soldering, no GPIO pins used up). It charges over USB-C and does a clean safe-shutdown so you don't corrupt your save file by yanking the power. This gets you something like 8–10 hours.",
            "The screen: Hosyond 5\" DSI touchscreen. Connects to the Pi with a flat ribbon cable instead of a bulky HDMI plug, which matters a lot when you're trying to close a small lid. More on the word \"touchscreen\" later.",
            "The keyboard: Rii Mini Bluetooth keyboard. About the size of a deck of cards. The keys are tiny. You're not writing essays on this. You're typing the occasional command. It's perfect for that and miserable for anything more.",
            "The controller: 8BitDo Micro. A pocket-sized Bluetooth gamepad. This is what you actually play with. It's the size of a stick of gum and it's genuinely good.",
            "The decoration: preserved reindeer moss and sheet moss. Two kinds. Flat moss as a carpet, fluffy moss to fill the corners.",
            "The box: a wood keepsake box with a Tree of Life carved into the lid, which felt thematically perfect for something I was about to fill with moss."
          ]}
        ]
      },
      {
        title: "2. the layout",
        content: [
          { type: "text", value: "There's no real \"circuit\" here the way a soldered project has one. That's the funny thing about this build. Once I dropped the idea of a wired voltmeter, almost every connection is either a clip-on or wireless." },
          { type: "diagram", value: "LID  ┌───────────────────────────────┐\n     │   [ Hosyond 5\" screen ]        │\n     └───────────────┬───────────────┘\n                     │ DSI ribbon cable\n                     │ (round the hinge)\nBASE ┌───────────────┴───────────────┐\n     │  [ Pi 3B+ ]                    │\n     │     ↑ pogo pins (no cable)     │\n     │  [ PiSugar 3 Plus battery ]    │\n     │     ↑ USB-C charging           │\n     │                                │\n     │  ((( Bluetooth )))             │\n     │     → Rii keyboard             │\n     │     → 8BitDo Micro             │\n     │     → headphones               │\n     │                                │\n     │  moss everywhere else          │\n     └────────────────────────────────┘" },
          { type: "text", value: "Screen in the lid, brain in the base, ribbon cable bending around the hinge between them, everything else talking over Bluetooth or just sitting there looking nice." }
        ]
      },
      {
        title: "3. things that went wrong",
        content: [
          { type: "text", value: "The assembly plan was clean. Reality was not. Here's the actual order things went wrong, because the wrong turns are the only useful part of a build log." },
          { type: "text", value: "The card reader: My MacBook has an SD slot but my microSD didn't come with the adapter, and I didn't own a USB stick either. The entire project sat in a pile on my desk for two days waiting on an $8 dongle. Order the boring connecting parts first, before the exciting parts, because the exciting parts are useless without them." },
          { type: "text", value: "The ribbon cable was too short: The screen came with a 10cm DSI cable. That sounds like plenty until you remember the screen is in the lid and the Pi is in the base and the cable has to bend around a hinge. 10cm pulled tight. I had to order a 20cm one and wait again." },
          { type: "text", value: "The WiFi nearly broke me: The Pi refused to connect, wouldn't even scan for networks. The answer was that the Pi won't touch WiFi at all until you set the WLAN country code. One setting buried in a menu. Once I set it to US and dropped a wifikeyfile.txt onto the boot partition, it grabbed an IP address on the next reboot." },
          { type: "text", value: "The keyboard pretended to charge: I plugged the keyboard into the Pi to use it over USB and it just glowed red and did nothing as an input. Turns out red meant charging, not connecting. It needed to be switched into the right mode." },
          { type: "text", value: "And then, after all of it (the card reader, the cable, the touch dead-end, the WiFi country code, the keyboard mode), I dragged a Pokemon Red file into a folder over my home network, restarted the menu, and there it was. Game Boy category. One game in it. I pressed A on a gamepad the size of my thumb and the title screen came up on a screen sitting in a wooden box on my desk." },
        ]
      },
      {
        title: "4. why a cyberdeck, though",
        content: [
          { type: "text", value: "The word \"cyberdeck\" comes from cyberpunk fiction. In William Gibson's Neuromancer, a \"deck\" was the console hackers jacked into to enter cyberspace. I wrote my grade 12 English paper on that book, so when the maker community claimed the name, it already felt like mine. They ran with it, and now a cyberdeck means a custom-built, often deliberately rugged or weird personal computer. Not a laptop. Not a thing you bought. A thing you assembled, that does exactly what you want and nothing you don't, and that looks like you." },
          { type: "text", value: "That's the actual appeal, and it took building one to feel it. Every device I own is a sealed black rectangle. I can't open my phone. I can't see how my laptop works. They're all identical to everyone else's and designed to be replaced, not repaired, not understood. A cyberdeck is the opposite of that on every axis. It shows its seams. You can open it. When something breaks you fix the specific thing that broke." },
          { type: "text", value: "And then there's the moss, which is the part people raise an eyebrow at. Cyberpunk is usually all chrome and neon and rain. But I kept thinking about the opposite: what tech looks like when something living grows over it. There's a whole softer cousin of cyberpunk called solarpunk that's about exactly this: technology and nature not at war. A circuit board in a bed of moss isn't a contradiction. It's a little argument that the future doesn't have to be cold. My computer has a houseplant in it. I think that's the most honest thing I've ever built." }
        ]
      },
    ]
  },
  "led-bracelet": {
    title: "a Sound-Reactive LED Bracelet",
    date: "April 2026",
    description: "I wanted to build a wearable, sound-reactive LED bracelet that pulses to music in real-time for Coachella.",
    image: "/assets/hardware/led-bracelet/header.jpg",
    imageCaption: "right after i got it working, before the design",
    reelsLink: "https://www.instagram.com/gazisj/reel/DXJyl1CkQxB/",
    logs: [
      {
        title: "0. where it started",
        content: [
          { type: "text", value: "For Coachella, everyone shows up with their fits planned out for weeks and I wanted something that felt actually mine. So I thought: what if it's something that reacted to the music in real time?" },
          { type: "text", value: "I'm a Computer Science student so I figured okay, how hard can hardware be. I write code every day. A microcontroller is basically just a tiny computer right. Wrong. Well, kind of wrong. The coding part was genuinely easy. Everything else humbled me pretty fast." },
          { type: "text", value: "The vision was simple: a bracelet that pulses and lights up to whatever music is playing around it. Wear it at night, looks insane under stage lights, and costs less than a festival food order." }
        ]
      },
      {
        title: "1. the parts",
        content: [
          { type: "text", value: "I want to be upfront, I did not know what half of these things were when I ordered them. I'm listing them the way I wish someone had listed them for me. Everything here is cheap, ships fast on Amazon, and most of the tools you buy once and reuse forever." },
          { type: "list", items: [
            "The brain: Seeed Studio XIAO RP2040. This is your microcontroller. Think of it like a Raspberry Pi but smaller than a stick of gum. It runs your code and talks to everything else.",
            "The lights: DIYmall WS2812B 8-bit LED Ring. Eight individually addressable RGB LEDs arranged in a circle. Each one can be any color independently.",
            "The microphone: MAX4466 Electret Microphone Amplifier. This little blue board picks up sound from the air and converts it into a voltage signal your microcontroller can read.",
            "The battery: EEMB 3.7V 350mAh LiPo. Flat pouch battery, rechargeable. Small enough to sit on the underside of a bracelet band.",
            "The charger: HiLetgo TP4056 Type-C. This little board sits between your battery and your microcontroller. Plug USB-C into it and it charges the battery safely."
          ]},
          { type: "tip", value: "The soldering iron is the one thing worth spending a little more on -- get a Pinecil. Everything else is whatever's cheapest." }
        ]
      },
      {
        title: "2. the circuit",
        content: [
          { type: "text", value: "This is the whole thing. Seriously, it is not complicated once you see it drawn out." },
          { type: "diagram", value: "                   +------------------+\n                    |   XIAO RP2040    |\n    +----------+    |                  |\n    | MAX4466  |    |  3V3 <-- VCC     |\n    |  (mic)   |    |  GND <-- GND     |\n    |          |    |  A0  <-- OUT     |\n    +----------+    |                  |\n                    |  VCC --> 5V      |\n    +----------+    |  GND --> GND     |    +-----------+\n    | WS2812B  |    |  D1  --> DIN     |    |  TP4056   |\n    | LED Ring |    |                  |    | (charger) |\n    +----------+    |  VIN <-- OUT+    |    |           |\n                    |  GND <-- OUT-    |    | B+ <-- battery red  |\n                    +------------------+    | B- <-- battery blk  |\n                                           +-----------+" },
          { type: "text", value: "That's it. Six connections for the mic and LED ring, four connections for the battery and charger. Ten solder joints total." },
          { type: "text", value: "The mic reads sound as an analog voltage on pin A0. The code samples that voltage really fast, figures out how loud it is, and tells the LED ring how many lights to turn on and what color." }
        ]
      },
      {
        title: "3. soldering",
        content: [
          { type: "text", value: "I had never soldered before this. My mental image of it was something you needed years of practice for, like some specialized trade skill." },
          { type: "text", value: "It is not that. It is closer to using a really precise hot glue gun. The iron melts a metal called solder onto two surfaces and when it cools, those surfaces are permanently connected both physically and electrically." },
          { type: "text", value: "The thing that actually helped me was understanding what a good joint looks like versus a bad one. Good joints are shiny and smooth, kind of volcano shaped. Bad joints are dull and grey and crumbly looking. If yours looks dull just reheat it for two seconds and it fixes itself. You can always redo it." },
          { type: "tip", value: "Tin both surfaces before joining them. Tinning means coating each surface with a thin layer of solder before you connect them. Once both surfaces are pre-coated, joining them is just touching them together and applying heat for two seconds." }
        ]
      },
      {
        title: "4. the code",
        content: [
          { type: "text", value: "If you are a CS student this part will feel like home. It is basically just: read a value, map it to a range, update some LEDs." },
          { type: "code", value: "#include <Adafruit_NeoPixel.h>\n\n#define MIC_PIN     A0\n#define LED_PIN     D1\n#define NUM_LEDS    8\n#define SAMPLE_WINDOW   50\n#define NOISE_FLOOR     10\n#define SMOOTHING       0.25f\n\nAdafruit_NeoPixel ring(NUM_LEDS, LED_PIN, NEO_GRB + NEO_KHZ800);\nfloat smoothedLevel = 0;\n\nvoid setup() {\n  ring.begin();\n  ring.setBrightness(80);\n  ring.show();\n}\n\nvoid loop() {\n  unsigned long start = millis();\n  int minVal = 1023, maxVal = 0;\n\n  while (millis() - start < SAMPLE_WINDOW) {\n    int sample = analogRead(MIC_PIN);\n    if (sample > maxVal) maxVal = sample;\n    if (sample < minVal) minVal = sample;\n  }\n\n  int peakToPeak = max(0, (maxVal - minVal) - NOISE_FLOOR);\n  smoothedLevel = smoothedLevel * (1.0f - SMOOTHING)\n                + (float)peakToPeak * SMOOTHING;\n\n  int litLEDs = map((int)smoothedLevel, 0, 300, 0, NUM_LEDS);\n  litLEDs = constrain(litLEDs, 0, NUM_LEDS);\n\n  ring.clear();\n  for (int i = 0; i < litLEDs; i++) {\n    float t = (float)i / (NUM_LEDS - 1);\n    uint8_t r = (uint8_t)(t * 255);\n    uint8_t g = (uint8_t)((1.0f - t) * 200);\n    ring.setPixelColor(i, ring.Color(r, g, 0));\n  }\n  ring.show();\n}" },
          { type: "text", value: "The smoothing value is the most interesting part to play with. Low smoothing and the LEDs are super reactive and jumpy. High smoothing and they kind of breathe and flow. I landed on 0.25 which feels natural without being chaotic. The 300 in the map function is your calibration number. Open the serial plotter in Arduino IDE, make noise, watch the peaks, adjust that number to match what you actually see." }
        ]
      },
      {
        title: "5. the aesthetic problem",
        content: [
          { type: "text", value: "Here is the honest part. When I first got it working it looked terrible. White elastic band, components stuck on with hot glue blobs, wires going in every direction, electrical tape patches everywhere. It worked but it looked like something from a middle school science fair." },
          { type: "text", value: "For Coachella that is not good enough." },
          { type: "text", value: "The fix was mostly about discipline rather than buying more stuff. I redid the whole assembly with one rule: if you can see it from the top, it has to look intentional. Every wire got rerouted to the underside of the band and tacked down flat with thin strips of black tape. The hot glue blobs came off and got replaced with E6000 adhesive which dries clear and holds way stronger. I painted every solder joint with liquid electrical tape from Home Depot, which dries black and flexible and makes everything look like it came off a factory line." }
        ]
      },
      {
        title: "6. what i learned",
        content: [
          { type: "text", value: "Hardware has a different failure mode than software. In software when something breaks there is usually a stack trace, an error message, some breadcrumb pointing you somewhere. In hardware something just does not work and you have to reason backwards from nothing. The LED ring did not light up on battery power for a while and the answer turned out to be that the VCC pin on the XIAO only gets 5V when USB is connected. Switching to the 3V3 pin fixed it." },
          { type: "text", value: "The other thing is that small batteries die fast. 350mAh sounds like a number until you realize eight LEDs at full brightness can drain it in under ten minutes. Dropping brightness from 150 to 80 in the code tripled battery life." },
          { type: "text", value: "If you are a Computer Science person who has never done hardware before, the gap is smaller than it looks. The hard part is debugging without a console, which is just a different muscle you have not built yet." }
        ]
      }
    ]
  }
};

const ProjectLog = () => {
  const { projectId } = useParams();

  const renderContent = (content) => {
    return content.map((item, i) => {
      switch (item.type) {
        case "text":
          return <p key={i} className="article-text">{item.value}</p>;
        case "image":
          return (
            <div key={i} className="article-image-container">
              <img src={item.value} alt={item.alt || "Project detail"} className="article-image" />
            </div>
          );
        case "video":
          return (
            <div key={i} className="article-image-container" style={{ maxWidth: item.maxWidth }}>
              <video
                src={item.value}
                poster={item.value.replace(".mp4", "-poster.jpg")}
                aria-label={item.label}
                className="article-image"
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>
          );
        case "list":
          return (
            <div key={i} className="article-list-container">
              {item.title && <div className="article-list-title">{item.title}</div>}
              <ul className="article-list">
                {item.items.map((li, j) => <li key={j}>{li}</li>)}
              </ul>
            </div>
          );
        case "tip":
          return <div key={i} className="article-tip">{item.value}</div>;
        case "code":
          return (
            <div key={i} className="article-code-container">
              <pre className="article-code">
                <code>{item.value}</code>
              </pre>
            </div>
          );
        case "diagram":
          return (
            <div key={i} className="article-diagram-container">
              <pre className="article-diagram">{item.value}</pre>
            </div>
          );
        default:
          return null;
      }
    });
  };

  if (!projectId || !projectLogs[projectId]) {
    return (
      <div className="project-log-page">
        <div className="section-header">
          <Link to="/" className="back-button">
            <ArrowBackRoundedIcon />
          </Link>
          <span className="section-title">/ project not found</span>
        </div>
      </div>
    );
  }

  const project = projectLogs[projectId];

  return (
    <div className="project-log-page">
      <div className="section-header">
        <Link to="/" className="back-button">
          <ArrowBackRoundedIcon />
        </Link>
        <span className="section-title">/ project log</span>
      </div>
      
      <FadeInSection delay="200ms">
        <div className="project-log-header">
          <h1 className="project-log-title">{project.title}</h1>
          
          {(project.image || project.video) && (
            <div className="project-log-hero-wrapper" style={project.heroStyle || {}}>
              <div className="project-log-hero-container">
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.video.replace(".mp4", "-poster.jpg")}
                    aria-label={project.videoLabel}
                    className="project-log-hero"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                  />
                ) : (
                  <img src={project.image} alt={project.title} className="project-log-hero" />
                )}
              </div>
              {project.imageCaption && (
                <p className="project-log-hero-caption">{project.imageCaption}</p>
              )}
            </div>
          )}

          <p className="project-log-description">{project.description}</p>
          {project.badge && (
            <a
              href={project.badge.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-badge"
            >
              {project.badge.text}
            </a>
          )}
          {project.date && <div className="project-log-date">{project.date}</div>}
        </div>
      </FadeInSection>

      {project.reelsLink && (
        <FadeInSection delay="300ms">
          <div className="reels-container">
            <a 
              href={project.reelsLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-reels-link"
            >
              <InstagramIcon className="reels-icon" />
              <span className="reels-text">Watch the build process on Instagram</span>
            </a>
          </div>
        </FadeInSection>
      )}

      <div className="project-log-container">
        {project.logs.map((log, i) => (
          <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
            <section className="article-section">
              <div className="article-header">
                <h2 className="article-title">{log.title}</h2>
              </div>
              <div className="article-content">
                {renderContent(log.content)}
              </div>
            </section>
          </FadeInSection>
        ))}
      </div>
    </div>
  );
};

export default ProjectLog;
