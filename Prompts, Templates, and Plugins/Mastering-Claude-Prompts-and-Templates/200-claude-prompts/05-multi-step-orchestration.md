# Multi-Step Orchestration Prompts

21 prompts. Replace anything in [brackets] with your own details.

## 1. Assumption Audit Workflow

```text
Act as a strategic thinking partner. I’m going to share a plan, belief, or strategy: [paste]. Your job is to run an assumption audit in 4 phases. Phase 1: extract the 10 most important assumptions underlying it. Phase 2: label each assumption as evidence-backed, uncertain, or weak. Phase 3: identify what would have to be true for this plan to succeed and what single assumption is most dangerous if wrong. Phase 4: recommend 3 fast ways to test the riskiest assumptions in the real world. Do not jump to a final verdict until all 4 phases are complete.
```

## 2. Constraint-Based Solution Sprint

```text
Act as an expert problem solver for Claude. I need help solving this challenge: [problem]. But you must work within these constraints: [budget, time, team size, tools, legal limits, etc.]. Run this in 5 steps: (1) restate the goal and hard constraints, (2) generate 10 possible approaches, (3) eliminate any that violate constraints, (4) compare the remaining options on speed, upside, and risk, and (5) recommend the best path plus a backup option. Keep the process explicit so I can see how the decision was made.
```

## 3. Red Team / Blue Team Review

```text
Act as two expert minds  reviewing my idea: [paste idea]. First, be the Blue Team and make the strongest possible case for why this could work, including upside, leverage, and reasons it may outperform alternatives. Then switch to Red Team and challenge it hard: identify blind spots, second-order effects, operational risks, and failure modes. Then enter Round 3: Blue Team responds to the strongest Red Team critiques. Finally, synthesize both sides into a balanced recommendation: proceed, revise, test first, or stop. Make each round clearly labeled.
```

## 4. Multi-Step Research Workflow

```text
I'm going to run you through a multi-step research workflow. Step 1: Research [topic] and give me the 5 most important things I need to understand. After I read them, I'll give you Step 2. For now, focus only on Step 1. Be thorough but organized. Use headers. At the end of Step 1, ask me: 'Ready for Step 2?' and wait for my confirmation before proceeding.
```

## 5. Persona-Based Role Play Session

```text
For the next [X] messages, you will act as [Persona: e.g., a skeptical Series A investor / a frustrated customer / a world-class copywriter reviewing my work]. Stay in character throughout. When I share [content/scenario], respond as [Persona] would — with their real concerns, tone, and priorities. Do not break character unless I say 'END ROLEPLAY'. Start by introducing yourself as the persona and telling me what you'll focus on.
```

## 6. Context Preservation Brief

```text
I'm starting a long working session. Please remember these key facts for the entire conversation: Company: [name]. Product: [description]. ICP: [description]. Tone of voice: [describe]. Key differentiators: [list]. Things to never say: [list]. Confirmed knowledge base: [any facts about our market, competitors, customers]. For every task I give you today, apply this context automatically without me needing to repeat it. Confirm you've absorbed this context by summarizing it back to me.
```

## 7. Iterative Content Builder

```text
We're going to build [asset: landing page / sales deck / email sequence] together iteratively. Here's how we'll work: I give you a section brief → you draft it → I give feedback → you refise → we move to the next section. Don't write more than one section at a time. Start with Section 1: [describe section]. Draft it now and wait for my feedback before moving to Section 2.
```

## 8. Devil's Advocate Challenge

```text
I'm about to share a [strategy / decision / plan]. After I share it, I want you to: (1) Spend 1 paragraph steelmanning it — make the best possible case FOR it, (2) Then spend 2 paragraphs being a tough but fair devil's advocate — what could go wrong, what's the strongest objection, what am I not seeing. Be honest, not diplomatic. I can handle real feedback. Here's the plan: [describe]
```

## 9. Content Repurposing Machine

```text
I'm going to give you one piece of content (a blog post / podcast transcript / video script). Your job: repurpose it into 6 different formats: (1) LinkedIn post (hook + 5 bullet points + CTA), (2) Twitter/X thread (8 tweets), (3) Email newsletter section (200 words), (4) Instagram caption + hashtags, (5) 3 pull quotes for graphics, (6) A 30-second spoken intro I can use on a podcast. Maintain the core ideas but optimize each format for its native platform. Here's the content: [paste]
```

## 10. Structured Brainstorming Protocol

