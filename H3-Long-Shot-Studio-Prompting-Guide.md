# H3 Long Shot Studio — Prompting Guide

Shared reference for emotional acting, line delivery and the user’s H3 Long Shot Studio workflow. Read this file before writing or revising H3 shot prompts.

Updated December 8, 2026, after completion of the nine-episode series. The mandatory rules below incorporate the user's latest framing, visible-content-only, prompt-structure and voice-reference-card workflow, plus later production refinements from Parts 7–9. Methods developed in later episodes supersede conflicting earlier instructions. Historical production wording is preserved where explicitly labeled; apply the current rules when adapting it. Source status and the distinction between established methods and illustrative wording are recorded below.

## Core prompting rules — mandatory for every agent

1. **Subject reference before scene reference**, unless the scene itself is the focus of the shot. Camera/framing words can open the sentence; the first reference tag should identify the subject.
2. **Use this opening order:** camera description → character(s) and position → plate/background positioning → lighting → camera movement or a fixed-camera instruction.
3. **Describe the initial state for every shot type**, including Continuous, Context, 180°, Cutaway, Bridge, Lead in and Cut. Establish the framing, visible layout, starting pose/action, eyelines and prop positions within the intended crop. Never rely on the chip to supply the written layout; do not add unseen details to make that layout complete.
4. **Every dialogue cue needs the line's delivery cadence and emotion.** General voice identity, accent, age and character description belong in the voice ref card and are not repeated in the shot's speaker cue.
5. **Action can continue after dialogue.** Place reactions, gestures, movement or the next event after the line when that is their intended timing.
6. **H3 has no narrative memory; each shot is new.** Describe the present shot. Omit unnecessary past events and absent subjects.
7. **Prompt order is time order.** Write action, speech, reactions and camera changes in the sequence they should occur. One way to force timing is to use these words: **First, Then, Finally (or lastly)**.
8. **Silent prompts begin and end with “No dialogue.”** Those must be the very first and very last lines.
9. **180° is only available for an already-established camera angle.** Use Context first to establish a missing angle; verify the actual frame source before selecting 180°.
10. **Context needs a dramatically different camera view** from its context frame. A small reframing can cause H3 to reuse the frame as a first-frame reference.
11. **Only prompt what is in the shot.** Visual details can change the camera's framing. Omit body parts, surroundings and people outside the intended view. For an off-screen eyeline, give the direction without naming or describing the unseen target.
12. **Omit wardrobe descriptions unless the character interacts with the clothing.** Let the selected reference supply the outfit. Describe a clothing interaction only when it belongs in the visible crop.
13. **Use incidental sounds only, alongside scripted dialogue.** Music and score are handled separately unless the user explicitly requests in-generation music.
14. **Keep shot metadata and the Style Line outside the copyable prompt.** This includes the shot number, chip, duration, Studio settings and continuity notes. Describe the established visible lighting concisely in the prompt; put requests to change the lighting or overall look in the separate Style Line.
15. **Later episode methods supersede earlier instructions.** Apply the latest user revision within an episode. Update reusable examples to match the current rules rather than carrying older conventions forward.

## Instruction precedence and example status

- Follow the user's current instructions. When production methods conflict, the method developed in the later episode takes precedence; within an episode, use the latest user revision.
- Apply the current mandatory rules to all new prompts. An older script, handoff appendix or editor convention does not override them.
- Preserve exact successful wording as an archival reference, with its source and status. Adapt it to the current opening order, crop, voice-card workflow, sound rules and chip meanings before reuse.
- Distinguish a user-established production method, a reported successful generation and a newly adapted example. A proposed prompt alone is not evidence of a successful take.
- Working filenames and part labels can predate the final release numbering. Resolve precedence from the production sequence and latest revisions, rather than the filename alone.

## Only prompt what is in the shot

**Rule of thumb: only prompt what the camera should actually see.**

The user has observed that H3's camera is influenced by the subjects, actions and surroundings described in the prompt, even when the framing instruction says close-up. Treat every visual detail as a request to include it in the composition.

- **Keep body-part cues inside the crop.** In a face close-up, describe the eyes, brows, mouth, breath and small visible head movements. Omit hand placement, a held case or lower-body posture when those are outside the frame. Mentioning hands can make the camera widen or zoom out to include them.
- **Describe only the visible surroundings.** Use the relevant part of the plate and the background features that fit the intended composition. A plate reference does not require an inventory of the whole location. Additional furniture, architecture or objects can pull the view wider.
- **Give an off-screen eyeline without its target.** Use “She looks off-screen left” or “He holds his gaze off-screen right.” Do not identify the person or object being watched, attach their reference tag, or add a description of them. Naming an unseen person can make H3 bring that person into frame even when the prompt says they are off screen.
- **Do not name an unseen subject just to exclude it.** Keep its identity in continuity notes outside the generation prompt. The visual instruction only needs the on-screen subject's gaze direction.
- **A complete initial state is limited to the visible frame.** This applies to every chip, including Continuous. It does not require describing the state of an entire body or room.
- **For a deliberate reveal, introduce the newly visible subject or detail when the camera or action reveals it.** Keep the starting composition limited to its own visible content and write the reveal in chronological order.

| Intended shot | Wording that can pull the framing wider | Preferred visual direction |
| --- | --- | --- |
| Face close-up | Describing hands resting in a lap or holding a case below the frame. | Describe the facial expression and visible head movement. |
| Off-screen eyeline | “She looks at Harry off screen.” | “She looks off-screen left.” |
| Tight interior crop | Listing furniture and architecture throughout the room. | Describe only the background shapes visible within the crop. |

Intentional off-camera dialogue or sound can still be specified as audio. Keep it separate from visual staging rather than adding an unseen speaker or sound source to the composition.

### Example — face close-up with an off-screen eyeline

This illustrates the user's framing rule; it is not a claim of a newly tested generation.

~~~text
No dialogue.

Eye-level frontal tight close-up of <Draconia>'s face, scene left, in <scene1b>. Her chin is level and her lips are lightly pressed together. The visible background is a soft blur of glass and pale lattice shapes. Soft afternoon daylight. The camera remains fixed.

She looks off-screen right. One eyebrow lifts, then a small, reluctant smile reaches one corner of her mouth.

No dialogue.
~~~

## Required prompt structure

### Opening order

| Order | Required description | Purpose |
| --- | --- | --- |
| 1 | Camera setup: framing, height, viewing angle and viewpoint. | Establish what the shot sees at its start. |
| 2 | Visible subject tags, screen positions, starting pose/action and eyelines. Include the scene tag after the subject tags. | Establish who is visible and what they are doing within this framing. |
| 3 | Visible plate layout and background positioning. | Locate only the background features that fit the intended crop. |
| 4 | Lighting. | State the established light for this shot. |
| 5 | Camera movement, or that the camera remains fixed. | Define how the view proceeds from its starting composition. |

For example, “Low-angle close-up of [subject], scene left, in [scene]” begins with camera description while keeping the subject reference before the scene reference. This satisfies both rules.

