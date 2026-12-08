# Motion

Use to design, tune or remove motion. Start with what the change helps a person notice or understand. For direct input and cancellation, use [Gestures](Gestures.md). For a motion deliverable and its playback checks, use [Motion Design](../formats/MotionDesign.md).

## Decide what should move

Start from a before and after state. Name what motion would help a person notice: immediate feedback, origin and destination, change in relationship, a process, or an expressive beat the work calls for. Rank opportunities by the confusion or friction they would resolve. Leave movement out when placement, a visible state or clear language already does the job. Repeat a proposed transition several times; a useful first-run moment can slow a frequent task.

| Intent | Useful starting treatment | Avoid |
| --- | --- | --- |
| Acknowledge input | Immediate state change, optionally with a short emphasis | Waiting for a flourish before the action registers |
| Connect two states | Carry one recognizable element, edge or origin through the change | Moving unrelated regions together or inventing a false spatial relationship |
| Guide attention | Change emphasis or sequence the few elements that need an order | Introducing each item one by one when they can be read together |
| Explain or express | Use a storyboard with a clear opening, development, pause and ending | Animation that obscures the idea, text or controls |

Record just enough to build or evaluate it: trigger; logical change; initial, interrupted and final appearances; timing and easing; whether actions remain available; reduced-motion treatment. Reuse a product's motion conventions when they express the same behavior.

## Give an expressive moment a purpose

If the design feels flat, first see whether a stronger crop, a shift in density or a single clear focal point gives it energy at rest. In a frequently used workspace, feedback and continuity usually do more than a page entrance. A campaign, exhibit or demonstration can use one deliberate sequence when it reveals something the person came to see. Name what a still would leave unclear or what expressive beat the brief calls for; keep the rest readable while it plays.

For example, a folding ramp guide could animate each heading on scroll, leaving the installation step just as hard to understand. Use a stable side view with labeled folded and open positions, and offer a user-triggered opening motion to show which way the hinge turns. Keep the written instruction and both positions available with motion reduced or the enhancement unavailable. Repeatedly switch positions mid-transition and check that the visible and accessible states agree with the last input. A frequent settings toggle should not inherit the demonstration's timing.

## Set timing and choreography

- Start when the input is received. As a starting point for everyday UI, try roughly a tenth of a second for a small cue and a few tenths for an ordinary transition. Adjust for distance, perceived weight, repetition and readability. A longer explanatory sequence has a different job. These are tuning suggestions, not acceptance thresholds.
- For a repeated keyboard or editing action, start with immediate feedback; add motion only when it clarifies a change without slowing the next action. For an anchored disclosure, a transition can originate near the trigger when that preserves spatial meaning. Use the current position when reversing, and keep an unrelated notification or navigation change from waiting on the effect.
- Easing describes how speed changes. A quick response that settles gently often works for arrival; continuous progress should reflect the underlying process. A spring can carry momentum after release or interruption when that helps; excess bounce or settling time can make a direct control feel imprecise.
- Use a shared origin or coordinated progress when elements describe one change. Overlap related motion, stagger only when reading order or causality benefits, and cap the total delay across a group. Make the usable state available as soon as its logical state allows it. Let navigation direction follow the actual hierarchy and locale.
- Keep pointer targets and the surrounding layout stable. If a thumbnail has an optional hover effect, move its image within the frame rather than the hit area, and preserve a visible focus treatment and the same essential information without hover. Check the pointer at the edges of the target as well as a tap or keyboard activation.
- For stand-alone animation, storyboard the key poses or frames and give viewers time to absorb important information. Preview at actual duration and frame size. Plan for a legible still or poster frame, meaningful loop boundary or ending, and captions or a textual alternative where the content calls for them.

## Preserve state during interruption

Treat an animation as a view of state. Commit the action, expose semantic state and manage focus independently of a successful animation event. Design cancel, reverse and retarget paths from the current appearance. Cancel outdated work so a late callback cannot hide a reopened panel or overwrite a more recent state. Keep exiting content out of interaction and focus when it is logically closed, even if it remains visible for a short exit.

Honor the user's motion preference. Reduce or remove travel, scaling, parallax, repeated motion and decorative sequencing where they are not essential. Replace them with immediate updates or quieter cues when helpful. Preserve the same outcome, status information and control. Verify both preference paths and a preference change during use where relevant.

Check persistent motion separately from the motion preference. WCAG 2.2 criterion 2.2.2 requires a way to pause, stop or hide nonessential moving, blinking or scrolling information that starts automatically, lasts more than five seconds and runs alongside other content. For nonessential auto-updating information that starts automatically alongside other content, provide pause, stop, hide or a way to control update frequency; the five-second condition does not apply to those updates. Test that the control actually stops the distraction and that any essential status is still available.

## Measure and remove safely

Prefer explicit animated properties and a small moving region. Transforms and opacity often avoid layout work, but do not promise smoothness. Transforming scale does not change surrounding layout; opacity alone does not remove an element from focus. Use actual layout transitions when necessary and measure their cost. Inspect expensive painting, large blurred layers, repeated layout reads and writes, and whole-view work on every input event before choosing a new tool. Reuse built-in or established primitives; a library change needs a real capability gap.

If removing movement, look for initial hidden styles, queued timers and completion handlers, deferred removal, focus changes and assumptions in tests. Keep useful status cues and confirm content is visible and usable without the transition. Remove helpers and dependencies only when no remaining path needs them.

Inspect normal use and cases that could expose confusing movement. Include those cases in the [visual critique](../flows/Critique.md) of substantial work. Exercise rapid activation, interruption, cancel, repeated use and reduced motion as applicable. Use slow playback to investigate timing, normal playback to judge the effect, and representative hardware and content to measure performance. For a stutter or failed gesture, give the observed path, timing and device to the investigating owner.