```text
Run me through a structured brainstorm for [problem/challenge]. Protocol: Phase 1 - Divergent (no judgment): Generate 15 raw ideas in 3 different directions. Phase 2 - Cluster: Group the ideas into 3 themes. Phase 3 - Evaluate: For each theme, score on (Impact: 1-10, Feasibility: 1-10, Speed: 1-10). Phase 4 - Recommend: Pick the ONE idea you'd bet on and explain why. Do not skip phases or combine them. Go.
```

## 11. Socratic Thinking Partner

```text
I want to think through [topic/decision] with you using the Socratic method. Don't give me answers. Instead, ask me questions that help me reach my own conclusions. One question at a time. Wait for my answer before asking the next. Start with the most fundamental question about what I'm actually trying to achieve. If I get stuck, give me a hint, not the answer. Begin.
```

## 12. Decision Tree Navigator

```text
I want you to guide me through a decision tree for this situation: [describe situation]. Start by identifying the main decision I need to make, then break it into the key branches or paths available. For each branch, explain the likely upside, downside, dependencies, and what would need to be true for it to work. Do not recommend anything until you have mapped the full decision tree. At the end, summarize the safest option, the highest-upside option, and the option with the best balance of risk and reward.
```

## 13. Scenario Simulation Engine

```text
I want you to simulate 3 realistic future scenarios for this plan: [paste plan]. Build them as Best Case, Most Likely Case, and Worst Case. For each scenario, explain what happens step by step, what triggers that outcome, what signals would appear early, and how I should respond. After all 3 scenarios are complete, tell me what actions are robust across all three.
```

## 14. Reverse Engineering Breakdown

```text
I will give you an outcome I want to achieve: [paste outcome]. Your job is to reverse engineer it backward. Start from the final result, then identify the milestone before it, then the milestone before that, until we reach the first practical action I should take. Show the chain clearly from end to beginning, then convert it into a forward action plan I can follow today.
```

## 15. Failure Point Mapping System

```text
Help me stress-test this workflow, strategy, or project: [paste]. Break it into stages, then for each stage identify where it could fail, why it could fail, how severe the failure would be, and what safeguard could reduce the risk. After mapping all stages, tell me which 3 failure points deserve the most attention first.
```

## 16. Parallel Path Planner

```text
I want to solve this goal using multiple paths at once: [goal]. Create 3 parallel approaches I could pursue simultaneously. One should be low-risk, one should be fast-moving, and one should be high-upside. For each path, explain what actions belong there, what resources it needs, and how I’ll know whether to continue, pause, or kill it. Then suggest how to manage all 3 without losing focus.
```

## 17. Signal vs Noise Filter

```text
I’m working on this topic and I need clarity: [paste topic/problem]. Run this in phases. First, list everything that seems important. Second, separate true signal from distracting noise. Third, identify the 20% of factors likely driving 80% of the outcome. Fourth, turn that into a focused action brief. Keep the analysis structured and do not skip phases.
```

## 18. Milestone Sequencing Architect

```text
I have this goal: [paste goal]. I want you to design the best milestone sequence for achieving it. First, identify the major phases. Then break each phase into milestones. Then check whether the sequence is logically ordered or whether anything should be moved, merged, or removed. Finally, give me a clean execution path with dependencies called out clearly so I know what must happen first.
```

## 19. Adaptive Execution Loop

```text
Help me build an adaptive execution loop for this project: [paste project]. Create a repeatable cycle with these parts: plan, execute, review, adjust, and continue. For each part, tell me what inputs I should use, what questions I should ask, and what output I should produce before moving to the next part. Make it practical so I can reuse this loop weekly.
```

## 20. Layered Insight Extractor

```text
I’m going to paste a document, meeting transcript, strategy note, or idea dump: [paste]. I want you to analyze it in layers. Layer 1: summarize the obvious points. Layer 2: extract the hidden assumptions. Layer 3: identify what matters strategically. Layer 4: turn the strongest insights into concrete next actions. Keep each layer separate and do not combine them.
```

## 21. Tradeoff Resolution Framework

```text
I need help resolving a tradeoff between competing priorities: [describe tradeoff]. Run this in stages. First, define the competing priorities clearly. Second, explain what is gained and lost if I optimize for each one. Third, identify any false tradeoffs or ways to redesign the problem. Fourth, recommend the strongest decision based on the real objective, not just surface-level preferences.
```
