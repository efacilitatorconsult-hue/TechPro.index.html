# TechPro Gaming Hardware Guide — Chapter 3: Build Configuration — The Breadboarding Method

**Status: full chapter text, written December 2026 for the £9.99 guide.**
**Product:** TechPro Gaming Hardware Guide — £9.99 once, VAT-inclusive, yours to keep. Chapter 1 is free; Chapters 2–6 are in the £9.99 guide.
**Seller:** Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, Company No. 10967094. Support: support@milestonelondon.com

> **Read Chapter 1, §1.6 (Safety) before you touch a part.** The rules there apply to every step in this chapter: switch off and unplug before you connect or disconnect anything, ground yourself, never force a connector, keep liquids and loose screws away, do not open the power supply, and if anything smells of burning switch off at the wall and unplug immediately.

---

## 3.1 What breadboarding is, and why it saves you an evening

"Breadboarding" means assembling the core parts outside the case first — motherboard, processor, memory, graphics card and power supply, on the motherboard box — and switching it on to prove they work together before a single screw goes into the case.

It feels like an extra step. It saves the most time of anything in this guide, because a dead part found on the bench takes minutes to swap. The same dead part found after a full build takes an evening: you have to take the whole PC apart, find which part it is, and put it all back together again.

The rule is simple: **prove it works outside the case, then put it in the case.** Do not skip the test because you are impatient. Impatience is what breadboarding is for.

## 3.2 What you need before you start

**Tools:**
- A Phillips screwdriver (a magnetic tip helps — it stops screws falling into the case).
- The motherboard box, kept flat and clean. This is your test bench. Do not use the anti-static bag as a work surface — the outside of the bag can conduct electricity. Use the box.
- A second device (phone, laptop, tablet) with this guide open, and with the motherboard manual open. The manual that came with your board is the authority for your exact board — if this guide and the manual disagree, follow the manual.
- A USB stick with Windows on it (if you are installing Windows), made on another PC before you start.
- A monitor, keyboard and mouse you can plug into the test bench.
- Good light, a clear table, and time. Do not start a build at 11pm. Give yourself a whole afternoon, and stop if you get tired — tired hands drop screws into places you cannot reach.

**Parts for the test bench (not the whole build yet):**
- Motherboard, processor, processor cooler, memory (both sticks), graphics card, power supply.
- **Leave out for now:** the case, all case fans, all storage drives, all RGB lighting, any extra cards. You are testing the core — the fewer parts, the fewer things that can confuse the result.

**Check before you start:**
- The processor socket on the board matches your processor (Chapter 2, §2.9).
- The memory is in the right slots. Your motherboard manual shows which slots to use for two sticks — usually the second and fourth slots from the processor. Using the wrong slots is the commonest reason a first test bench does not boot.
- The power supply is switched off at the back and unplugged.

## 3.3 Step 1 — processor and cooler, on the box

1. Put the motherboard on its box, flat, with the processor socket facing up. Do not put it on carpet, and do not put it on the anti-static bag.
2. Lift the socket lever. On AMD AM5, lift the metal arm; on Intel LGA 1851, lift the single lever and the metal frame. Do not touch the pins in the socket — they bend easily and they do not bend back.
3. Hold the processor by its edges. Line up the small triangle on the corner of the processor with the triangle on the socket. It only fits one way. **Lower it straight down. Do not slide it, do not press it.** If it does not sit flat, lift it and check the triangle again — do not force it.
4. Close the socket frame and lever. It will take a little force to close — that is normal. The processor is held in place by the frame, not by your fingers.
5. **Thermal paste:** if your cooler comes with paste already on it, use that — do not add more. If it does not, put a pea-sized blob (about 5mm across) in the centre of the processor. Do not spread it, and do not use more — too much paste squeezes out and makes a mess, and it does not cool any better.
6. Fit the cooler. Follow the cooler's own instructions for your socket — the mounting is different for AMD and Intel, and different again for different coolers. Tighten the screws a little at a time, in a cross pattern (top-left, bottom-right, top-right, bottom-left), so the pressure is even. Plug the cooler's fan cable into the header on the motherboard marked **CPU_FAN**. If the cooler has a second fan or a pump, check the manual for where that plugs in — a pump plugged into the wrong header may not run at the right speed.

## 3.4 Step 2 — memory

1. Open the clips at both ends of the memory slots your manual says to use (usually slots 2 and 4).
2. Hold a memory stick by its edges. Line up the notch in the bottom of the stick with the bump in the slot. It only fits one way.
3. Push down firmly and evenly with both thumbs until both clips snap shut on their own. It takes more force than you expect — a stick that is not fully seated is the commonest cause of a board that will not boot. If only one clip has snapped, push that end again.
4. Do the second stick the same way. Check both sticks are level and both clips are shut.

## 3.5 Step 3 — graphics card and power

1. **Power supply first, while it is still easy to reach.** Put the power supply on the table next to the board. Plug in the 24-pin motherboard power cable (the wide one) and the 8-pin processor power cable (marked CPU — it goes in the socket at the top-left of the board). Make sure both click fully home. The 24-pin connector needs a firm push — if it is not fully in, the board will not start.
2. Fit the graphics card into the top PCIe ×16 slot (the long slot nearest the processor). Open the clip at the end of the slot first. Line the card up, push down evenly until the clip snaps shut, and check the card is level — a card that is not fully seated will not be detected.
3. Plug the graphics card's power cables in. Check Chapter 2, §2.7: your card needs two or three 8-pin cables, or a 12V-2x6 cable. Use separate cables from the power supply where you can — do not daisy-chain one cable to feed two connectors on a high-power card if you can avoid it. Push each connector until it clicks.
4. Plug the monitor into the **graphics card**, not the motherboard. This is the second-commonest first-build mistake: the monitor plugged into the motherboard gives you a black screen, because the board's video output is not the one doing the work.
5. Plug the keyboard and mouse into the back of the motherboard.

