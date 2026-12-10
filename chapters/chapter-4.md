# TechPro Gaming Hardware Guide — Chapter 4: Eco-Pro Undervolting & Performance Optimisation

**Status: full chapter text, written December 2026 for the £9.99 guide.**
**Product:** TechPro Gaming Hardware Guide — £9.99 once, VAT-inclusive, yours to keep. Chapter 1 is free; Chapters 2–6 are in the £9.99 guide.
**Seller:** Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, Company No. 10967094. Support: support@milestonelondon.com

> **This chapter is not overclocking.** Overclocking pushes a part past its rated speed, with more voltage and more heat. Undervolting does the opposite: it keeps the same speed and uses less voltage to get there. Do not follow an overclocking guide and call it undervolting, and do not raise any voltage in this chapter. If a step tells you to increase a voltage, stop — you have misread it.
>
> **Every card and every processor is different.** Two cards of the same model can need different voltages. Treat every voltage in this chapter as a starting point, never as a target you must hit. If your card is stable at a higher voltage than the one in this chapter, that is fine — it is stable, and that is what matters.

---

## 4.1 What undervolting is, and why it works

Most graphics cards and processors are shipped with more voltage than they need. The manufacturer sets one voltage that works for every chip they make, including the worst ones. Your chip is probably better than the worst one, so it can do the same work at a lower voltage.

Less voltage means less heat. Less heat means the fans spin slower and quieter to keep the same temperature, and the card can hold its boost clock for longer instead of throttling back when it gets hot. The result, when it is done properly, is a PC that is cooler and quieter at the same speed — and sometimes a little faster in practice, because it is no longer throttling.

What undervolting does **not** do: it does not make a slow card fast, it does not add frames to a game that is limited by something else, and it does not fix a PC with bad airflow. If your case has no airflow, fix the airflow first (Chapter 2, §2.8) — undervolting a PC in a hot box is polishing the wrong problem.

## 4.2 Before you start — the baseline and the safety net

**Do this first. Do not skip it.**

1. **Save any unsaved work.** You are going to crash the graphics driver at least once while you find the limit. That is normal, and it is why you test before you save anything as permanent.
2. **Save a stock profile.** Before you change anything, save the card's stock settings as a profile you can go back to: in MSI Afterburner, click the floppy-disk icon and a profile number; in AMD Adrenalin, use Export Profile. Write down what you did, or take a photo of the screen. If you get lost, you can go back to stock in one click.
3. **Do not turn on "apply at startup" yet.** A tune that loads when Windows starts can crash you again after the reboot that was meant to rescue you. Leave startup application **off** until the tune has held for a week of normal use. Only then turn it on.
4. **Take a baseline.** Run the game you play most, or a demanding benchmark, for 15 minutes at stock settings. Write down: graphics card temperature, hotspot temperature if your tool shows it, fan speed, clock speed under load, and power draw. You need those numbers to know whether the undervolt actually helped — "it feels cooler" is not a measurement.
5. **Install the monitoring tools:** HWiNFO64 (free) for temperatures, clock speeds and power draw, and the tuning tool for your card (§4.3). Close other programs while you test — a browser with twenty tabs open is not a clean test.

## 4.3 The tools — which one for your card

