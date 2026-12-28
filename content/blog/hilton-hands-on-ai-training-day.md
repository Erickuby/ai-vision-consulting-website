---
slug: hilton-hands-on-ai-training-day
title: "Inside a Hands-On AI Training Day with Hilton's EMEA Marketing and Loyalty Team"
meta_title: "Hands-On AI Training Day for Hilton's EMEA Marketing Team"
meta_description: "What a full laptops-open Copilot training day covered for Hilton's EMEA Marketing and Loyalty team: prompts, a prompt coach agent, skills, agents and plans."
excerpt: "A look inside a full laptops-open AI training day with Hilton's EMEA Marketing and Loyalty team, from better prompts to reusable skills and agents."
category: "AI Training"
image: "https://aivisionconsulting.co.uk/images/blog/hilton-hands-on-ai-training-day.png"
image_alt: "Eric Nwankwo leading a hands-on AI training session, with the team working on laptops around the table."
read_time: "7 min read"
published_at: "2026-12-15"
updated_at: "2026-12-17"
primary_cta_label: "Plan training for your team"
primary_cta_href: "/corporate-ai-training-uk/"
secondary_cta_label: "See completed training"
secondary_cta_href: "/case-studies/"
---

# Inside a Hands-On AI Training Day with Hilton's EMEA Marketing and Loyalty Team

On 10 December 2026 I spent a full day with Hilton's EMEA Marketing and Loyalty team. Laptops stayed open from the first slide to the last. Nobody watched a tool tour: everyone built along with me, from a prompt coach agent to skills in Excel and PowerPoint and an agent in Copilot.

This post walks through what we covered, the moments that landed best, and the habits I'd want any marketing team to leave with.

## Quick answer

The day followed one path: better prompts first, then instructions, then reusable skills, then agents that use those skills from start to finish. Every step was built live in Microsoft 365 Copilot, Excel and PowerPoint, using practice data shaped like the team's weekly reporting. The aim was that nobody needs to call me afterwards: if something breaks, the team knows how to rebuild the prompt, the skill or the agent themselves.

## Key takeaways

- AI does exactly what you say, so say what "done" looks like.
- Goal, context and expectation belong in every prompt. Role and sources make it even better.
- Tell AI to search for current information, or it may answer from what it already knows.
- Command prompts such as OUTCOME FIRST, ELI10 and FUTURE YOU save you writing the long version.
- A prompt coach agent turns a rushed request into a full prompt in seconds.
- A skill is just a set of instructions saved as SKILL.md, and you can ask AI to write it for you.
- Ask the AI to ask you clarifying questions, approve its plan, then let it carry on.

## The brief: weekly reporting, start to finish

Before the day, the team shared how a typical report comes together: data from dashboards and analytics tools, analysed and interrogated, then turned into a PowerPoint deck. So the whole day was built around that workflow, using a practice workbook filled with dummy data rather than anything real.

We looked at it from three angles: doing it in Excel with skills, doing it in Copilot with an agent, and an optional HTML tool I built for the day.

## It did exactly what it was told, and it was still wrong

We opened with a cartoon. A man paints the first panels of his fence, hands the brush to a robot and says "continue". The robot copies the half-finished pattern all the way down the fence.

The robot did exactly what it was told. The problem was that nobody told it what "done" looked like. That's most AI frustration in one picture, and it's why the morning started with prompting.

## The RGCSE prompt framework

For Copilot we used RGCSE: **role, goal, context, sources, expectations**.

- **Role:** ask the AI to act as an expert in a particular field.
- **Goal:** what you want it to do for you.
- **Context:** everything that helps it understand the task. Screenshots and examples count.
- **Sources:** point it at a particular source, and tell it to say so if the answer isn't there. That's how you keep it from making things up.
- **Expectations:** your definition of done.

You can sometimes leave out the role or the sources and still get a good answer. Goal, context and expectation should always be there. Without them, it's garbage in, garbage out.

One more habit: if the task needs up-to-date facts, tell the AI to search the internet for updated information. Otherwise it may answer from earlier research and sound just as confident.

## Command prompts: one word does the work

When there's no time for the full framework, a command prompt is a short code word in front of your request that carries the whole instruction. Three the team liked:

