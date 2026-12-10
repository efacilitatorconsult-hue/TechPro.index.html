# TechPro Gaming Hardware Guide — Chapter 5: Q-LED Diagnostic Matrix & Troubleshooting

**Status: full chapter text, written December 2026 for the £9.99 guide.**
**Product:** TechPro Gaming Hardware Guide — £9.99 once, VAT-inclusive, yours to keep. Chapter 1 is free; Chapters 2–6 are in the £9.99 guide.
**Seller:** Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, Company No. 10967094. Support: support@milestonelondon.com

> **Safety first, every time.** Switch off and unplug the power supply before you connect or disconnect anything inside the case. Ground yourself. Never force a connector. Do not open the power supply. If anything smells of burning, switch off at the wall and unplug immediately. If you are not sure what a step means, stop and re-read it — guessing inside a PC is how parts get broken.

---

## 5.1 How to use this chapter

Every builder meets a PC that will not start at least once. The mistake is to start swapping parts at random. This chapter gives you the opposite: a short, ordered list of checks, driven by what the PC is actually telling you.

**The method, in one paragraph:** look at what happens when you press the power button — do the fans spin, do any lights stay on, does the monitor show anything — then find that symptom in this chapter and work through its checks in order, one at a time, testing after each one. Do not do three things at once and then wonder which one fixed it. One change, one test.

**What you need:** the motherboard manual for your exact board, a Phillips screwdriver, and the patience to work in order. The manual shows where the Q-LEDs are, what the front-panel pins are, and which memory slots to use — this chapter tells you what to do with that information.

## 5.2 The Q-LED matrix — the four lights

Most modern motherboards have four small Q-LEDs near the memory slots or the edge of the board, labelled **CPU, DRAM, VGA** and **BOOT**. When the PC starts, each light comes on briefly as that part is checked, then goes out. If a part fails its check, its light **stays on**. That light is the board telling you where the problem is.

| Light stays on | What it means | Check first (in order) |
|---|---|---|
| **CPU** | The board cannot find or start the processor. | 1. The 8-pin processor power cable (top-left of the board) is fully plugged in. 2. The processor is seated correctly — triangle lined up, frame closed. 3. The processor cooler is fitted and its fan is plugged into CPU_FAN. 4. The processor is on the board's support list, and the BIOS version supports it. |
| **DRAM** | The board cannot find or start the memory. | 1. The memory sticks are in the slots the manual says to use (usually 2 and 4). 2. Both sticks are pushed fully in — both clips snapped shut. 3. Try one stick only, in the slot the manual says to use for a single stick. 4. Try the other stick on its own. If one stick works and the other does not, the second stick is faulty. |
| **VGA** | The board cannot find or start the graphics card. | 1. The monitor is plugged into the **graphics card**, not the motherboard. 2. The graphics card is fully seated — clip shut, card level. 3. The graphics card power cables are fully plugged in. 4. Try the card in the other PCIe ×16 slot, if your board has one. |
| **BOOT** | The board has passed CPU, DRAM and VGA, but cannot find a drive to boot from. | 1. The storage drive is plugged in (power and data, if it is a SATA drive; fully seated in its M.2 slot, with its screw, if it is an NVMe drive). 2. The BIOS boot order lists the right drive first. 3. Windows is actually installed on that drive — a blank drive will not boot. |

**If no Q-LED stays on but the PC still will not boot**, the problem is not one of those four parts — go to §5.3.

**If your board has no Q-LEDs**, use the symptom in §5.3 instead. Some boards have a small two-digit display or beep codes instead — your manual explains what those mean, and the checks in this chapter are the same.

**If a light stays on after you have done its checks**, do not keep repeating the same check. Move to §5.6 — the part may be faulty, and there is a point where checking stops and returning starts.

## 5.3 No picture — the symptom list

Work through these in order. Test after each one.

### Fans spin, no picture, no Q-LED stays on