Keep lighting concise and consistent with the references. Describe the plate's visible layout even on Context and 180° shots. For a close-up, that may be the placement of a few softly blurred features. Do not add unseen props, body parts, people or room details to fill out the opening.

After the opening, write character action, dialogue and reactions in chronological order. When a camera move happens later in the shot, state its timing clearly and place the move with the event that triggers it. Do not inadvertently start the move before that event.

For silent shots, place “No dialogue.” before this opening and again after the final action/sound description. Keep the chip, duration, Style Line and production notes outside the copyable prompt. “Camera description first” means the initial framing, not an in-prompt chip label such as “CUT.”

### Every shot type needs an initial state

A Continuous prompt must describe the actual inherited starting composition and state before progressing. “Continue the previous shot” alone is insufficient. State the current framing, each visible character's position and starting action within the crop, the visible background layout, lighting and camera behavior. Omit unseen body parts and unnamed off-screen eyeline targets.

For Context, 180° and Cutaway, describe the new view and its initial layout explicitly. For Bridge and Lead in, describe the starting state as well as the required ending state. Keep the ending of one rendered shot and the beginning of the next physically and emotionally compatible.

### Complete example — station two-shot

This adapts the user's station example to the required opening order and voice-ref-card rule. The dialogue and reaction are retained. Set the Studio join chip separately based on the actual surrounding shots.

~~~text
Frontal medium two-shot from across the concourse, looking slightly up at <Draconia>, scene right, and <Darry>, scene left, standing in <scene1b>. Draconia is looking up at the roof; Darry stands beside her, turned slightly toward her. The lattice roof fills the upper background, while travellers pass out of focus behind them. Afternoon daylight filters through the glass roof. The camera remains fixed.

Draconia lowers her gaze from the roof. Her eyes are wide, her cheeks slightly flushed, and she takes a moment to gather herself. She leans toward Darry and raises her voice over the station noise.

(s1), <Draconia>, calling over the noise, flustered, with quick phrasing and a short pause before “loud”:
<d>[English] Is it always this loud? </d>

Darry leans closer and calls back with a reassuring smile.

(s2), <Darry>, projecting over the noise, warm and reassuring, at a brisk conversational pace:
<d>[English] No worse than a packed Quidditch stadium! </d>

Draconia blinks at him, still flustered. One eyebrow lifts at the comparison, and a reluctant little smile breaks through.
~~~

## Every shot stands on its own

**H3 does not have memory. Treat each shot as a new generation.**

Describe the subjects, action, camera and sound being generated in the current shot. Omit past events and absent subjects that are not part of this shot. There is no need to explain “after someone has left the scene” when that person is not in the current shot. Mention a departure when the departure itself is shown during this shot.

For example, if the current shot contains only Draconia, describe her directly:

~~~text
No dialogue.

Eye-level frontal medium close-up of <Draconia>, scene left, in <scene1a>. Her gaze rests ahead. The visible background contains soft red upholstery and blurred window shapes. Soft window daylight lights her face. The camera remains fixed.

She lowers her gaze and draws a slow breath.

No dialogue.
~~~

The join chip can supply specific reference frames and sound as described below. Those supplied inputs provide continuity; the prompt should still describe the current shot directly.

## Prompt order controls event order

**H3 prompting is order sensitive. Actions and events generally happen in the order they are written.**

Write movement, dialogue, reactions and camera actions in their intended chronological order. Put the initiating action before its consequence, and make clear which character acts first.

- One way to force timing is to use these words: **First, Then, Finally (or lastly)**. Attach each word to a concrete action or camera event; name any required pause or hold separately.
- Describe the starting situation, then the first action, then the response.
- Put an emotional reaction after the event that causes it.
- Place dialogue where it should occur relative to movement and reactions.
- Use “then,” “after” and “before” to clarify sequence; use “while” when actions should overlap.
- Place camera changes at the point where they should happen.

For example:

~~~text
First, Draconia stops abruptly. Then, Darry continues forward another half step before her hooked arm pulls him back, throwing him slightly off balance. The camera stops with them. Finally, Darry catches himself and looks back at her.
~~~

This establishes Draconia stopping first, followed by Darry's continued momentum, the pull, and his reaction. Keep that sequence in the written prompt.

## Reference syntax and placement

**The subject reference precedes the scene reference, unless the scene is the actual focus.** Begin with the camera description, then identify the subject and screen position before introducing the scene tag.

Include the intended plate tag in **every** shot prompt, including Continuous, Context and 180°. The first reference callout can influence attention and initial framing. Keep the subject reference first when the actor is the focus.

~~~text
Eye-level tight close-up of <Draconia>'s face, scene left, asleep in <scene1a>. Her eyes are closed and her cheek is turned slightly toward the lens. Soft red upholstery fills the visible background. Soft window daylight illuminates her face. The camera remains fixed.
~~~

This is a silent visual-structure excerpt; a complete silent prompt also needs “No dialogue.” at both ends.

If the environment is the subject, its tag can come first after the camera description. This exception concerns reference order. It does not change the Studio chip or remove the requirement to describe the initial state.

## Wardrobe, Style Line and incidental sound

- **Wardrobe:** omit outfit descriptions unless clothing is being interacted with. Describe the visible action, such as touching a scarf or drawing an object from a pocket, without inventorying the outfit. Do not add an interaction outside the crop.
- **Lighting and style:** the prompt briefly states the established light visible in this shot. Put relighting requests, colour treatment and overall visual styling in the separate **Style Line**, outside the copyable prompt. Keep it consistent with the approved references and adjoining shots.
- **Sound:** describe incidental ambience and action sounds, such as room tone, wind, footsteps, a mechanical click or fire crackle. Include scripted dialogue where required. Do not request a generated musical score or soundtrack unless the user explicitly asks for it; keep the music plan in separate assembly notes.
- **Timing and visibility:** place a specific sound at the event that produces it. An off-screen line or sound may precede a visible reaction without bringing its source into the composition. Keep audio directions separate from visual staging.
- **Delivery:** keep the shot number, chip, duration, Style Line, Studio settings and continuity notes outside the copyable generation prompt. A silent prompt still starts and ends with “No dialogue.”

### Default Style Line

Use this default Style Line for each shot, replacing the placeholders with the established time of day and lighting description. Keep it in its own copyable text box outside the shot prompt.

~~~text
Cinematic photoreal, shallow depth of field, (time of day), (lighting description). Restrained contrast, natural skin tones, subdued colors.
~~~

## Character relative size

Added December 8, 2026. MiniMax's official prompt guides say nothing about character height or relative size. The method below follows a third-party note on character scale (CompareHeights, "MiniMax H3 for Character Scale and Previsualization") and has not yet been tested in this production.

**Why scale drifts:** H3 infers each character's size frame by frame. Depth, camera movement, pose and occlusion all change apparent size, so a tall character stepping toward the camera while a short one moves away can appear to swap heights. Repeating "keep the same size" in the prompt does little; give H3 visual evidence and let the reference carry the scale.

### 1. A height reference card (silhouette)

Add one picture card in Cast & Scenes that shows only the characters' relative height.

