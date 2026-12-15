# Product & Tech Prompts

24 prompts. Replace anything in [brackets] with your own details.

## 1. Feature Sunset Plan

```text
Act as a senior product and engineering leader. Help me create a feature sunset plan for [feature/product area] at [Company]. Context: [why we may retire it, usage data, customer impact, technical burden]. Build: (1) decision criteria for whether we should sunset it, (2) affected user segments and likely reactions, (3) migration path or replacement experience, (4) customer communication plan, (5) internal rollout plan for support/sales/success/engineering, (6) risks of sunsetting vs. keeping it, and (7) success metrics to track after launch. Make it practical, cross-functional, and sensitive to both user trust and technical reality.
```

## 2. Build vs. Buy Evaluation Memo

```text
Act as a product and technical strategy advisor. Help me evaluate whether [Company] should build, buy, or partner for [capability/tool]. Context: [company stage, team size, urgency, constraints, current stack]. Analyze: (1) requirements that matter most, (2) build option with time, cost, control, and long-term maintenance implications, (3) buy option with vendor risks, integration complexity, and lock-in concerns, (4) partner option if relevant, (5) decision criteria with weighted scoring, and (6) final recommendation with reasoning. End with a one-page memo I could share with leadership.
```

## 3. Release Readiness Review

```text
Act as an experienced engineering and product operations lead. I’m preparing to launch [feature/system]. Create a release readiness review that covers: (1) product readiness, (2) engineering readiness, (3) QA/test coverage, (4) analytics and success tracking, (5) support and incident preparedness, (6) rollback plan, (7) stakeholder signoffs, and (8) launch-day command plan. Then turn it into a go/no-go checklist with clear criteria, open questions, and the top risks we should resolve before release. Make it detailed enough for a real launch review meeting.
```

## 4. PRD (Product Requirements Document)

```text
Write a PRD for [Feature Name]. Problem statement: [describe the problem from the user's perspective]. Target user: [persona]. Success metrics: [what does 'done' look like in data]. Scope: (1) User stories format: 'As a [persona], I want to [action] so that [outcome]' — write 5-8 user stories, (2) Acceptance criteria for each user story, (3) Non-functional requirements (performance, security, accessibility), (4) Out of scope (be explicit), (5) Dependencies and risks, (6) Open questions that need resolution before build. Format for engineering team handoff.
```

## 5. Technical Architecture Decision Record

```text
Write an Architecture Decision Record (ADR) for [technical decision: e.g., choosing PostgreSQL vs. MongoDB / moving to microservices / adopting GraphQL]. Include: (1) Context: why are we making this decision now, (2) Options considered with honest pros/cons, (3) Decision: what we chose and why, (4) Consequences: what this enables + what trade-offs we're accepting, (5) Alternatives not considered and why, (6) When to revisit this decision, (7) Who was involved in the decision. Write for an audience of senior engineers joining the team in 2 years.
```

## 6. Engineering Sprint Planning

```text
Help me plan our [2-week] sprint for the [team name] engineering team. Capacity: [X engineers x Y points]. Sprint goal: [what we want to ship]. Backlog items to prioritize: [list]. For each backlog item, help me: (1) Write a crisp ticket description with acceptance criteria, (2) Estimate story points (explain your reasoning), (3) Identify dependencies, (4) Flag items that are too vague to estimate (and what questions to answer first). Also: suggest 1-2 things to exclude this sprint to protect capacity for unexpected work.
```

## 7. Tech Debt Prioritization Framework

```text
Help me build a tech debt prioritization framework for [Product/engineering team]. We have these known debt items: [list]. For each item, evaluate: (1) Impact on velocity (how much does it slow development?), (2) Risk (what could go wrong if unaddressed?), (3) Cost to fix now vs. cost if delayed 6 months, (4) Who is affected (1 team vs. entire platform?). Output: a prioritized list with a recommended 'pay-off sprint' for each item, and a recommendation on the % of each sprint to dedicate to debt vs. features.
```

## 8. API Documentation Template

