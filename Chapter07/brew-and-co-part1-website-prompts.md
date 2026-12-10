# Brew & Co Project, Part 1 – Building the Website: Prompts

Every prompt used to build the Brew & Co website, organized by stage. All prompts are pasted into Claude Code. The business details (name, location, menu items) are examples; replace them with your own.

## Design system and planning

### 1. Create a design system from references

Create a `docs/design/references` folder in your project and add one or more screenshots of designs you like. Then use this prompt:

```
Please look through the codebase and the reference images in the docs/design/references folder. Create a complete design system in docs/design with a style guide, design tokens, and component specs that match our tech stack. Use the front-end design skill to help with this.
```

### 2. Create a design enforcer sub-agent

Run `/agents` in Claude Code, create a new project-level agent, and use this description to generate its system prompt:

```
Call this agent design enforcer. This agent is responsible for making sure the application follows the correct design system. It should always reference the design documents in the docs/design folder. If it's asked to review the design, it should give detailed feedback back to the main agent. If it's asked to review and fix the design, it can make edits to the code itself.
```

### 3. Plan the website (Plan Mode)

Switch to Plan Mode (Shift + Tab) before sending this prompt, then review the plan before approving it.

```
Please help us plan a website for a coffee shop called Brew and Co. This is a cosy neighbourhood coffee shop located in Brooklyn that specialises in specialty coffee, fresh pastries, and light lunches. They also host events like open mic nights every Friday evening and coffee tasting sessions on Saturday mornings.

I want the website to have three pages. The homepage should feature the most popular menu items and have a beautiful hero section with a background image. The homepage should also show upcoming events. There should be a reserve a table button that opens a form where the user can enter their name, party size, and preferred date and time.

I also want an about us page with a story about the founders — you can make up the names and the story, just make it feel authentic and warm.

And then I want a menu page that shows all the items from our menu CSV file. I want this menu page to feel like you're browsing through an actual coffee shop menu — something with nice categories and images for each item.

For all of the images in the website, please use stock images from sites like Pexels.
```

## Building the website

### 4. Approve and build

Once you are happy with the plan, clear the context, switch to auto-accept mode, and send:

```
Yes, I'm happy with this plan. Please go ahead and implement it.
```

## Image optimization

### 5. Create an image optimization Skill (Plan Mode)

Claude creates the Skill files in `.claude/skills`. Afterwards, exit Claude Code (`/exit`) and restart it so the new Skill is loaded.

```
I want you to create a new Claude Code skill. This skill should be able to download an image from a URL, resize it for use on a website, and convert it to webp format. We'll use this skill to download all the stock images from sites like Pexels and optimise them for our application. The final webp files should be stored in the public folder so we can serve them locally instead of making requests to external services.
```

### 6. Use the image optimization Skill

```
Hey, please use your image optimisation skill to download all of the stock images used in this application. Resize them for web use and convert them to webp format. Store them in the public folder. Then update all of the image references in the code to use these local versions instead of the external URLs.
```

## Deployment to GitHub and Vercel

### 7. Commit and push to GitHub

Then go to vercel.com, import the repository, and deploy.

```
Please commit all the current changes with a clear message and push everything to GitHub as a public repository.
```