1. **Monitor.** Is it switched on? Is it on the right input (HDMI 1, DisplayPort 1 — whichever cable you plugged in)? Try the monitor's input button and cycle through the inputs. Try a different cable if you have one.
2. **Monitor cable.** Is it plugged into the **graphics card**? This is the commonest cause of a black screen on a first build. The motherboard's video outputs are not the ones doing the work when a graphics card is installed.
3. **Graphics card seating.** Switch off, unplug, take the card out, put it back in firmly until the clip snaps shut. Check it is level.
4. **Graphics card power.** Both (or all three) power connectors fully in, until they click. If you used a daisy-chained cable, try separate cables from the power supply instead.
5. **One memory stick.** Switch off, take out all but one memory stick, put that stick in the slot the manual says to use for a single stick, and try again. If it boots, add the second stick back and test again.

### Nothing happens at all — no fans, no lights

1. **Wall socket.** Is it switched on? Try it with a phone charger or a lamp to prove it is live.
2. **Power supply switch.** Is the switch on the back of the power supply on? It is easy to leave it off after plugging the cables in.
3. **24-pin cable.** Is the wide motherboard power cable fully plugged in? It needs a firm push — if it is not fully home, nothing will start.
4. **Front-panel power pins.** Are the case's power-button cables on the right two pins? Your manual shows which ones. If you are not sure, short the two pins briefly with a screwdriver tip (Chapter 3, §3.6) — if the PC starts, the case button or its cable is the problem, not the PC.
5. **Power supply itself.** If none of those work, the power supply may be faulty. Do not open it. If you have a spare supply you trust, try that. If not, go to §5.6.

### Fans spin, then stop, then spin again (boot loop)

The board is trying to boot, failing, and retrying. This is usually memory or a BIOS setting.

1. Switch off, unplug, and take out all but one memory stick. Try again.
2. If it still loops, **clear the CMOS** — this resets the BIOS to its defaults. Your manual shows how: usually a button on the back of the board, a jumper, or removing the small round battery for a minute. Do this with the power supply switched off and unplugged. After clearing it, you will need to set the date and time in the BIOS again, and re-enable EXPO/XMP if you had it on.
3. If it still loops with one stick and a cleared BIOS, try the other memory stick on its own. If one stick loops and the other does not, the first stick is faulty.

### PC boots, then crashes or restarts under load

This is not a "will not boot" problem — it is a stability problem, and it has different causes.

1. **Temperature.** Check the processor and graphics card temperatures in HWiNFO64. If the processor is over 90°C or the graphics card is over 85°C under load, the PC is overheating and shutting itself down to protect itself. Check the cooler is fitted properly, the fans are spinning, and the case has airflow (Chapter 2, §2.8; Chapter 6).
2. **Power supply.** If the PC restarts when the graphics card is under heavy load, the power supply may not be delivering enough power, or it may be tripping on a power spike. Check the wattage against Chapter 2, §2.7, and check the graphics card power cables are separate cables, not one daisy-chained cable.
3. **Undervolt too aggressive.** If you undervolted the graphics card or processor (Chapter 4) and the crashes started after that, go back to stock settings. A crash after an undervolt means the voltage is too low — raise it one step, or go back to stock and start again.
4. **Driver.** Update the graphics card driver from NVIDIA or AMD's website, and check Windows Update is not half-finished in the background. A driver crash looks like a black screen and a message that "the display driver stopped responding and recovered" — that is a driver problem, not a hardware problem, unless it happens every time you play.

### No sound, no network, or a USB port does not work

These are usually drivers, not hardware. Install the motherboard drivers from the motherboard maker's website — chipset, audio, network and USB drivers are all there. Windows Update alone does not always install them. If a single USB port does not work but the others do, try a different port before you assume the board is faulty.

## 5.4 The five common cases — and the fix

These five cover most first-build failures. If your symptom matches one, do its fix before you do anything else.

