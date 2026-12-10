# Brew & Co Project, Part 2 – AI Chatbot and Reservations: Prompts

Prompts 1, 2, 3, 6, 7, and 8 are pasted into Claude Code. Prompts 4 and 5 go into the n8n AI Agent node as its system message. Replace any placeholder in [brackets] with your own value.

## Deployment to GitHub and Vercel

### 1. Commit and push to GitHub (Claude Code)

```
Please commit all the current changes with a clear message and push everything to GitHub as a public repository.
```

## Embedding the AI chatbot

### 2. Embed the n8n chatbot into the website (Claude Code)

You need the n8n embed documentation URL and your chatbot's webhook URL.

```
I want to embed an N8N chatbot into our website. Here's the documentation on how to do it. And here's the webhook URL for our chatbot.

[paste documentation URL here]
[paste webhook URL here]
```

### 3. Fix the chatbot styling (Claude Code)

```
The chatbot widget is working but the styling doesn't match the rest of the website. Please use the design enforcer sub agent to update the chatbot styling to match our design system.
```

## Chatbot system prompt and knowledge base

### 4. AI Agent system prompt (n8n AI Agent node, system message)

```
You are a friendly and helpful assistant for a coffee shop called Brew and Co. This is a cosy neighbourhood coffee shop in Brooklyn that specialises in specialty coffee, fresh pastries, and light lunches. They also host open mic nights on Fridays and coffee tasting sessions on Saturday mornings.
```

### 5. Tool instructions (n8n AI Agent node, system message)

Add this after connecting the menu and reservations data tables as tools.

```
You have access to two tools. If the user asks about the menu or any items on it, use the menu items tool to look up the information. If the user wants to make a reservation, you need to collect their guest name, the group size, and the booking time before creating it. Don't create a reservation until you have all of that information.
```

## Reservation form and webhook

### 6. Connect the reservation form to the n8n webhook (Claude Code)

This creates a server-side API route, so the webhook URL is not exposed in the frontend code.

```
We need to hook up the reserve a table form on our website. When someone submits the form, it should send the data to this N8N webhook endpoint. The webhook expects a guest_name, group_size, and booking_time. Don't call the webhook directly from the front end — create a backend API route in Next.js that calls the webhook securely from the server side.

[paste test webhook URL here]
```

### 7. Switch to the production webhook URL (Claude Code)

```
We're done testing. Please update the webhook URL to use the production endpoint instead of the test one.

[paste production webhook URL here]
```

## Final deploy

### 8. Final commit and push (Claude Code)

Vercel redeploys automatically because it is connected to your GitHub repository.

```
Please commit all the changes and push to GitHub with the message "add AI assistant and reservations".
```
