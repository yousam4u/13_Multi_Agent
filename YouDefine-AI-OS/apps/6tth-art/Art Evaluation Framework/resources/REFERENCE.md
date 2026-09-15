# Detailed Reference

This reference expands the scoring anchors, genre corrections, AI/digital review,
red flags, and exhibition-selection logic used by the Art Evaluation Framework skill.

## 1. Detailed scoring anchors

### A. Artistic quality & conceptual necessity — 20
**17–20**: The central question is clear or productively ambiguous; form, material,
composition, scale, and treatment are tightly integrated. The work operates without
being rescued by explanation.

**13–16**: The concept/form relationship is convincing overall, but some choices feel
conventional or decorative.

**9–12**: Intent is readable, but form does not fully carry it or the work depends
heavily on explanation.

**0–8**: The relationship among subject, form, material, and purpose is weak or arbitrary.

Key questions:
- Why must this work exist in this form?
- Would changing the medium, scale, focal structure, or central motif weaken the meaning?
- Does the work create more than visual decoration?

### B. Originality & authorship — 15
**13–15**: Distinctive viewpoint and decisions; not easily replaceable even when the
subject is familiar.

**10–12**: Individuality is present, though parts overlap with familiar contemporary
visual languages.

**7–9**: High finish but strong déjà vu, trend dependence, or derivative visual grammar.

**0–6**: Template, imitation, cliché, preset, or external-reference dependence dominates.

Use:
- Replaceability Test
- Name-Blind Test
- Reference Distance Test
- Choice Density Test
- Series Test

### C. Composition & formal structure — 15
**13–15**: Entry, movement, pause, hierarchy, negative space, rhythm, balance, and
tension are intentionally organized.

**10–12**: Stable and effective, but some areas are predictable, flat, or slightly
unbalanced.

**7–9**: A focal point exists, but secondary elements compete or spatial organization
is weak.

**0–6**: Accidental arrangement, confused hierarchy, or formal relationships interfere
with viewing.

### D. Color, light & tone — 10
**9–10**: Color/light simultaneously structures space, emotion, symbolism, and focus.
**7–8**: Harmonious and effective, with some conventional treatment.
**5–6**: Attractive but mainly decorative.
**0–4**: Color/light relationships are confused, arbitrary, or conflict with intent.

### E. Technical finish & medium control — 10
**9–10**: The artist controls the physical/digital medium, edges, surfaces, detail,
presentation, and output.
**7–8**: Strong finish with minor visible weaknesses.
**5–6**: Technical inconsistency occasionally interrupts viewing.
**0–4**: Errors, incomplete handling, or poor material/output control damages the work.

### F. Narrative, emotion & viewer experience — 10
**9–10**: Emotion, questions, discovery, or tension deepen with viewing time.
**7–8**: Clear emotional/narrative impact and memorability, but limited interpretive layers.
**5–6**: Atmosphere is present but emotionally one-dimensional or overly explicit.
**0–4**: Little viewer experience occurs without external explanation.

### G. Signature language & worldview — 10
**9–10**: Distinctive repeated decisions in form, color, material, framing, tension,
or viewpoint can extend into a body of work.
**7–8**: Individuality is visible but not yet unmistakable.
**5–6**: The individual work is attractive but difficult to connect to a durable artistic language.
**0–4**: Style is largely determined by references, tools, trends, or presets.

### H. Context & contemporaneity — 5
**5**: Adds a fresh question or perspective to current artistic/cultural/technological context.
**4**: Contemporary relevance is natural and convincing.
**3**: Context is present but familiar.
**0–2**: Context is unclear or mainly supplied by external explanation.

### I. Exhibition & spatial strength — 3
**3**: Focus and force survive changes in viewing distance and scale; strong spatial presence.
**2**: Effective under appropriate print/display/lighting conditions.
**0–1**: Works on screen or in reproduction but may collapse in physical presentation.

### J. Longevity, catalogue & portfolio value — 2
**2**: Worth preserving as a representative record; rewards return viewing.
**1**: Useful within the current project but limited long-term representativeness.
**0**: Better treated as process, study, or intermediate output.

## 2. Genre corrections

### Painting / drawing
Focus on line, brushwork, surface, layering, materiality, and pictorial tension.
Do not use realism as a universal measure.

### Photography
Focus on framing, moment, light, focus, sequencing, and print.
Do not equate camera quality or resolution with artistic finish.

### Sculpture / craft
Focus on material, structure, tactile logic, stability, scale, and 360-degree viewing.
Do not judge spatial work from one photograph when better documentation is available.

### Installation
Focus on site, scale, viewer movement, spatial relationships, and duration of encounter.
Do not isolate objects from the total spatial experience.

### Media / video
Focus on time, rhythm, sound, repetition, editing, interface, and duration.
Do not judge the whole work from a single frame.

### Digital art
Focus on compositing, layers, digital surface, edge control, and display/print translation.
Do not reward complexity or number of effects by itself.

### AI-assisted / AI-generated art
Focus on authorship, selection, intervention, conceptual necessity, cliché resistance,
artifact control, series logic, replaceability, and output.
Do not treat prompt length as artistic labor.

### Illustration / narrative image
Focus on communication, character/world coherence, narrative clarity, visual hierarchy,
and intended function.
Do not demand the ambiguity expected from some forms of fine art.