- **OUTCOME FIRST:** give me the result first, then the detail.
- **ELI10:** explain it like I'm 10. My personal favourite for anything technical.
- **FUTURE YOU:** answer as my future self would want it done.

There are dozens more. Type the word, add a line of context, and send.

## A prompt coach in every pocket

Nobody has time to write a five-part prompt in the middle of a busy day. So the first thing everyone built was a **prompt coach agent**: you give it a rough request, and it gives you back a complete RGCSE prompt to paste into Copilot Chat.

The key line in its instructions: never carry out the prompt, only improve it. Without that rule the agent tends to answer the request instead of rewriting it. We built the coach twice: once step by step, so everyone saw each field, and once by simply describing the agent we wanted and letting Copilot set it up.

## Stop asking, start telling

Chat is where you ask and the AI answers. Once you add skills and agents, you're telling the AI what to do, and it does the work.

The path we followed all day:

**Prompt → instruction → skill → agent.**

A prompt becomes a detailed instruction. The instruction becomes a skill. The skill gives an agent the ability to finish the job. Without a skill, an agent has nothing to follow.

## What's inside a skill

A skill sounds technical. It isn't. Open one in Notepad and you'll find a set of instructions: a name, a description, the rules the AI must follow, and the steps in order. For the reporting skill those steps were: find the data, validate it, analyse it, investigate why it moved, ask "so what?", and write the report.

On the day we saved each skill as a SKILL.md file inside a skills folder in OneDrive, so Excel could pick it up. In the chat, the **@** sign called a skill and the **/** sign attached a file. And the easiest way to write a skill is to describe what you want and let Copilot write it for you.

Two things tripped people up, and both are easy to fix. If a skill shows an error or won't appear, check that **the folder name matches the skill's name** (the name at the top of the SKILL.md file); rename it and the error clears. And a **plugin is just a bridge**: instead of exporting from Power BI and uploading to Copilot, you connect the two and ask Copilot to fetch the data.

We also looked at **recording a skill** in Excel, where Copilot watches you work through the steps and saves them for next time, a little like a macro. Like several newer features, it depends on what your IT team has switched on.

## Questions first, then a plan

The habit I'd keep if you only keep one: at the end of your prompt, tell the AI to ask you three to five clarifying questions. Answer them, ask it to write a plan, check the plan, then tell it to carry on. It cuts out most of the back and forth.

## Watch the highlights

Here are the best moments of the day in one highlights video.

{{youtube:qFzzkXRZAhA|I Trained Hilton's Marketing Team on AI. This Is What Worked.}}

Short clips, each covering one idea, from the fence picture to the folder-name fix, follow on the [AI Vision Consulting YouTube channel](https://www.youtube.com/@EricExplainsAI), TikTok, Instagram and Facebook into January.

## Frequently asked questions

### Did the team use real company data on the day?

No. All the practice used a dummy workbook shaped like the team's weekly reporting, so people could experiment freely without touching anything confidential.

### What is RGCSE?

RGCSE is a prompt structure: role, goal, context, sources and expectations. Goal, context and expectation should be in every prompt; role and sources make the answer sharper and keep the AI anchored to the right material.

### What is a prompt coach agent?

It's a Copilot agent whose only job is to rewrite a rough request into a complete prompt. Its instructions tell it never to carry out the request, only to improve it, so you can paste the result into Copilot Chat.

### What is an AI skill?

A skill is a set of written instructions, saved as a SKILL.md file, that tells the AI the steps and rules for a task. An agent uses skills to finish a job from start to end, and you can ask Copilot to write the skill for you.

### Does every Copilot feature shown work in every organisation?

Not always. Some newer features, such as recording a skill in Excel, depend on what your IT team has switched on, so it's worth checking with them before relying on one.

## Training for your team

Every session I run is built around the work your team already does, with laptops open and real practice from the start. If your team has AI licences but most people only use a fraction of what's there, [get in touch](/contact/) or look at [corporate AI training](/corporate-ai-training-uk/).

Thank you to the whole EMEA Marketing and Loyalty team for the questions, the energy and the double rainbow outside the window in the afternoon.
