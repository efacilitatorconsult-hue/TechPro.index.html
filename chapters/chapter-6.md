# TechPro Gaming Hardware Guide — Chapter 6: TechPro Maintenance Calendar

**Status: full chapter text, written December 2026 for the £9.99 guide.**
**Product:** TechPro Gaming Hardware Guide — £9.99 once, VAT-inclusive, yours to keep. Chapter 1 is free; Chapters 2–6 are in the £9.99 guide.
**Seller:** Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, Company No. 10967094. Support: support@milestonelondon.com

> **A gaming PC is not finished when it boots.** Dust builds up, drivers go out of date, storage fills up, and a PC that was fast in month one feels slow in month twelve for no obvious reason. This chapter is a calendar, not a lecture: what to clean, what to check and what to update, and how often. Follow it, and the PC you built stays the PC you built.

---

## 6.1 The calendar at a glance

| When | What |
|---|---|
| **Monthly** | Clean the dust filters. Check temperatures in a game. Check storage space. Check for Windows updates and graphics driver updates. |
| **Quarterly** | Clean inside the case. Check all fans are spinning. Check cables are clear of fan blades. Review what is installed and remove what you do not use. |
| **Yearly** | Deep clean, including the graphics card and processor cooler fins. Check thermal paste (see §6.4 — do not replace it yearly by default). Review the whole build: is anything now the bottleneck? Back up anything you cannot afford to lose. |

Put a repeating reminder in your phone for the first Saturday of each month. A calendar you do not look at is not a calendar.

## 6.2 Monthly — fifteen minutes

**1. Dust filters (5 minutes).**
Take the dust filters off the front and bottom of the case — most slide or pop off without tools — and rinse them under a tap, or brush the dust off outside. Let them dry fully before you put them back. Do not put a wet filter back in the case. If your case has no filters, wipe the intake area with a dry cloth instead. A clogged filter is the single commonest reason a PC gets hotter over time.

**2. Temperatures in a game (5 minutes).**
Play a game you play regularly for 15 minutes with HWiNFO64 open (or with the overlay in MSI Afterburner / AMD Adrenalin). Write down the processor and graphics card temperatures. Compare them with the numbers you wrote down when the PC was new (Chapter 4, §4.2). If the graphics card is now 10°C hotter than it was, or the processor is over 85°C under load, something has changed — usually dust, a fan that has stopped, or a filter that needs cleaning. Do the quarterly clean (§6.3) early if you see that jump.

**3. Storage space (2 minutes).**
Check how much free space is on your main drive. Keep at least 15–20% free — a nearly full SSD gets slower, and Windows needs room for updates. If you are below that, uninstall a game you have finished, move recordings or screenshots to another drive, or run Windows Disk Cleanup. Do not delete files you do not recognise.

**4. Updates (3 minutes, plus install time).**
Check Windows Update and install anything waiting. Check for a graphics driver update from NVIDIA or AMD — install it, restart, and play a game for a few minutes to confirm nothing broke. Do not install driver updates from a third-party "driver updater" program — use the manufacturer's own software only. If a driver update causes a problem, roll it back (Device Manager → display adapter → Driver → Roll Back Driver) and try the next version when it comes out.

## 6.3 Quarterly — half an hour

Do the monthly checks first, then:

**1. Clean inside the case (15 minutes).**
Switch off and unplug the PC. Take the side panel off. Use a can of compressed air, or a small electric blower made for PCs, to blow dust out of the case — hold fans still with a finger while you blow them, or they will spin faster than they are meant to and can be damaged. Blow dust out of the processor cooler fins, the graphics card fins, and the power supply grille. **Do not use a vacuum cleaner inside a PC** — it creates static, and it can pull a small part off the board. Do not use a damp cloth on any component. Take the PC outside or to a well-ventilated room if you can — the dust has to go somewhere, and you do not want it in your lungs.

**2. Check every fan (5 minutes).**
Switch the PC on with the side panel off (keep your fingers out of it while it is running). Check every fan is spinning: processor cooler, graphics card, case fans. If one is not spinning, check its cable is plugged in. If it is plugged in and still not spinning, it has failed — replace it. A PC with a dead fan will run hotter, and you may not notice until something else fails.

**3. Check the cables (5 minutes).**
Switch off again. Check no cable has sagged onto a fan blade, and no cable is pressing against a hot part. Check the graphics card is still level and its clip is still shut — a heavy card can sag over time. If it has sagged, fit a small graphics-card support bracket (a cheap, worthwhile buy) rather than propping it up with something improvised.