```text
Write technical API documentation for [API endpoint / service name]. Include: (1) Overview: what this API does and when to use it, (2) Authentication: how to authenticate, (3) Base URL and versioning policy, (4) Endpoints: for each endpoint: method, URL, description, request parameters (name/type/required/description), request body example (formatted JSON), response schema, response examples (success + error), error codes and what they mean, (5) Rate limits, (6) SDKs and code examples in [Python/JS/curl], (7) Changelog. Write for a developer who has never used our API before.
```

## 9. Engineering Hiring Strategy

```text
Help me build an engineering hiring strategy for the next 12 months. Context: We're a [stage] company with [X engineers], building [product]. Our tech stack: [list]. Planned hires: [X engineers by role]. Design: (1) Ideal team composition 12 months from now, (2) Hiring sequence (who to hire first and why), (3) Technical assessment design for each role (take-home vs. live coding vs. portfolio review — with reasoning), (4) Engineering interview questions that reveal: problem-solving, system design, communication, culture, (5) How to attract senior engineers when you can't outcompete FAANG on salary. Be opinionated.
```

## 10. Incident Postmortem Template

```text
Write an incident postmortem for [incident: e.g., database outage / payment system failure / security breach]. Duration: [X hours]. Impact: [X users affected, $X revenue lost]. Timeline: [paste timeline]. Structure: (1) Executive summary (2 sentences), (2) Impact (quantified), (3) Root cause analysis (use 5 Whys), (4) Timeline of detection → resolution, (5) What worked in our response, (6) What didn't work, (7) Action items: | Action | Owner | Due | Priority |, (8) What we're changing in our systems + processes + monitoring. Culture: blameless. Focus on systems, not people.
```

## 11. Engineering Culture Manifesto

```text
Write an engineering culture manifesto for [Company]. Our engineering philosophy is built around: [list 4-6 principles you believe]. For each principle: (1) The belief statement (not a platitude), (2) What it means in our day-to-day (specific behaviors), (3) What it explicitly rejects, (4) A real example from our team (I'll fill this in). Topics to cover: how we make technical decisions, how we handle failure, our relationship with product and design, what we value in code reviews, how we approach learning and growth. Should read like a confident engineering org that knows who they are.
```

## 12. Security Review Checklist

```text
Create a security review checklist for [a web application / API / SaaS product / mobile app] pre-launch. Organize by category: (1) Authentication & authorization, (2) Data encryption (in transit + at rest), (3) Input validation & injection prevention, (4) Secrets management, (5) Dependency security (known CVEs), (6) Logging & monitoring, (7) Rate limiting & DDoS protection, (8) GDPR/compliance requirements, (9) Incident response readiness. For each item: specific check + pass/fail criteria + why it matters. Prioritize: Critical → High → Medium. This is for engineers, not compliance auditors.
```

## 13. User Journey Friction Audit

```text
Act as a senior product strategist. Help me audit the user journey for [product / feature / flow]. Context: [describe the flow, target users, goals, and any known complaints or drop-off points]. Break the journey into stages and identify: (1) where users are likely getting confused, delayed, or abandoning, (2) what friction is intentional vs. unnecessary, (3) what assumptions the product team may be making that are wrong, (4) what data or user research would best validate each issue, and (5) the top 5 changes most likely to improve conversion, retention, or satisfaction.
```

## 14. Product Metrics Diagnostic

```text
Act as a product analytics advisor. I’ll give you the product context and current metrics: [paste product, goals, KPIs, funnel numbers, retention, engagement, churn, etc.]. Diagnose what the numbers are really saying. Separate signal from noise, identify the most likely causes behind the trends, flag any misleading metrics we may be overvaluing, and recommend the 3 highest-leverage product questions we should investigate next. End with a practical action brief for product and engineering.
```

## 15. Feature Prioritization Council

```text
Act as a strong Head of Product. I’m choosing between these feature ideas: [paste list]. Context: [company stage, user type, current roadmap, business goals, constraints]. Evaluate each feature based on user value, strategic fit, urgency, technical complexity, maintenance burden, and likely business impact. Then rank them into: build now, validate first, backlog, or reject. Explain the tradeoffs clearly so I can defend the prioritization to both leadership and engineering.
```