- **NVIDIA GeForce:** MSI Afterburner (free, from MSI's website). It works with cards from any manufacturer. The tool you need inside it is the voltage–frequency curve editor — press **Ctrl+F** to open it. Before you open the curve, enable voltage control: Afterburner → Settings (the gear icon) → General tab → tick **"Unlock voltage control"** and **"Unlock voltage monitoring"** → OK → restart Afterburner.
- **AMD Radeon RX 9000 series:** AMD Software: Adrenalin (built into your driver — no extra download). Go to **Performance → Tuning**, switch to Manual tuning, and use the voltage offset. On older AMD cards (RX 6000/7000), Adrenalin has a maximum-voltage slider instead — the principle is the same, the control is just labelled differently.
- **Do not use two tuning tools at once.** Afterburner and Adrenalin will fight each other if both try to control the same card. Pick one, and close the other.

## 4.4 Undervolting an NVIDIA card — the curve, step by step

NVIDIA cards do not take a fixed voltage. You use the voltage–frequency curve: a graph of voltage along the bottom and clock speed up the side. You are going to lock one point on that curve and flatten everything to the right of it.

1. **Find your target clock.** From your baseline (§4.2), note the clock speed your card actually holds under load in a game — not the number on the box, the number it really runs at. That is the clock you want to keep.
2. **Pick a starting voltage.** Most current RTX cards undervolt successfully to around 850–950mV. Start conservatively at **900mV** (or 950mV if you want to be extra careful on a first attempt). Do not start at the lowest number you have seen online — start high, prove it is stable, then go lower in small steps.
3. **Open the curve editor (Ctrl+F).** Find the point on the curve at your starting voltage. Click it and drag it up until it matches your target clock speed.
4. **Flatten the curve to the right.** Select every point to the **right** of your chosen voltage and drag them all down so they are flat — no higher than your target clock. This is the step that makes the undervolt stick. If you drag the whole curve down evenly instead of flattening it, the card can still boost into higher voltages and your undervolt will not hold.
5. **Apply, and test (§4.6).** Do not save the profile yet. Do not turn on startup application. Test first.
6. **Go lower in steps.** If it is stable, lower the voltage by 25mV and test again. Keep going until it crashes — then go back up one step (25mV) and test again. That last stable voltage is your undervolt. Write it down.

## 4.5 Undervolting an AMD card — the offset, step by step

AMD's method is simpler than NVIDIA's, because the control is a voltage offset rather than a curve.

1. Open AMD Software: Adrenalin → **Performance → Tuning**. Switch tuning control to **Manual** (or Custom) so the voltage and frequency sliders unlock.
2. **For RX 9000 series:** use the negative voltage offset. Start at **−40mV** (a small, safe step). Keep the maximum frequency at its current value — do not raise it.
3. **For RX 6000/7000 series:** lower the maximum voltage slider by 50mV from its default value, keeping the maximum frequency where it is.
4. Apply, and test (§4.6). Do not save the profile yet.
5. **Go lower in steps.** If it is stable, increase the offset by another 25mV (for example, from −40mV to −65mV) and test again. A typical stable offset for an RX 9070 XT is around −40 to −75mV, but your card is your card — stop when it crashes, then go back one step.

**Adrenalin also has a one-click "Undervolt GPU" preset** on some cards. It is a reasonable starting point, but it is not a substitute for testing — run the stability test (§4.6) on the preset too, and compare it against your stock baseline before you keep it.

## 4.6 Stability testing — the step you must not skip

An undervolt that looks fine for five minutes can crash forty minutes into a game. Do not skip the testing.

1. **Benchmark loop first.** Loop a demanding benchmark or a demanding game for at least 30 minutes. Watch for: crashes to desktop, the screen going black briefly and the driver recovering, visual artefacts (flickering, wrong colours, geometry glitches), and the whole system freezing. Any of those means the undervolt is too aggressive — raise the voltage one step (25mV on NVIDIA, 25mV less offset on AMD) and test again.
2. **Then play your actual games.** A benchmark is not the same as the games you play. Play each of your regular games for at least 30 minutes, longer if you can. Some games crash an undervolt that a benchmark passed, because they load the card differently.
3. **Then use the PC normally for a week.** Leave startup application **off** during this week. If the PC crashes at any point, note what you were doing, raise the voltage one step, and start the week again. Only when a week has passed with no crash do you save the profile and turn on startup application.
4. **If it crashes after you turned on startup application:** boot into Safe Mode, or use the tuning tool's reset option, and go back to your saved stock profile. This is why you saved one in §4.2.

**What a crash means:** it means the voltage is too low for that clock speed. It does **not** mean the card is damaged. Undervolting is generally regarded as low-risk — it lowers voltage rather than raising it, so it does not carry the hardware risk of overvolting — but no tuning is entirely without risk, and a crash can still lose unsaved work, which is why §4.2 tells you to save your work first. The usual worst outcome is a crash or a driver reset. Raise the voltage a step and try again. Settings reset on reboot unless you save them, so you cannot get stuck with an unstable profile unless you turned on startup application too early.

## 4.7 Undervolting the processor — smaller gains, same rules

The processor can be undervolted too, and the same principles apply — but the gains are smaller, and the risk of confusion is higher, so do it after the graphics card, not before.

- **AMD Ryzen:** in the BIOS, look for **Curve Optimizer** (under Precision Boost Overdrive). Start at **−10** on all cores, test with normal use for a few days, then try −15, then −20 if it is stable. Stop when the PC crashes or a program closes unexpectedly, then go back one step. Do not set a large negative number on day one.
- **Intel Core Ultra:** in the BIOS, look for a voltage offset (usually labelled CPU voltage offset or similar). Start at **−0.050V** (−50mV), test for a few days, then try −0.075V if it is stable. As with the graphics card, go in small steps and test after each one.
- **Do not undervolt the processor and the graphics card on the same day.** If the PC crashes, you will not know which change caused it. One change at a time, test it, then move on.
- **Do not touch the processor's power limits or clock speeds in this chapter.** That is overclocking territory, and it is not what this guide teaches.

## 4.8 Fan curves — the quiet part

Undervolting lowers the heat; the fan curve decides how loud the PC is about it.

- After your undervolt is stable, look at the fan curve in Afterburner or Adrenalin. The default curve is usually aggressive — the fans ramp up early and loudly.
- Set a gentler curve: fans at 30–40% up to about 60°C, rising smoothly to 70–80% at 80°C. Do not set the fans to 0% at high temperatures — the card still needs air.
- Test the new curve in a game. If the temperature climbs past 85°C, the curve is too gentle — raise it. If the PC is quiet and the temperature holds below 80°C, you have found the balance.
- **Do not chase silence at the cost of temperature.** A quiet PC that runs at 90°C is not a success — it is a PC that will throttle, and it will not last as long.

## 4.9 What good looks like — and when to stop

**Good:** the card holds the same clock speed as stock, at 50–100mV less voltage, running 5–15°C cooler, with the fans slower and quieter, and it has not crashed in a week of normal use.

**Stop and go back to stock if:**
- You have raised the voltage back to stock and it still crashes — the problem is not the undervolt, it is something else (a driver, a game, or a faulty part — see Chapter 5).
- The temperature has not improved, or the card is slower than stock — your undervolt has lowered the clock without you noticing. Go back to stock and start again, more carefully.
- You are spending more time tuning than playing. An undervolt is a free optimisation, not a hobby. Save the stable profile, turn on startup application, and go and play.

**Write down your final settings** — voltage, clock, fan curve — and keep them with the PC's paperwork. If you reinstall Windows or update the driver, the tuning tool may reset, and you will want those numbers back.

## 4.10 What is next

The PC is built, cool and quiet. Chapter 5 is the one you will reach for when it does not boot — the Q-LED diagnostic matrix, which turns a black screen into a short list of checks, in order.