## 3.6 Step 4 — the first boot

1. Check one more time: processor cooler fan plugged into CPU_FAN, memory clips shut, graphics card seated and powered, 24-pin and 8-pin power cables fully in, monitor plugged into the graphics card, power supply switched off at the back.
2. Plug the power supply into the wall. Switch it on at the back.
3. **Start the board.** Some higher-end boards have a power button on the board itself; on most boards, you short the two power-switch pins on the front-panel header with a screwdriver tip for a second — your manual shows which two pins those are. Do not short any other pins.
4. What you should see, in order: the processor cooler fan spins, the graphics card fans spin (some cards keep their fans off until they get warm — that is normal), the motherboard's lights come on, and the monitor shows the motherboard's logo or a message saying "Press DEL / F2 to enter BIOS". That is a successful first boot.
5. **Press DEL or F2** (whichever your board says) to enter the BIOS. Do not try to install Windows yet. In the BIOS, check three things:
   - The processor is named correctly, and its temperature is sensible — roughly 30–45°C at idle. If it is climbing fast past 70°C at idle, switch off and check the cooler is fitted properly (Chapter 5 if you need it).
   - The memory is shown at the right amount (32GB if you bought 32GB) and the right speed. If it shows a slower speed, that is because EXPO/XMP is not enabled yet — you will enable it in §3.8.
   - The graphics card is listed, and the boot drive (when you add it) is listed.
6. If the BIOS looks right, switch the board off. You have proved the core works. **That is the whole point of breadboarding, and it is done.**

## 3.7 What a successful first boot looks like — and what does not

**Successful:** fans spin, lights come on, monitor shows the BIOS screen, processor temperature is steady and sensible, memory amount is right, graphics card is detected.

**Not successful — do not panic, work through it in order:**
- **Nothing happens at all — no fans, no lights.** The power supply is off at the back, the wall socket is off, the 24-pin cable is not fully in, or the power-switch pins were not the right ones. Check those four things first. Try the wall socket with something else to prove it is live.
- **Fans spin, but no picture.** The monitor is plugged into the motherboard instead of the graphics card; the graphics card is not fully seated; the graphics card power cables are not in; or the monitor is on the wrong input. Check those four things, in that order. See Chapter 5 for the full diagnostic.
- **Fans spin, then stop, then spin again.** The board is trying to boot and failing, then retrying. Usually memory: switch off, take the memory out, put one stick back in the slot your manual says to use for a single stick, and try again. If it boots with one stick, the other stick or the other slot is the problem.
- **A light stays on on the motherboard.** That is a Q-LED — it is telling you which part is failing. See Chapter 5 for what each light means.

If none of those fixes it, stop. Do not start swapping parts at random. Read Chapter 5, work through it in order, and if you are still stuck, email support@milestonelondon.com with what you see (which lights, what the fans do, what the monitor shows) and what you have already tried.

## 3.8 Step 5 — enable EXPO/XMP, then move into the case

1. In the BIOS, find the memory setting — it is usually called **EXPO** on AMD boards and **XMP** on Intel boards. Turn it on, save, and let the board restart. Check the memory speed is now the speed you bought (6000 on AMD, 6400 on Intel, or whatever your kit says). If the board will not boot with EXPO/XMP on, turn it off again — the memory will run slower, but the PC will work. You can come back to it later; do not let it stop the build.
2. Switch off, unplug, and **take the graphics card out** before you move the board into the case — it is heavy and it will stress the slot while you are moving the board around.
3. Fit the motherboard into the case: screw the standoffs into the case first (the little brass posts — they must be in the right holes for your board size, and there must be no extra standoff touching the back of the board where there is no hole), then lower the board in, line up the back panel, and screw it down. Do not overtighten — snug is enough.
4. Fit the power supply into the case, put the storage drive in, connect the case fans and the front-panel cables (power button, USB, audio — your motherboard manual shows where each one goes, and the front-panel power pins are the same two you shorted on the test bench).
5. Put the graphics card back in, plug its power cables in again, and plug the monitor back into the graphics card.
6. **First boot in the case:** same as §3.6. Fans spin, BIOS screen appears, processor temperature is sensible. If it does not boot in the case but it did on the bench, the usual cause is a standoff in the wrong place shorting the back of the board, or a front-panel cable in the wrong place. Switch off and check those two things first.
7. Install Windows from your USB stick, then install the graphics card driver from NVIDIA or AMD's website (not from a disc, and not from Windows Update alone), then the motherboard drivers from the motherboard maker's website. Restart after each one. Then, and only then, install your games.

## 3.9 The finished build — a last check

Before you call the build finished, run through this list:

- All fans spin, and air is flowing the right way (in at the front, out at the back and top).
- No cable is touching a fan blade.
- The graphics card is level and its clip is shut.
- The processor temperature at idle is roughly 30–45°C, and under a game it stays below 85°C. If it is hotter, check the cooler and the airflow before you play for hours.
- Windows is installed, the graphics driver is installed, and a game actually runs.
- You have kept every box, every spare cable and every manual. If a part fails in the first month, you will need the box to send it back.

## 3.10 What is next

The PC is built and it works. Chapter 4 is about making it run cooler and quieter without losing performance — undervolting, done properly, with a stability test you must not skip.