**4. Review what is installed (5 minutes).**
Look at the programs installed on the PC. Uninstall games you have finished and will not play again, and any program you installed to try once and never used. Fewer programs means fewer background tasks, fewer update prompts, and more storage space. Do not uninstall anything with "driver", "chipset" or "Visual C++" in its name unless you know what it is.

## 6.4 Yearly — an hour, once a year

Do the monthly and quarterly checks first, then:

**1. Deep clean.**
Do the quarterly clean, but more thoroughly: take the graphics card out and blow the dust out of its fins from both sides; blow the dust out of the processor cooler fins properly; clean the power supply grille from outside the case (do not open the power supply). If you are comfortable taking the processor cooler off, you can — but only if you have fresh thermal paste to put back on, and only if you know how to refit it. If you are not comfortable, leave the cooler where it is.

**2. Thermal paste — check, do not automatically replace.**
Thermal paste does not need replacing every year. Replace it only if: the processor temperature has climbed over time and cleaning did not fix it, or you have taken the cooler off for another reason. If you do replace it, clean the old paste off the processor and the cooler with isopropyl alcohol and a lint-free cloth, put a pea-sized blob of fresh paste in the centre, and refit the cooler as in Chapter 3. Do not use more paste than that — too much squeezes out and makes a mess.

**3. Review the build.**
Ask three questions: Is any part now the bottleneck? (If your games are limited by the graphics card, that is normal — it is meant to be the bottleneck. If they are limited by the processor or by running out of memory, that is worth knowing.) Is there a part you would upgrade next, and what would it cost? Is there anything you would do differently if you built it again? Write the answers down. They are the start of your next upgrade plan — and they stop you buying an upgrade you do not need.

**4. Back up what you cannot afford to lose.**
Copy your save games, photos, documents and anything else you cannot replace to an external drive or a cloud backup. A PC can be rebuilt; a folder of photos cannot. Do not wait until a drive fails to discover you had no backup.

## 6.5 What not to do

- **Do not open the power supply.** Ever. There are no user-serviceable parts inside, and it can hold a charge after it is unplugged. If it is faulty, replace it.
- **Do not use a vacuum cleaner inside the PC.** Static and suction are both bad for components.
- **Do not spray cleaning fluid directly onto any component.** Spray it onto a cloth first, and only use it on the outside of the case.
- **Do not update the BIOS "just because".** Only update it if you need to (Chapter 5, §5.5). A BIOS update that is interrupted can brick the board.
- **Do not install "PC cleaner", "driver updater" or "game booster" programs.** They promise speed and deliver pop-ups, background tasks and, in the worst cases, malware. Windows, the graphics driver and the tools in this guide are all you need.
- **Do not ignore a new noise.** A fan that has started rattling, clicking or grinding is a fan that is about to fail. Find which one it is, and replace it before it stops altogether.

## 6.6 If something goes wrong after maintenance

If the PC worked before you cleaned it and does not work after, the cause is almost always one of three things:

1. **A cable knocked loose.** Check the 24-pin motherboard cable, the 8-pin processor cable, the graphics card power cables, and the memory sticks — one of them is not fully home. Push each one in until it clicks.
2. **A fan cable unplugged.** Check every fan cable is back where it was.
3. **The side panel not on properly.** Most cases will start with the side panel off, so a panel is rarely the reason a PC will not start — but check the panel is fully shut anyway, so nothing is trapped and airflow is as intended.

Work through Chapter 5 if those three do not fix it — the Q-LED matrix will tell you which part the board is unhappy with.

## 6.7 What is next — and a last word

That is the whole guide. You know what to buy, how to test it before you build it, how to make it run cooler and quieter, how to find a fault when it will not boot, and how to keep it fast.

A last word, from Chapter 1: a PC build is a method, not a list of parts. Test before you build, keep it cool and quiet, diagnose in order, and maintain it on a schedule. Do that, and the PC you built will still be the PC you built in a year's time.

**Questions about the guide, your purchase, or a refund? Email support@milestonelondon.com — we aim to reply within 2 working days.**

*Sold by Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, Company No. 10967094. The full guide — Chapters 1–6 — is £9.99 once, VAT-inclusive, yours to keep. No subscription, no repeat charge. 30-day money-back guarantee if you have not accessed Chapters 2–6 — see Refunds.*