## 16. Experiment Design Brief

```text
Act as a product growth and experimentation lead. I want to test this hypothesis: [paste hypothesis]. Design a clean experiment plan that includes: (1) the hypothesis stated properly, (2) the minimum viable test, (3) what success and failure would look like in measurable terms, (4) what confounding factors could invalidate the test, (5) how long we should run it, and (6) how to interpret ambiguous results. Make it rigorous but practical for a product team that needs to move quickly.
```

## 17. Customer Feedback Synthesis Engine

```text
Act as a product researcher. I’m going to paste customer feedback from support tickets, interviews, app reviews, sales calls, or Slack messages: [paste feedback]. Synthesize it into: (1) recurring themes, (2) underlying needs behind what users are saying, (3) which complaints are surface-level vs. root-level, (4) what user segments may be experiencing different problems, and (5) what product opportunities or risks are hiding in this feedback. End with a prioritized summary for product decision-making.
```

## 18. Platform Scalability Risk Review

```text
Act as a senior engineering leader reviewing platform risk. Help me evaluate whether our current system can support the next stage of growth. Context: [describe architecture, team size, product usage, expected growth, pain points, and technical constraints]. Assess: (1) likely bottlenecks under scale, (2) where our current architecture is fragile, (3) where we may be overengineering vs. underengineering, (4) the most important infrastructure or codebase investments to make now, and (5) which risks can wait. Write this as guidance for a product + engineering leadership discussion.
```

## 19. Product Launch Dependency Map

```text
Act as a cross-functional launch manager. I’m preparing to launch [feature / product]. Context: [describe scope, deadline, teams involved, risks, dependencies]. Build a dependency map that shows what product, engineering, design, data, marketing, support, legal, and operations each need to deliver. Flag hidden dependencies, likely blockers, sequencing risks, and critical path items. Then give me a launch coordination plan that makes ownership and timing crystal clear.
```

## 20. Roadmap Narrative Builder

```text
Act as a VP of Product helping me explain our roadmap. I’ll share our current roadmap items and context: [paste roadmap]. Turn this into a clear product narrative that explains: why these are the right priorities now, what user and business problems they solve, what we are explicitly not prioritizing, where the biggest uncertainty still exists, and how engineering/product/design should think about the next 2 quarters. The goal is alignment, not just a list of features.
```

## 21. Product-Engineering Tension Resolver

```text
Act as a trusted mediator between product and engineering. Here’s the situation creating tension: [describe disagreement, missed expectations, scope conflict, delivery issue, or quality debate]. Diagnose where the real conflict is coming from: incentives, language, process, ownership, trust, feasibility, or planning quality. Then propose a resolution framework that includes what each side is likely right about, what each side may be missing, and what operating changes would reduce this type of conflict going forward.
```

## 22. Post-Launch Product Review

```text
Act as a product lead running a post-launch review. Here is what we launched: [describe launch]. Here are the results so far: [paste metrics, feedback, incidents, wins, misses]. Help me evaluate: (1) what the launch achieved, (2) what surprised us, (3) what signals are too early to trust, (4) what needs immediate iteration, (5) whether the problem is product, messaging, onboarding, or targeting, and (6) the next 3 product actions we should take. Make it honest and operationally useful.
```

## 23. Product Risk Register

```text
Act as a product operations lead. I want to create a risk register for [feature/product initiative]. Context: [paste project details]. Identify the main risks across user adoption, engineering execution, analytics blind spots, dependencies, legal/compliance, support burden, and stakeholder alignment. For each risk, include likelihood, impact, early warning signs, mitigation actions, and owner suggestions. Then tell me which risks deserve active monitoring every week.
```

## 24. Technical Dependency Impact Review

```text
Act as a product and engineering planning advisor. We are considering adding or changing this technical dependency, service, or infrastructure component: [describe change]. Evaluate the likely product and engineering impact across development speed, reliability, flexibility, future roadmap constraints, vendor risk, migration cost, and user experience implications. Then recommend whether we should proceed now, delay, or look for an alternative with reasoning grounded in both product and technical tradeoffs.
```