### Abstract art
Focus on internal structure, rhythm, color, material, tension, and spatial organization.
Do not penalize the absence of recognizable subject matter.

### Conceptual art
Focus on the idea, necessity, context, execution, and relationship between proposition
and form.
Do not demand decorative or technical spectacle.

## 3. Red flags

Flag only when actually supported by the work or supplied context.

- Artist statement carries meaning the artwork does not.
- No visual hierarchy because everything is emphasized.
- Trend effects replace artistic identity.
- Interpretation stops at “beautiful,” “mysterious,” or “epic.”
- A reference artist or platform aesthetic is more visible than the author.
- Removing major elements would not change meaning.
- Scale/output/presentation is arbitrary.
- Series style changes like presets rather than deliberate development.
- Technical/generative errors are rationalized after the fact.
- Title and wall text over-explain the image.
- Excessive symmetry, particles, glow, fog, bokeh, texture, or ornament flatten hierarchy.
- An artwork looks complete at thumbnail size but loses structure when enlarged.
- An artwork is technically polished but emotionally inert.
- A concept is interesting but the visual execution is merely illustrative.

## 4. AI/digital critical review

### Authorial intent
What did the artist decide, select, reject, repeat, or transform?

### Conceptual necessity
Why is generative/digital production appropriate rather than incidental?

### Intervention
Is there meaningful selection, editing, compositing, sequencing, post-production,
physical translation, or series design?

### Generative cliché
Does the work depend on familiar generative tropes such as generic glowing flora,
cosmic imagery, gold particles, fantasy portraiture, liquid glass, excessive cinematic
fog, or platform-specific aesthetics?

A trope is not automatically a weakness. Judge whether it has been transformed into
a necessary part of the work.

### Artifact control
Inspect visible malformed anatomy/forms, repetition, stray objects, pseudo-text,
texture collapse, impossible material transitions, edge errors, or unwanted patterning.

### Series consistency
Does a coherent artistic grammar survive across multiple works?

### Replaceability
Could an equivalent image be generated or sourced without materially changing meaning?

### Output integrity
Check intended dimensions, resolution, color management, print surface, screen type,
frame, projection, installation, and viewing distance when information is available.

### Suggested deductions
Use deductions sparingly and avoid double-counting a weakness already captured elsewhere.
- visible generation/technical defect: -1 to -5
- cliché overload: -1 to -5
- excessive effects: -1 to -4
- meaningless ornament: -1 to -3
- rights/source risk: flag separately rather than merely deducting

## 5. Improvement hierarchy

Prefer subtraction before addition.

1. **Remove** — What can disappear without losing meaning?
2. **Refocus** — Where should the eye enter and rest?
3. **Relate** — Improve distance, overlap, direction, rhythm, scale, or tension.
4. **Clarify meaning** — Make effects serve the question rather than decorate it.
5. **Resolve output** — Decide size, material, frame, light, display, resolution,
   and viewing distance.

Limit recommendations to the three changes with the highest expected impact.

## 6. Multi-work exhibition selection

A successful exhibition is not simply a collection of the highest-scoring images.

Possible roles:
- **Anchor** — focal or representative work
- **Bridge** — connects visual or conceptual phases
- **Rhythm** — creates breathing space
- **Contrast** — introduces productive difference
- **Closure** — creates the final afterimage

Check:
- Are too many high-intensity works adjacent?
- Is there variation in scale, density, value, and narrative?
- Are visually redundant works weakening each other?
- Is there a beginning, transition, peak, and afterimage?
- Which works reproduce well in a catalogue but weaken on a wall, and vice versa?

## 7. Sample scoring logic

### Example A — Spectacular digital landscape
Artistic quality 15/20; originality 7/15; composition 14/15; technical finish 10/10.
Possible result: B range. Excellent execution and spectacle, but trend dependence
and replaceability limit distinction.

### Example B — Restrained conceptual photograph
Artistic quality 18/20; originality 13/15; composition 12/15; technical finish 8/10.
Possible result: A range. Less spectacular, but stronger question, authorship,
and interpretive depth.

### Example C — Experimental installation
Artistic quality 19/20; originality 14/15; composition/spatial structure 13/15;
technical finish 7/10.
Possible result: S range if other criteria support it. Some roughness is outweighed
by conceptual necessity and spatial experience.

## 8. Catalogue and title support

When title candidates are requested:
- avoid merely describing visible objects
- avoid generic grand words unless justified
- preserve interpretive openness
- prefer titles that add a conceptual angle rather than explain the image

When catalogue text is requested:
- describe visible experience first
- move into interpretation second
- do not invent biography or process
- do not mention AI/process unless requested or curatorially necessary
- respect any requested character or word limit

## 9. Final pre-exhibition checklist

- The central visual focus works without the title.
- The artist statement clarifies but does not rescue the work.
- Unnecessary elements have been tested for removal.
- Composition survives thumbnail and intended display scale.
- Print/display resolution and color are sufficient.
- Details neither disappear nor distract at final size.
- Frame/material/light/display support the work.
- The work is not redundant with adjacent works.
- Rights, licenses, source materials, and submission rules are checked.
- Digital/AI work has been inspected at high magnification for artifacts.
- The artist can answer: “Why show this now?”
- The artist can answer: “Why is this specifically my work?”
- The work is not easily replaceable by another candidate.
- The evaluator can state what the viewer is likely to remember.