- Both figures full body, side by side, standing on one shared baseline, neutral pose.
- **Silhouettes, not a full-colour picture.** The character cards already carry faces and outfits; a full-colour group picture competes with them and can leak its own pose, lighting, background or an extra copy of a character into the Shot. Solid shapes also survive the heavy downscaling references get, where faces do not.
- Plain light background with **dark grey** figures (not pure black), so the shapes are less likely to appear as shadow figures in the video.
- Describe the card as a height chart, for example: `height comparison: <Darry> (left) is a head taller than <Draconia> (right)`.
- Set its Retention to **attribute_transfer**: the proportions carry over, the picture itself is not copied.

**Fallback:** if the silhouettes show up in renders as shadow figures, or H3 ignores them, switch to a full-colour picture of the characters together on a plain background, matching their character cards, with Retention **weak_reference**. Test either version on one two-shot against the same seed without the card before using it across a project.

### 2. State the difference on the character cards

Write the height relationship into each character's card description, as a relationship rather than a measurement, for example "a head taller than `<Draconia>`". This keeps identity on the card (where it reaches every Shot that names the character), consistent with the voice-card and wardrobe rules above.

### 3. Show height inside the crop

In close-ups and two-shots, express height through what is visible rather than stating it: eyelines and head angles such as "she looks up at him" or "he tilts his head down toward her". This follows the **only prompt what is in the shot** rule; do not describe full bodies or footing outside the crop just to show height.

### 4. Hold camera distance in two-shots

When both characters share the frame and their height matters, place them at the same distance from the camera ("both at the same distance from the camera", "standing side by side") to avoid depth changing their apparent size.

## H3 Long Shot Studio: choosing a Shot's join chip

These workflow definitions were supplied by the user. Use them when choosing the actual Studio chip. They supersede the older four-type shortcuts in historical scripts.

Each Shot has a chip that sets how it joins the Shot before it. Clicking the chip cycles through the choices; which ones show depends on what is rendered next to the Shot. Shots rendered at another size cannot be joined to, so the chip treats them as absent and only offers a hard cut.

| Chip | What it does | Use it when |
| --- | --- | --- |
| **Continuous** | Carries on from the end of the Shot before; its last **22 frames, picture and sound, are pinned**, as one unbroken take. | The camera keeps rolling: same moment, same action, no cut. |
| **Bridge** | Continuous, but pinned at both ends: flows out of the Shot before and into the Shot after. | Filling a gap between two Shots already rendered. Give it **5 seconds or more** and write where it has to end up. |
| **Lead in** | Starts fresh, but its end is pinned so it flows into the Shot after. | A new Shot that must arrive exactly where an already-rendered next Shot begins. |
| **Context** | A hard cut. The previous Shot's last frame is a reference for **place and light only, not faces**. | A dramatically different camera view in the same scene and moment; also establishes an angle before it can be revisited with 180°. |
| **180°** | Like Context, but takes its frame from **two Shots back**. | Returning to established shot/reverse-shot angles: C matches A, D matches B. Establish a missing angle with Context first. |
| **Cutaway** | Like Context; the Shot after it continues from the Shot **before** the cutaway, as though the insert were not there. | B-roll or an insert within continuous action: a hand, clock, or view. |
| **Cut** | A fresh Shot from references, with nothing carried over. | A new scene, time jump, or different location. |

### Options on Context, 180° and Cutaway Shots

**Context frame**, per Shot or from the project default:

| Setting | Behavior |
| --- | --- |
| **Small + soft** — default | A shrunk, blurred frame; preserves reference likeness best. |
| **Full** | The frame as it is; more set detail and more influence. |
| **Off** | No frame; renders like a Cut. |

**Small + soft strength**, in Settings:

- **Size:** default **50%**.
- **Blur:** default **5**.
- Smaller and blurrier pulls less. Try **35% Size / 8 Blur** when the context frame is too strong.

**Retention**, in Settings:

| Setting | Behavior |
| --- | --- |
| **partially_preserved** — default | Keeps the same place and light. |
| **weak_reference** | Less influence, with more risk of room drift. |
| **reference** | Experimental. |

**Frame from**, per Shot:

- **Auto** follows the join chip's rule.
- Pick any earlier Shot manually when the angle to match is **three or more Shots back**.

### Options on Continuous Shots

Each of these is off by default.

| Option | Behavior | When to use |
| --- | --- | --- |
| **Colour lock** | Eases the Shot back to the colour and brightness at the start of its chain. Costs nothing. | Long static chains where colour and brightness burn builds up. |
| **Refresh handoff** | Redraws the pinned frames before pinning them, cleaning accumulated grain. Adds about **one minute per Shot**. | Long static chains with growing grain/noise. |
| **Let colour change** | Appears only when Colour lock is ticked. Following Shots match this Shot's changed lighting. | Tick on the Shot where the light is deliberately meant to change. |

### Rules of thumb from the user

- Burn and noise build up on long chains of **static Continuous** Shots: locked camera, little movement. Use Colour lock and Refresh handoff there. Shots with movement rarely need them.
- If faces drift toward a famous likeness on Context, keep Small + soft, reduce Size and increase Blur if needed, and **name each visible character in the prompt**.
- Continuous inherits the preceding Shot's ending sound. Room tone carries cleanly; a voice that has drifted can carry too.
- **Render all** splits the run at every Context, 180° and Cutaway Shot, and waits for the Shot each one takes its frame from.

## Applying the join chip while writing prompts

The following writing guidance is derived from the user's chip definitions.

Choose the chip first, then write the prompt to fit the frames and sound that will be supplied. **Every chip still requires a complete written initial state and layout within the intended frame**, using camera setup → visible subjects and positions → visible background → lighting → camera movement. Pinned frames and context references do not replace that description. Do not add off-screen subjects or unseen body parts.

| Join | Prompting consequence |
| --- | --- |
| **Continuous** | Start from the actual preceding ending: framing, position, gaze, movement, breath and sound. Continue the action. Camera movement may be part of the same unbroken take. |
| **Bridge** | Specify both the inherited starting action and the required ending state. Reserve at least five seconds. |
| **Lead in** | Establish the fresh starting setup and describe how it arrives at the next rendered Shot's starting state. |
| **Context** | Specify a dramatically different camera view, each character's placement and names, eyelines, and present emotional state. The context frame supplies place/light continuity. |
| **180°** | Use only when the required earlier angle has been established; use Context first if it has not. Describe the view explicitly and check the actual frame source. |
| **Cutaway** | Describe the insert and any off-camera line. Plan the following main-action Shot to resume from the Shot before the insert. Play a carried line once. |
| **Cut** | Establish the scene, time, location, framing, characters and starting action from the intended references. |

A camera moving within one take can remain Continuous. An edited jump to a new angle in the same scene can use Context or 180°. A new scene or time jump uses Cut.

Historical scripts use **Cut** for many new camera setups and spell the insert type **Cut Away**. Preserve those historical source labels when quoting the scripts; use the current Studio chip meanings and the label **Cutaway** when preparing new work.

### Establish an angle before using 180°