1. **Memory not seated.** The board will not boot, the DRAM light stays on, or the fans spin and stop. Fix: push both memory sticks firmly until both clips snap shut. It takes more force than you expect.
2. **Monitor plugged into the motherboard.** Fans spin, no picture, VGA light may stay on. Fix: plug the monitor into the graphics card.
3. **Graphics card power cable not in.** Fans spin, no picture, VGA light stays on. Fix: push the power connectors in until they click.
4. **8-pin processor power cable not in.** Nothing happens, or the CPU light stays on. Fix: plug the 8-pin cable into the socket at the top-left of the board.
5. **Memory in the wrong slots.** The board boots with one stick but not two, or it boot-loops. Fix: use the slots the manual says to use for two sticks (usually 2 and 4), not the two slots nearest the processor.

## 5.5 The BIOS — what to check, what not to touch

When the PC does boot into the BIOS, check these three things before you install Windows:

- **Processor:** named correctly, temperature roughly 30–45°C at idle. If it is climbing fast past 70°C at idle, switch off and check the cooler.
- **Memory:** the right amount (32GB if you bought 32GB) and, after you enable EXPO/XMP, the right speed.
- **Boot drive:** listed, and first in the boot order.

**Do not change settings you do not understand.** The BIOS has settings that can stop the PC booting if you get them wrong. Change only what this guide tells you to change: the boot order, EXPO/XMP, and the fan curve if you want to. If you changed something and the PC will not boot, clear the CMOS (§5.3) to put everything back to defaults.

**BIOS update:** only update the BIOS if you need to — for example, if your processor needs a newer BIOS version than the board shipped with. Do not update it "just because there is a newer one". A BIOS update that is interrupted (power cut, wrong file) can brick the board. If you do update it, follow the motherboard maker's instructions exactly, do not switch the PC off during it, and do not do it during a storm.

## 5.6 When a part is faulty — and how to return it

There is a point where checking stops and returning starts. You have reached it if:

- You have worked through the Q-LED checks for that part (§5.2) and the symptom checks (§5.3), one at a time, and the problem follows the part — for example, the PC boots with memory stick A but not stick B, in the same slot, every time.
- You have tried the part in a different slot (memory, graphics card) or with a different cable, and it still fails.
- You have cleared the CMOS and it still fails.

**Before you return anything, do these three things:**

1. **Write down what you tried.** Retailers and manufacturers will ask. "I tried one stick at a time, in slots 2 and 4, and the PC boots with stick A but not stick B" gets a replacement faster than "it doesn't work".
2. **Keep the box, the receipt, and every accessory that came with the part.** A return without the box, or without the cables that came in it, can be refused or charged for.
3. **Check the return window.** Most UK retailers give you 30 days to return a faulty part under the short-term right to reject in the Consumer Rights Act 2015 — and even after 30 days you still have rights to a repair or replacement for a faulty part, so do not leave a suspect part in a drawer for two months and then try to return it. Check the retailer's own returns policy as well.

**What to say to the retailer:** the part, when you bought it, what happens, and what you have already tried. Do not say you opened up the part itself or modified it — you have not, and this guide does not ask you to. Installing a part in a PC is not modifying it. Do not say you overclocked it — you have not.

**One part at a time.** If you think two parts are faulty, return the one you are most sure about first, test with the replacement, and then decide about the second. Returning two parts at once, when only one was faulty, wastes time and can leave you with no PC at all while both are away.

## 5.7 The "it worked yesterday" checklist

If the PC worked and then stopped, work through this short list before you take anything apart:

1. What changed since it last worked? A driver update, a Windows update, a new game, a cable moved, the PC moved? Undo the last change first.
2. Is anything unplugged? A cable knocked loose when you moved the PC is the commonest "it worked yesterday" fault.
3. Is it overheating? Check the temperatures (Chapter 6) — dust builds up, a fan can stop, and summer makes a warm PC warmer.
4. Did Windows Update finish? A PC that restarts in the middle of an update can look broken until the update finishes. Let it finish before you take anything apart.
5. Clear the CMOS (§5.3) if the BIOS settings look wrong and you do not know what changed them.

## 5.8 What is next

You can now find a fault instead of guessing at it. Chapter 6 is about stopping faults from happening in the first place — the maintenance calendar that keeps the PC you built running like the PC you built.
