# Prompt Library — Saved for Future Work

Prompts used with Kiro in the `Learn-React` workspace (React + Next.js interview guides), kept verbatim along with reusable generalized templates. Paste a template into any future session and replace the `<PLACEHOLDERS>`.

---

## A. Exact prompts from the original session (chronological)

### A1. React concepts file (produced `React-Concepts-and-Interview-Guide.md`)

```
could you create a .md file which explains all reactjs concept (with mentioned
name,key points ,a simple code but full code ), must know terms, best practices
while coding in react, list all the concept , I mean list all the concept their
sub-concepts and more. Add Diagrams like flowcharts, ASCII diagram to show how
this concept actually works. Use simple Indian english language in order to
understand it better. Research on web about interview questions asked in react ,
research about 20 pages for refining the most asked interview question asked in
reactjs, provide question atleast 30-40.
```

### A2. React file, improved version (produced `React-Interview-Preparation.md`)

```
now make a new .md file , one with simple indian english language, add all the
previous one's but now add these too - 1) Add all the links for each section
and concept so that I can jump and click, 2) you have not added two-way data
binding, localstorage, sessionstorage , cookies, http requests, response codes,
api calls  add these too, 3) This time add a definition for each of the
concepts, 4) Provide professionalism in this .md file for better learning ,
reading. Format everything in a linear learning path wise. I will use this to
prepare for interview.
```

### A3. Next.js file — first requirement (superseded by A4)

```
now make .md file for nextJS too, remember the fundamental requirement of mine
and make it
```

### A4. Next.js file — final requirement (produced `NextJS-Interview-Preparation.md`, JavaScript code)

```
now make .md file for nextJS too, remember the fundamental requirement of mine
and make it, file extension should be js or jsx whichever is good. Also the
fundamentals should be very in dept explain. Note: Everything should be
explained in simple indian english language, add proper definition for each of
the concepts.
```

### A5. Prompt-library request (produced this file)

```
provide my all prompt I will save it for future work
```

---

## B. Reusable generalized templates

### B1. Template — Library/Framework concepts + interview guide (.md)

Replace `<TECHNOLOGY>` (e.g., React, Next.js, Node.js, Vue, Angular, TypeScript)
and `<CODE EXTENSION>` (e.g., `.jsx / .js` or `.tsx / .ts`).

```
Create a .md file explaining ALL concepts of <TECHNOLOGY>: for each concept
give its name, a proper definition, a deep-dive explanation of the fundamentals,
key points, sub-concepts, and a simple but FULL runnable code example (use
<CODE EXTENSION> files, with exact file paths). Add ASCII diagrams and
flowcharts showing how each concept actually works internally. Include:
- a must-know terms glossary,
- coding best practices,
- a list of common mistakes with correct approaches,
- a clickable Table of Contents, internal jump links for every section and
  concept, a back-to-Table-of-Contents link at the end of each section, and
  external reference links (official docs) per section,
- research the web (around 20 pages) for the most-asked interview questions on
  <TECHNOLOGY> and provide at least 30-40 questions WITH answers, grouped by
  experience level (fresher / intermediate / senior / latest-version topics),
  and cite all sources at the end.
Format everything as a LINEAR LEARNING PATH (fundamentals -> advanced ->
reference sections), written in simple Indian English but professional in
presentation. State the current major version of <TECHNOLOGY> where behaviour
changed between versions, so interview answers mention version differences.
```

### B2. Template — Follow-up improvements for an existing guide (.md)

Replace `<TECHNOLOGY>` and the `<MISSING TOPICS>` list.

```
Improve the existing <TECHNOLOGY> guide into a NEW .md file keeping all the
previous content, plus:
1) clickable internal links for every section and concept (full Table of
   Contents + jump links + back-to-TOC links + external reference links),
   verified so that no link is broken;
2) additionally cover these missing topics with the same definition + key
   points + full code + diagram format: <MISSING TOPICS — e.g., two-way data
   binding, localStorage, sessionStorage, cookies, HTTP requests, response
   codes, API calls>;
3) a Definition section at the start of EVERY concept;
4) professional formatting ordered as a linear learning path for interview
   preparation, in simple Indian English, with must-know terms, best practices,
   common mistakes and 40+ researched interview questions with answers and
   cited sources.
```

### B3. Template — Companion guide for the next technology in the stack

Use after a guide exists for one technology (e.g., React) and you want the
adjacent one (e.g., Next.js, Node.js, Redux).

```
Now make a .md file for <NEXT TECHNOLOGY> too, following the same fundamental
requirements as my previous guide: definitions for every concept, deep
explanation of fundamentals, key points, sub-concepts, full small code
examples in <CODE EXTENSION> files with file paths, ASCII diagrams and
flowcharts, must-know terms glossary, best practices, common mistakes, a
clickable Table of Contents with internal jump links and back-to-TOC links,
external reference links per section, a linear learning-path structure, simple
Indian English, and 40+ web-researched interview questions with answers,
grouped by level, citing sources. Cross-link concepts to my existing
<PREVIOUS TECHNOLOGY> guide file where the underlying concept is explained
there, and note the current version-specific behaviour changes of
<NEXT TECHNOLOGY>.
```

---

## C. Files these prompts produced (workspace reference)

| File | Prompt | Notes |
|---|---|---|
| `React-Concepts-and-Interview-Guide.md` | A1 | Casual first-read React guide (32 concepts, diagrams, 56 questions) |
| `React-Interview-Preparation.md` | A2 | Professional linear-path React guide (47 sections, added two-way binding, localStorage/sessionStorage/cookies, HTTP/status codes/API calls; 66 questions) |
| `NextJS-Interview-Preparation.md` | A4 | Next.js 15/16-era App Router guide, JavaScript (.jsx/.js) code only, 47 sections, deep fundamentals, 60 questions |
| `Prompt-Library.md` | A5 | This file |

## D. House rules embedded in these prompts (keep for every future guide)

1. Language: simple Indian English, professional presentation.
2. Every concept: name + definition + deep fundamentals + key points + full small code (correct file extension) + ASCII diagram/flowchart.
3. Navigation: clickable TOC, internal jump links, back-to-TOC per section, external official-docs links.
4. Structure: linear learning path (phases/parts) ending with glossary, best practices, common mistakes, researched interview Q&A (30-40+ minimum) with cited sources.
5. Freshness: research the web first; state versions where behaviour changed; verify links/anchors before calling the work done.