Use Context to establish a missing reverse angle before selecting 180° for that view. The 180° chip takes its reference from two Shots back, so check that this source contains the intended established angle.

| Shot | Chip | Camera view |
| --- | --- | --- |
| A | Cut | Establish the first angle. |
| B | Context | Establish the reverse angle with a dramatically different camera view. |
| C | 180° | Return to A's established angle. |
| D | 180° | Return to B's established angle. |

### Make Context camera changes dramatic

A Context shot must describe a camera view dramatically different from the supplied context frame. A small reframing or minor angle adjustment can cause H3 to use that frame as a first-frame reference and retain the previous setup.

Make the intended camera position, viewing angle and framing clear at the start, then identify the subjects and their positions before the plate tag. Describe the new view's background layout, lighting and camera movement explicitly.

### Emotional continuity and inherited sound

- Carry a Continuous Shot's ending emotion forward: wet eyes stay wet, a released jaw stays relaxed, and the next breath follows the preceding one.
- Describe the next visible change without replaying the action or line already completed.
- On Context and 180°, re-establish the framing, placement, expression and gaze in the prompt; select the intended character and voice reference cards.
- Keep recurring voice identity in the voice ref card. Put only the line's cadence, emotion and delivery in its speaker cue.
- Remember that a drifted voice can be inherited by a Continuous handoff. The voice card does not remove the pinned sound dependency.
- For a Bridge or Lead in, match the target physical and emotional state as well as the composition.

### Silent shots in this workflow

For every shot without spoken dialogue, the prompt must begin with **“No dialogue.” as its very first line** and end with **“No dialogue.” as its very last line**. Between those lines, describe visible actions and breathing.

~~~text
No dialogue.

Eye-level frontal tight close-up of <Character>, scene left, seated in <sceneTag>, with her gaze held ahead and a small smile. The window fills the softly blurred background. Soft daylight enters from the window. The camera remains fixed.

Her smile fades. She lowers her gaze, takes a short breath, and presses her lips together.

No dialogue.
~~~

Keep speech-like acting cues such as “as if to speak” out of these silent prompts.

## Agent handoff

Read **H3-Long-Shot-Studio-Prompting-Guide.md** before drafting or revising H3 prompts. Apply the mandatory rules at the top to every shot.

- Open with camera description, then characters and positions, background layout, lighting and camera movement.
- Keep subject reference tags before the scene tag unless the environment is the focus.
- Describe the initial state and visible layout for every chip, including Continuous. Match the actual inherited state without adding details outside the crop.
- Only prompt what is in the shot. Omit unseen body parts and surroundings. Give off-screen gaze directions without naming their targets.
- Include the intended plate reference in every prompt.
- Keep general voice identity in the voice ref card. Each dialogue cue includes the line's cadence and emotion.
- Place any necessary action or reaction after the relevant line.
- Describe the present shot and omit irrelevant history or absent subjects.
- Write events and camera changes in their intended time order.
- Use “First,” “Then,” and “Finally” or “Lastly” to make required event order explicit.
- Begin and end every silent prompt with “No dialogue.”
- Establish a missing angle with Context before using 180°. Verify the selected source frame.
- Give Context a dramatically different camera view; preserve eyelines and screen direction.
- Omit wardrobe descriptions unless clothing is interacted with inside the visible crop.
- Use incidental sounds alongside scripted dialogue; keep the music plan separate unless in-generation music is explicitly requested.
- Put the shot number, chip, duration, Style Line, Studio settings and continuity notes outside the copyable prompt. Use the default Style Line with its time-of-day and lighting placeholders filled in.
- Apply later episode methods over conflicting earlier instructions, and the latest user revision within each episode.
- Historical source wording is archival. Adapt it to these current rules before using it for new generation.

## Camera reference: Part 2 — One Small Detour

The user identified Part 2's carnival film as a successful camera-work reference. Use its movement, framing and focus patterns when developing playful discovery scenes and romantic montages.

Original source: [harry-draconia-carnival-storyboard.html](https://chatgpt.com/library?file_id=libfile_2fb072286f54819188de3339cfdd9e4f&account_id=personal), saved version 16: 30 shots, 159 planned seconds. This is a review of its saved prompts, informed by the user's assessment of the film.

### Camera patterns preserved in the original prompts

| Original shot(s) | Camera direction | Reusable pattern |
| --- | --- | --- |
| 1 | Begin low behind the entrance ironwork; glide forward and crane from knee height to above their shoulders. | Reveal a new place through a clear starting obstruction and a defined rise. |
| 6 | Knee-height tracking beside joined hands; move at their walking pace; lamp posts wipe through the foreground. | Track a meaningful detail while nearby objects create parallax. |
| 7–8 | Small lateral reveal toward the carousel; low view through brass poles discovering the seated couple. | Use a short sideways move to reveal the object of a character's attention or the next composition. |
| 9 | The mounted camera travels at the horse's speed, with a gentle vertical bob; a brass pole gives way to her laughing face. | Define the camera's physical relationship to the moving subject. Let background movement supply energy. |
| 10 | Brief rack focus from a gold horse ear in the foreground to Harry watching her. | Shift attention between two named focal subjects. |
| 11 | Extreme-low stationary insert; horses cross in sequence and brass poles wipe across the lens. | Let action move through a fixed camera for a change of rhythm and scale. |
| 13 | Camera moves with the spinning teacup while carnival lights sweep behind the couple. | Keep the camera attached to the action's moving frame of reference. |
| 14 | Harry's face begins too close to the lens; a sudden handheld crash pullback reveals a medium shot, with slight shake and brief loss of focus. | Use a single energetic change in scale to punctuate a playful moment. |
| 15–16 | Backward or side tracking with the swings; slight handheld bob, moving hair and a brief soft-focus recovery. | Allow modest, motivated camera imperfection during physical movement. |
| 19 | Gondola point of view; tilt down over the pier and carnival lights. | Show what the characters are seeing with a clear viewpoint and direction. |
| 20 | Tilt from joined hands to faces inside the gondola. | Move from a small relationship gesture to the reaction it produces. |
| 21–23 | Gentle push toward a tender expression; hold close on the return look; slide past a screen and settle for the quiet conversation. | Let the movement ease and settle as the emotional pace becomes quieter. |

### How to write camera prompts in this style

- Open with the camera setup, then subjects and positions before the scene tag; follow with background layout, lighting and camera movement. The scene tag can come first only when the environment is the subject.
- Name the camera's relationship to the action: beside the walking hands, moving with the cup, or matching the horse's speed.
- Give the move a clear purpose and endpoint: reveal the carousel, arrive at the laughing face, or tilt from hands to faces.
- Name a foreground object when it should obscure and reveal the subject.
- For focus changes, name what is sharp first and what becomes sharp afterward.
- Choose one dominant move for the shot, with a brief focus adjustment or natural bob when useful.
- Describe camera movement and character actions in their intended order.
- Use the current join-chip rules. The original storyboard's historical Cut/Context/Cut Away labels do not automatically determine the correct Studio chip today.
- Keep shot chip and duration outside the copyable prompt. Put “No dialogue.” at both ends of every silent prompt.
- Treat the examples below as updated wording, rather than verbatim original prompts or newly tested generations.

### Adapted example: tracking with the carousel

Suggested duration: 6 seconds. Choose the join chip from the actual surrounding shots.

~~~text
No dialogue.

Eye-level medium close two-shot of <Draconia>, scene left, and <Darry>, scene right, riding adjacent carousel horses in <scene2>. She faces forward; he watches her. A brass pole in the foreground partly obscures Draconia's face. Warm booth lights form the soft background against the night. Carousel practicals light their faces. The camera travels at the same speed as her horse, with a gentle vertical bob.

The pole slips clear of her face as the camera moves slightly sideways. She turns toward <Darry> on the adjacent horse and her smile opens into delighted laughter. Warm booth lights sweep softly behind her.

No dialogue.
~~~

### Adapted example: a playful handheld pullback

Suggested duration: 5 seconds. Choose the join chip from the actual surrounding shots.

~~~text
No dialogue.

Eye-level handheld extreme close-up of <Darry>, scene center, beside the teacups in <scene4>, his forehead and chin cropped by the frame. He faces the lens with a small grin. Carnival lights blur behind his shoulders. Warm ride practicals light his face. The camera suddenly pulls back to a medium shot, shaking slightly and briefly losing focus.

He bursts into laughter and playfully reaches toward the lens. Focus settles on his face.

No dialogue.
~~~

### Adapted example: following joined hands

Suggested duration: 4 seconds. Use Cutaway when this is an insert within the main continuous action.

~~~text
No dialogue.

Close detail at knee height of <Draconia>'s right hand holding <Darry>'s left as they walk through <scene1>. Their joined hands move gently with their steps. Lamp posts stand near the camera, with carousel lights blurred in the background. Warm carnival practicals light their hands. The camera tracks alongside at their walking pace, letting nearby lamp posts pass softly across the foreground. End with their joined hands against the blurred carousel lights.

No dialogue.
~~~

## Flying reference: Part 4 — The Flight

The user identified the flying prompts from The Flight as successful examples. Carry forward their precise camera-to-rider relationships, visible speed cues, broom orientation and chronological stunt descriptions.

### Source coverage

- [harry-draconia-part3b-passing-by.html](https://chatgpt.com/library?file_id=libfile_70b051ca74108191bf42cca7460b794d&account_id=personal), saved version 4, contains updated tower-flyby and head-on flight prompts in its first two shots. Its remaining avoidance-story draft predates the completed rescue film.
- Later production excerpts were recovered from the Quidditch Practice Encounter conversation, November 8–10, 2026. The vertical-loop prompt below was recovered as full text. The hoop roll, accident, fall, catch and landing survive here as production-note summaries, not a complete verbatim final shot list.
- Updated examples are new wording fitted to the current prompting rules. The user's assessment identifies the source sequences as successful; no new generation tests were performed for this guide.

### Reusable flying patterns

| Source | Camera and action pattern | What to preserve |
| --- | --- | --- |
| Saved shot 1 | A slow pullback into a viewing gallery, followed by a split-second lateral flyby close to the rail. | Give the empty setup and the fast pass separate timing; let the rider briefly blur while the rail and architecture establish speed and scale. |
| Saved shot 2 | The camera races backward directly ahead of the rider at broom height, matching her speed and keeping her face the same size. | State relative camera speed and distance. The rider remains readable while nearby posts and grass create motion. |
| Saved shots 4–5 | Profile views hold each rider's screen direction while stands slide behind. | Match the flight axis and make the moving background support a clear rider silhouette. |
| Saved shot 10 | Three-quarter-rear view of one shallow bank into an open lane. | Keep hands planted, the rider seated, and the broom nose turning with the course. |
| Production shot 5B, November 8 | Side tracking becomes an upward whip-tilt as the rider climbs, loops in profile, inverts at the crest and pulls out level. | Write each phase of the maneuver in order and name the broom nose as the leader of the flight path. |
| Production hoop sequence, November 8 | A rear over-the-shoulder camera is fixed behind and above the right shoulder and rolls with the rider through a full 360° twist. | State whether the camera rotates with the rider. Keep the shoulder in frame as the environment rotates. |
| Later hoop-approach correction | The dive approaches the center hoop from outside the field toward midfield, on a descending path, with the horizon out of view. | Define the destination, approach side and descent clearly. Do not combine incompatible approach directions from earlier drafts. |
| Production accident, November 9 | Rear tracking follows her looking down, snapping forward, gasping, banking left, clipping the rim, and being flung off the shaft into a one-hand hang. | Put the initiating action before each consequence. Separate the hang, overhead call, release and fall into readable beats. |
| Production fall, November 9 | A straight-down overhead view keeps the broom near the foreground as the rider falls away. | Fix the camera's relationship to the broom and let increasing separation show the fall. |
| Production catch | The rescue is covered in a medium-wide front three-quarter view, followed by a tighter gliding reaction shot. | Show the approach, contact, broom dip and stabilization as distinct phases. Specify one coherent screen direction for the shot being written. |
| Production landing, November 10 | Ground-level wide front three-quarter view behind the bleachers; the broom levels, boots touch sequentially and bent knees absorb the weight. | Make the deceleration and transfer of weight visible before the final standing pose. |

### Original saved wording: head-on flight

Source: saved version 4, shot 2, 5 seconds. This is archival wording; apply the current subject-first and silent-shot rules when adapting it.

~~~text
Low front-facing tracking shot in <scene2>. <Draconia> is already flying at full speed. The camera is directly ahead of her at broom height, looking back as she flies toward the lens. The nose of <broomD> points straight at the lens and leads her flight. She leans low over the shaft, both hands steady, eyes focused down the lane just past the camera. Her braid and the broom’s bristles stream behind her. She blinks naturally against the wind.

The camera races backward down the pitch at her speed, keeping her face in focus and the same size in frame. The timber wall runs close along scene right. Each post enters large at the near right edge, flashes past her shoulder and shrinks into the distance behind her. Grass rushes in from the bottom of frame and streams away behind her. She holds a straight line at a steady height. Continuous rush of wind.
~~~

### Recovered production wording: vertical loop

Source: production conversation, November 8, 2026, shot 5B, Continuous, 6 seconds. Preserved as recovered; its opening refers to the preceding setup. Use the current standalone-prompt wording when adapting it.

~~~text
Continue the tight side-tracking view in <scene3>. <Draconia> is still flying low and fast toward scene right, both hands on the level shaft of <broomD>. She sharply pulls the nose up into a steep climb. The camera stops moving sideways and whip-tilts up from broom height, revealing her full silhouette against the sky as she climbs away. She tilts her head back, eyes focused through the turn, and flies one large vertical loop in profile. The broom nose leads the whole circle. She goes fully upside down at the crest, dives down the other side, and pulls out level at her original height, still moving fast toward scene right. The wind rush swells on the descent.
~~~

### Updated example: head-on tracking at speed

Suggested duration: 5 seconds. Choose the chip from the actual surrounding shots.

~~~text
No dialogue.

Low front-facing tracking close-up of <Draconia>'s face and shoulders, scene center, moving fast toward the lens in <scene2>. Her eyes are focused just past the camera and loose strands of hair stream backward. Timber posts fill the visible background along scene right, receding behind her. Late-afternoon sunlight lights her face. The camera races backward directly ahead of her, matching her speed and keeping her face the same size in frame.

Timber posts flash past at the right edge. She blinks naturally against the wind.

Wind rush and soft cloth movement.

No dialogue.
~~~

### Updated example: climb, loop and level out

Suggested duration: 6 seconds, following the recovered production timing. Use Continuous when the actual prior shot ends on this side-tracking flight state.

~~~text
No dialogue.

Broom-height medium side-tracking view of <Draconia>, scene center, flying low and fast toward scene right on <broomD> in <scene3>. Both hands and the level shaft are visible within the frame. Stands slide behind her beneath a strip of open sky. Late-afternoon sunlight lights the rider and field. The camera initially tracks beside her at her speed.

She sharply pulls the broom nose into a steep climb. The camera stops its sideways travel and whip-tilts upward, revealing her full silhouette against the sky.

She tilts her head back and flies one large vertical loop in profile, with the broom nose leading the circle. She inverts at the crest, dives down the far side, then pulls out level at her starting height and continues toward scene right.

The wind rush swells during the descent.

No dialogue.
~~~

### General lessons for flying prompts

- Open with camera framing, then define the starting flight state: subject position, already airborne or taking off, heading, height and body position. Follow with background layout, lighting and the camera's movement.
- Describe the camera relative to the rider: directly ahead, alongside, rear three-quarter, attached over the shoulder, or straight overhead.
- Use nearby scenery, hair, cloth and bristles to show speed. Keep the subject's distance from the camera deliberate.
- Specify whether the camera stays level, tilts, or rolls with the rider.
- Make the rider, hands and broom respond together through each maneuver.
- Write stunts as ordered phases with a clear finishing direction and height.
- Carry the visual end state into the next Continuous shot through its supplied handoff; describe that state directly in the new prompt.
- Apply current reference order, dialogue markers and join-chip rules when reusing older wording.

## Later production refinements — Parts 7–9

These methods and staging refinements take precedence over conflicting earlier instructions. Working labels such as Part 7A, Part 7B and Pt8 are retained in source filenames even where the released episode numbering differs. The examples below apply the current rules to later production directions; their newly adapted wording is not presented as a tested take.

- **Protect a tight composition by removing competing detail.** In the reunion's book opening, an irrelevant fireplace reference pulled the framing away from the intended book view. Keep only what belongs in the current crop; introduce the wider environment when the camera reveals it.
- **Make over-the-shoulder geometry measurable.** Specify the camera's shoulder side and height, how much shoulder/hair occupies the foreground, and the visible subject's distance and framing. Later sofa and doorway corrections used a tight foreground edge and explicit depth to avoid a distant full-body subject or hair dominating the image. Use the actual rendered spacing when continuing.
- **Anchor reveals to the correct part of the environment.** The train reveal starts abreast of the middle carriages, reveals those carriages first and keeps the locomotive farther scene left while the camera rises. State the camera's starting relationship and what appears first so the move preserves the intended geography.
- **Specify contact and movement in causal order.** The Seine snow-swipe/chase and pedicab stop/bump staging depend on who initiates the movement, the active hand or turn when visible, and the other character's response. Use First, Then and Finally/Lastly for distinct phases. Preserve the resulting spacing, direction and expression in the next shot.
- **Separate emphasis from volume.** Later departure delivery used “UH-uh” with stress on the first syllable without raising the voice. Name the stressed word or syllable and the intended volume. The Paris driver's stronger accent from `[French]` on English words is a user-observed result, documented in the language-tag section; it does not replace the stable voice card.
- **Let an emotional payoff change the delivery.** For Part 9's milkshake beat, the requested change is embarrassment easing into surprised happiness and a grateful soft smile. Give that line its own emotion and cadence instead of carrying a teasing delivery through the whole exchange.
- **Write the point where the camera stops following.** Part 9's final direction moves from the owl above the beach up to the moon, then stops tracking while the owl flies away and recedes across the moon. Separate the upward move, the settled composition and the subject's departure in the written sequence.

### Adapted example — gratitude after embarrassment

Production basis: the later Part 9 milkshake-line revision. Choose duration and chip from the actual surrounding shots. This is an adapted full prompt, not a verbatim final take.

~~~text
Eye-level frontal medium close two-shot of <Darry>, scene left, and <Draconia>, scene right, standing behind the table in <scene7e>. Darry looks toward her; Draconia looks ahead with a small, embarrassed smile. White linens fill the lower foreground, with curtains and plants softly blurred behind them. Warm firelight moves gently across their faces. The camera remains fixed.

First, Draconia glances down. Then, she turns toward Darry, her embarrassment easing into surprised happiness.

(s1), <Draconia>, quietly grateful and happily surprised, with unhurried phrasing and gentle emphasis on “strawberry”:
<d>[English] You got me strawberry milkshake. </d>

Finally, she gives him a small, grateful smile and holds his gaze.

Soft fire crackle.
~~~

### Adapted example — upward move, stop and release

Production basis: the later Part 9 owl-and-moon ending. Use Continuous only if the rendered preceding shot actually ends on the aerial owl/beach composition described here. The milkshake remains the emotional payoff; this later ending direction supersedes an older instruction to make the milkshake the final image. The new wording is illustrative, not a newly tested generation.

~~~text
No dialogue.

High aerial over-the-shoulder view from just behind <prop5>, with <Darry> and <Draconia> visible as two small figures walking together along the beach far below in <scene7d>. The flying owl's head and upper wing edges occupy the lower foreground; the couple are near the lower center of the distant beach, beside the moonlit water. Cool moonlight outlines the feathers and silvers the sea. The camera initially follows the owl at its speed.

First, the camera tilts upward toward the moon, and the beach slips out of view. Then, the camera settles on the moon and stops following the owl. Finally, the owl continues flying away, becoming smaller as it recedes across the moon. Hold the fixed view as it disappears into the distance.

Faint wind.

No dialogue.
~~~

## General emotional acting and line delivery

### The basic pattern


**Emotion and control → a visible change → the sound of the line → a brief reaction.**

An emotion label gives the scene direction. The next sentence makes it playable. Choose a small number of cues that the camera and microphone can actually capture.

~~~text
[Character] [one visible action].

[Speaker marker], [character tag], [cadence and emotion for this line]:
<d>[English] [Exact dialogue.] </d>

[One brief reaction, if the shot needs it.]
~~~

For example:

~~~text
She holds his gaze, then swallows.

(s1), <Draconia>, pleading quietly, slightly unsteady, with a short pause after “Father”:
<d>[English] Father... please. </d>

Her lower lip trembles once before she steadies it.
~~~

This is a performance excerpt illustrating the method, not a complete shot prompt or a quotation of the original full prompt. Precede it with the required camera, initial state, layout, lighting and camera behavior. The character's general voice identity comes from the voice ref card.

## 1. Decide what kind of emotion this is

Specify both the feeling and how openly it appears.

| Decision | Examples |
| --- | --- |
| Main feeling | Hurt, anger, relief, affection, embarrassment, fear |
| Intensity | Slight, noticeable, strong, overwhelming |
| Control | Concealed, contained, beginning to break, openly expressed |
| Change during the shot | Suspicion eases into curiosity; a smile fades; anger gives way to shock |
| Immediate purpose | Asking for reassurance; ending an argument; admitting something; reassuring someone |

“Sad” leaves many performances possible. “Hurt and trying to keep her composure” narrows the choice. Follow that description with one or two physical cues.

The immediate purpose helps distinguish lines spoken with the same emotion. A frightened person asking for help speaks differently from a frightened person trying to sound reassuring.

## 2. Choose visible evidence

Use an action that fits the framing. A close-up can show a swallow or a small change around the eyes. A wide shot needs posture, distance or a larger movement.

| Emotion | Useful visible cues | Useful vocal cues |
| --- | --- | --- |
| Worry | Eyes briefly check the doorway; fingers tighten around an object | Quieter question; careful wording; a pause before the concern |
| Fear | Breath catches; body draws back; eyes fix on the threat | Shorter phrases; quicker breathing; words arrive unevenly |
| Guardedness | Chin stays level; lips press together; gaze briefly breaks | Short answers; precise consonants; restricted variation in pitch |
| Hurt | Smile fades; gaze lowers; a swallow delays the reply | Smaller voice; slower onset; slight instability on one word |
| Held-back tears | Eyes become wet; lower lip trembles once; jaw steadies | Breath catches before the line; words remain clear |
| Open crying | Tears run; shoulders shake; two or three uneven breaths | Audible catches between phrases; a wavering voice |
| Controlled anger | Jaw tightens; gaze becomes fixed; hands stop moving | Firm consonants; deliberate pauses; an even or slightly lower pitch |
| Anger breaking through | A sudden step forward; shoulders square; breath shortens | Firmer onset; faster phrases or a brief increase in volume |
| Shame or embarrassment | Gaze drops; a small smile is suppressed; hands become awkward | A delayed answer; self-conscious hesitation; a quieter ending |
| Affection | Eyes soften; shoulders release; a small smile develops | Warmer tone; unhurried phrasing; direct, simple words |
| Relief | One long exhale; jaw releases; posture settles | Easier breath; less tension; a small laugh after the reply |
| Joy | Smile reaches the eyes; movement becomes freer | Brighter tone; quicker response; a breath of laughter |
| Disbelief | A brief stillness; brow lifts; eyes search the other person's face | A delayed start; emphasis on one word; a questioning finish |
| Dry amusement | One eyebrow lifts; a mouth corner moves | An even tone; a slight pause before the key word |
| Resolve | Gaze steadies; hands settle; posture becomes upright | Clear articulation; an even pace; a firm ending |

These are choices, not a checklist. Pick the cues that tell this particular moment and fit the visible crop. Omit hand, arm or posture cues when those body parts are outside the frame; do not widen a face close-up just to include a cue. A character does not need to look away, swallow, blink and tremble in every emotional shot.

## 3. Voice ref card versus line delivery

**The voice ref card supplies the character's general voice identity. Do not repeat age, accent, general pitch, background or personality descriptions in each dialogue cue.** Select the correct card and use the speaker cue only for the current line's cadence, emotion and delivery.

Every spoken line needs both an emotional reading and a cadence instruction, kept concise: for example, cheerful and confident with brisk phrasing, or worried with a pause before the question.

~~~text
(s1), <Character>, [emotion], [pace, pause, emphasis or other cadence cue]:
<d>[English] [Exact dialogue.] </d>
~~~

The most useful delivery controls are:

| Control | What to specify |
| --- | --- |
| Volume | Normal conversational volume, quiet, almost whispered, raised, a brief shout |
| Pace | Unhurried, clipped, rushed, halting, a pause between two phrases |
| Breath | Steady, a breath caught before the line, short uneven breaths between phrases |
| Vocal steadiness | Firm, barely steady, a slight tremor on one word, voice breaking at the end |
| Articulation | Precise consonants, softened consonants, words pushed out quickly |
| Emphasis | Name the particular word that carries the feeling |
| Ending | Trails off, finishes firmly, rises into a question, softens on the final word |

Choose the most important one or two controls. For example, “quiet, with a slight tremor on ‘please’” is already a usable instruction.

Volume, pitch and emotional intensity are separate choices. Strong anger can be delivered at conversational volume. A quiet admission can carry a great deal of feeling.

“Soft” can describe the sound of a voice or its volume. Specify “warm tone at normal conversational volume” when that is the intended performance.

### Voice timbre prompting with language tags

**User-observed H3 behavior:** When a French-accented character speaks English words, placing `[French]` inside the dialogue tag has produced a stronger French accent than `[English]` on the same words. Keep the written dialogue in English. For the Paris pedicab driver, use his voice reference card for his stable voice identity and tag his English lines `[French]` when this accent is desired. Harry and Draconia remain `[English]`.

~~~text
(sN), <PedicabDriver>, lightly teasing, with a quick rise into the question:
<d>[French] Where to, lovebirds? </d>
~~~

Replace (sN) with the driver's assigned speaker marker. This is a production observation, not a guaranteed language-tag rule; check that the generated line remains intelligible English with the intended French accent. Keep the speaker cue focused on the line's emotion and cadence.

## 4. Put the change in order

Write what happens before, during and after the line. Only include stages that matter.

~~~text
Her smile fades. She takes one measured breath.

She speaks quietly, with a short pause before the final phrase:
<d>[English] [Dialogue.] </d>

She holds his gaze as her shoulders settle.
~~~

Useful emotional progressions include:

- A defensive joke gives way to a sincere admission.
- A worried question is followed by a visible release of tension.
- A voice begins unsteady and becomes firmer.
- A smile appears before the character can hide it.
- A reply stays controlled while a hand reveals the strain.

For a short shot, one change is usually enough. Allow the line and the reaction time to finish.

## 5. Prompt pauses and emphasis directly

Punctuation supports delivery, but the instruction should identify the intended beat.

~~~text
A short pause after “Father.” The final word is barely steady.
~~~

~~~text
She places a little emphasis on “my,” then finishes the sentence evenly.
~~~

~~~text
The second sentence arrives more firmly than the first.
~~~

An ellipsis can suggest hesitation. An em dash can suggest interruption. Use explicit delivery wording when the difference matters. Repeated capitals and exclamation marks give less control over the performance than a clear vocal instruction.

## Delivery excerpts

All dialogue below comes from a saved script or recovered production exchange. The surrounding acting wording is illustrative. These are **performance excerpts, not complete shot prompts**. Place them after the required opening with the camera setup, subjects and initial state, background layout, lighting and camera behavior. Keep general voice identity in the voice ref card.

### Worry concealed by composure

~~~text
<Draconia> glances down, then looks off-screen left.

(s1), <Draconia>, worried but carefully composed, speaking quietly with measured phrasing and a slight upward inflection:
<d>[English] Potter, are you sure about this? </d>
~~~

### Dry teasing

~~~text
<Draconia> lifts one eyebrow. A small smile reaches one corner of her mouth.

(s1), <Draconia>, dry and lightly amused, with a small pause before “Potter”:
<d>[English] Your idea of small needs work, Potter. </d>
~~~

### A vulnerable admission

~~~text
<Draconia> lowers her eyes, then looks off-screen right.

(s1), <Draconia>, vulnerable and slightly hesitant, speaking quietly with a pause after “just”:
<d>[English] It's just... Harry—he makes me happy. </d>

A small smile appears, then her mouth tightens as she waits.
~~~

### Quiet reassurance

~~~text
<Darry> looks off-screen left, his expression relaxed.

(s2), <Darry>, warm and reassuring, matter-of-fact, with an unhurried pace:
<d>[English] He isn't here. It's just us. </d>
~~~

### A voice becoming certain

~~~text
<Draconia> takes a small breath. Her gaze steadies off-screen right.

(s1), <Draconia>, initially subdued but growing resolute, with measured phrasing that becomes firmer through the second sentence:
<d>[English] But I am getting tired of other people making choices for me. I will make my own decisions now, and I choose you. </d>

She holds her gaze off-screen right as she finishes.
~~~

Allow enough time for all three sentences and the change in delivery. A shorter generation may need separate shots.

### Controlled anger

~~~text
<Lucius> holds his gaze off-screen left. His jaw tightens once.

(s3), <Lucius>, coldly angry, clipped and forceful at controlled conversational volume:
<d>[English] We have had this conversation once already. </d>

He leaves a brief silence after “already.”
~~~

### Maternal firmness

~~~text
<Narcissa> holds her gaze off-screen right, her expression steady.

(sN), <Narcissa>, protectively firm, with deliberate phrasing and extra emphasis on “education”:
<d>[English] Lucius... Hogwarts is her education. Her future. There must be another way. </d>
~~~

Replace (sN) with the actual speaker marker assigned to Narcissa in that shot.

### Tenderness close to tears

~~~text
<Draconia> rests her hand against the closed chariot window. Her eyes are wet.

(s1), <Draconia>, tender and close to tears, speaking quietly with a small pause and slight tremor on “Mum”:
<d>[English] I love you, Mum. </d>

She keeps her hand against the glass.
~~~

If the camera is outside, add “Her voice is softly muffled by the closed window.” That describes the recording perspective; the emotional delivery remains the same.

### A silent emotional reaction

~~~text
No dialogue.

Her smile disappears. She lowers her gaze, takes three quick shallow breaths, and presses her lips together. Tears run down her cheeks as she continues walking.

No dialogue.
~~~

For a silent reaction, use “No dialogue.” at both the beginning and the end of the prompt, following the user's current workflow. Describe visible action and breathing between those lines. Keep speech-like cues such as “as if to speak” or “she says nothing” out of the acting description.

## Keep the prompt focused

1. Give the shot one main emotional task.
2. Select one or two readable physical cues.
3. Select one or two vocal controls.
4. Place the important pause or emphasis.
5. Leave room for the other character's reaction.
6. Carry the ending state into the next shot and describe that next shot's initial state explicitly.

For instance, a character who has just begun crying should enter the next continuous shot with the same tears and breathing. A character who has just relaxed can retain the softer posture.

Keep gestures compatible with speech. Finish a sip, release a straw, or settle a lip movement before the line starts.

When two characters speak, attach each delivery instruction directly to that speaker's line. Keep off-camera dialogue marked and play it once across the insert.

## Adjust a generation one thing at a time

| Result | Useful next change |
| --- | --- |
| Emotion looks exaggerated | Reduce intensity and remove one physical cue |
| Face looks blank | Add one visible change with a clear time: “Her smile fades before she answers” |
| Every line sounds whispered | Specify conversational volume; use warmth or tension to describe the voice |
| Anger becomes shouting | Specify controlled volume and put the force into consonants and pauses |
| Delivery feels flat | Identify one meaningful word or the point where the voice changes |
| Crying arrives too early | Put the tear or broken breath after a named phrase |
| Dialogue sounds rushed | Give the line more time or separate the exchange into shots |
| A silent shot produces speech | Begin and end with “No dialogue.”; use visible actions and breathing cues between those lines |
| Performance changes between shots | Use the correct voice ref card, carry over the previous ending state, and describe the current line's cadence and emotion |

These are recommended patterns derived from the project's writing and production notes. They are not results from a new controlled comparison of generations.

## Source scope

The series now comprises nine completed episodes. This guide combines earlier script references with later production directions and user-observed results; it is not a timed transcription or a complete generation log of all nine finished films.

The accompanying dialogue reference preserves every marked dialogue block in the retrieved Parts 1, 2, 3, 5 and early Part 6 scripts, plus recovered production exchanges for Parts 3–6. The saved Part 4 file is an earlier silent version, so its rescue dialogue comes from later production notes. This describes that reference's coverage, rather than limiting the current guide to Parts 1–6.

Later sources reviewed for this revision:

| Source | Coverage and status |
| --- | --- |
| [Draconia-and-Harry-Part-7A-Reunion-and-Decision-Handoff.md](https://chatgpt.com/library?file_id=libfile_0715009edcfc81918db974ed7afbb994&account_id=personal) | Reunion geometry, book-opening framing failure and doorway corrections. An earlier production snapshot; subsequent sofa, train and framing revisions take precedence. |
| [Draconia-and-Harry-Part-7B-Complete-Handoff.md](https://chatgpt.com/library?file_id=libfile_c2e7bc273d088191a7a77a15b118bcba&account_id=personal) | Departure staging and continuity. Its appended prompting guide is version 6 and is archival; use the live guide's newer rules. |
| [Draconia-and-Harry-Part-7B-Train-and-Pawnshop-Handoff(1).md](https://chatgpt.com/library?file_id=libfile_ec52c98f6fe081918779e96b781d741c&account_id=personal) | Reviewed at saved version 11: departure dialogue, props and character performance. Working numbering and some story details predate later revisions. |
| [Draconia-and-Harry-Pt8-Dialogue-Working.md](https://chatgpt.com/library?file_id=libfile_5a2fa2d94db48191b51d70c1d7f35c53&account_id=personal) | Reviewed at saved version 10: Paris dialogue, shared wired earbuds and Riviera staging. The beach section is explicitly a working draft. Later Part 9 milkshake-line and owl/moon directions supersede conflicting draft details. |
| Later production conversations, November–December 2026 | User-directed sofa framing, train-reveal geometry, syllable emphasis, Seine/pedicab movement, the tested French language-tag observation, and Part 9's milkshake delivery and final camera move. These are production instructions and reported observations, not a complete final take log. |
| This review, December 8, 2026 | The user confirmed that later episode methods supersede prior instruction and added First, Then, Finally/Lastly as explicit timing words. |

Earlier drafts, later revisions, reported results and newly adapted examples retain distinct labels. Preserve exact successful source wording where available, while applying the latest method to new generation work.
