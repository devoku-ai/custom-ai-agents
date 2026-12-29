# Custom AI Agents

<p align="center">
  <a href="https://www.devoku.com/">
    <img src="assets/banner.png" width="900" alt="Custom AI Agents banner with three inputs feeding one agent and a sample agent setup" />
  </a>
</p>

[Custom AI agents](https://www.devoku.com/ai-agents/custom/) follow your process instead of a vendor's template. They use your steps, your logins, your files and your rules, including the odd cases only your team knows about. You do not need a developer to get one. You do need to write down how the job is really done.

This is a setup guide. It walks through building a custom agent on Devoku in eight steps, with a screenshot or a text to copy at each point, and then shows how to change it, schedule it, share it and stop it. It also ships `handover.ts`, a small script that turns a process checklist into the exact texts you paste into the app.

## Contents

- [What are custom AI agents?](#what-are-custom-ai-agents)
- [Custom or customizable AI agents?](#custom-or-customizable-ai-agents)
- [Before you start](#before-you-start)
- [Set up a custom agent on Devoku in 8 steps](#set-up-a-custom-agent-on-devoku-in-8-steps)
- [How to do common things](#how-to-do-common-things)
- [What each button does](#what-each-button-does)
- [Turn a checklist into the setup texts](#turn-a-checklist-into-the-setup-texts)
- [Who should build it?](#who-should-build-it)
- [When a custom agent is the wrong tool](#when-a-custom-agent-is-the-wrong-tool)
- [What it costs](#what-it-costs)
- [Script options and errors](#script-options-and-errors)
- [FAQ](#faq)

## What are custom AI agents?

A custom AI agent is an AI agent built around one business's process. You give it a goal, and it works out the next step from what it finds, using a browser, a script or an API to get there. A chatbot stops after the answer. A fixed workflow repeats the same steps even when a file is missing. An agent can notice the missing file and do what you told it to do about that.

Six parts make an agent yours. The right column shows where each one lives in the app.

| Part | What you decide | Where it goes on Devoku |
|---|---|---|
| Instructions | The steps, in the order your team does them | The agent's chat |
| Limits | What it must never do, and what waits for a person | Rules |
| Access | Which systems it signs in to, and with what rights | Secrets |
| Memory | Methods and files it keeps between runs | Knowledge and the workspace folder |
| Trigger | When a run starts | Automator, or a message from you |
| AI model | What it thinks with | Devoku Jet, or Claude Code, Codex or Cursor on your key |

## Custom or customizable AI agents?

The two phrases sound alike and describe different purchases.

| Question | Customizable AI agents | Custom AI agents |
|---|---|---|
| What do you start from? | A finished product, such as a support bot | Your process |
| What can you change? | Prompts, tone and connected apps | The job, the steps and the rules |
| What about an old export or a portal with no API? | Only if the vendor supports it | The agent writes a script or uses the site in a browser |
| When is it the better choice? | Your process is standard | Your process is the reason customers pick you |

If a ready made product already fits, buy it. Going custom pays off when you keep working around the tool you have.

## Before you start

Have these four things ready. The setup goes much faster with them, and the first one matters more than your choice of AI model.

1. **The steps**, written the way your most experienced person does them.
2. **The exceptions.** For each step, what goes wrong and what should happen then.
3. **The logins.** Create a separate account for the agent where you can, with only the rights the job needs.
4. **Three to five real cases** you have already finished by hand, so you can compare results.

The examples below use one job from start to finish. An equipment rental firm gets quote requests by email. Someone looks up the machine in a nightly stock file, prices the days from a rate card, drafts a quote and logs it.

## Set up a custom agent on Devoku in 8 steps

### Step 1: create an account

Open [app.devoku.com](https://app.devoku.com/) and choose **Create account**. You can use a work email, Google, Apple, single sign on or a passkey.

<p align="center"><img src="assets/create-account.png" width="380" alt="Devoku sign in screen with the Create account tab, email field and Google and Apple buttons" /></p>

### Step 2: start a computer

Agents work on a cloud computer that stays on when your laptop is closed. **Beginner** is enough for a first job with email, sheets and a portal. You can move up a size later and the workspace comes along. New accounts can try a Beginner computer free for 7 days, and [What it costs](#what-it-costs) explains how the trial ends.

<p align="center"><img src="assets/computer-size.png" width="720" alt="Beginner, Pro and Beast computer sizes with monthly prices in US dollars" /></p>

### Step 3: hire the agent

The app calls an agent an AI employee. Choose **Hire AI Employee**, then:

1. Name it after the job, for example `Rental quotes`.
2. Pick the computer from step 2. One computer can run many agents.
3. Choose the AI. Devoku Jet needs no outside account and is paid from your monthly credits. Claude Code, Codex and Cursor need an API key from that provider, who bills you directly.
4. Confirm the workspace folder, which is where its files will live.

You can switch the AI later and keep the chat, Rules and Knowledge.

<p align="center"><img src="assets/choose-engine.png" width="330" alt="Choose engine step with Devoku selected and Cursor, Claude Code and Codex available" /></p>

### Step 4: explain the process in chat

Paste your steps and ask for questions before any work. This one message prevents most bad first runs.

```text
Here is how we do this job, step by step. Read it, ask me about anything
that is not clear, then list the logins you need. Do not start yet.

1. Open new requests in the quotes inbox.
2. Look up each machine in the nightly stock file.
3. Price the days from the rate card.
4. Draft the quote email.
5. Add a row to the quote tracker with the price and the draft link.
A person checks the price and sends the email.
```

Attach the rate card and a sample stock file in the same chat. PDFs, Excel files, CSV exports and zip files all work.

<p align="center"><img src="assets/control-bar.png" width="420" alt="Devoku workspace with the agent list on the left and the AUT, SET, BRN, 247 and WEB buttons at the top of the chat" /></p>

### Step 5: add logins to Secrets

Open **BRN** at the top of the chat, then **Secrets**. Add one entry per system. Each one is stored encrypted and shown masked. Never paste a password into the chat, Rules or Knowledge.

Give read only logins to every system the agent only looks at. In the rental job that covers the stock file and the rate card.

<p align="center"><img src="assets/secrets.png" width="540" alt="Brain Secrets tab listing entry names with no values shown" /></p>

### Step 6: write the Rules

In the same **BRN** panel, open **Rules**. Rules go out with every prompt, so keep them short and put longer methods in Knowledge.

```text
- No rental dates in the request: draft a question to the customer.
- Machine not in the stock file: list it for the hire desk.
- Longer than 28 days: mark it for a person.
- Never change anything in the stock file or the rate card.
- Never send an email. Leave every quote as a draft.
- If a case fits none of these rules, stop and ask in chat.
```

The last line is the one people forget. Without it the agent has to guess.

<p align="center"><img src="assets/rules.png" width="540" alt="Brain Rules tab with the six rental rules" /></p>

### Step 7: test on cases you already finished

Ask for one case at a time and compare the result with what your team did.

```text
Do the request from Hartley Builders only. Show me the draft and the tracker
row, and tell me which rate you used and why.
```

Open **WEB** to watch the browser while it works. Every run stays in the chat with the steps it took, so you can see where it went wrong. Correct it in plain words, then run the next case. Go on only when three cases in a row need no correction.

<p align="center"><img src="assets/test-run.png" width="800" alt="Example test run with the tracker row in USD, the rate used and the tool activity list" /></p>

### Step 8: turn on the schedule

Open **AUT**, the Automator. Paste the task, set the first run and set the gap in minutes, or just tell the agent when to run and let it fill this in. Here is an example for an insurance job, from the Devoku site.

<p align="center"><img src="assets/automator.png" width="400" alt="Example Automator prompt for a claims inbox that runs every hour from 7:15 a.m." /></p>

Pick the longest gap your job can live with. Every run uses AI credits or your own key, so a quote inbox checked each hour costs less than one checked every five minutes.

## How to do common things

### Change how it works

Say it in chat or send a voice note. The agent updates its Rules or its scheduled task, and the next run follows the new version.

<p align="center"><img src="assets/change-by-chat.png" width="400" alt="Example chat where a new Excel file from an insurer is added to the job with one message" /></p>

After a big change, open **BRN** and read what it saved. You can edit or delete any entry by hand.

### Add a supervisor to a long job

A supervisor is a second agent that checks the first one. If a run has gone quiet, it sends a nudge. If a turn failed, it retries it.

1. Open **247** on the agent you want watched.
2. Create the supervisor, or pick one you already have.
3. Write what to watch and what to do about it.
4. Set the first check and the gap, then start it.

<p align="center"><img src="assets/supervisor.png" width="400" alt="Example supervisor prompt that checks a research agent every 20 minutes" /></p>

Each check is a paid run. An hourly inbox job rarely needs one. A job that runs all night does.

### Retry failed turns

Open **RET** and switch on automatic retries. They are off until you do this. A failed turn then runs again, and if it keeps failing the work moves to a fresh context.

### Stop a run

Press **Stop current agent run** in the chat. To stop future runs too, open **AUT** and stop the Automator.

### Share it with a colleague

Open **TEM** and invite them by email. Read only access lets them follow the work with the logins masked. Read and write access lets them open the logins as well, so give it only to people who may have those passwords.

### Copy it for a second team or client

Open **CLN** to clone the agent, including its Brain and logins. Swap the logins straight away if the copy is for someone else. For separate clients, use a separate computer for each one, because agents on the same computer can open each other's files.

### Take the work with you

Download the workspace files from **BRW** and the Brain from **BRN** before your paid period ends. The schedule does not come along, and access closes when the plan does.

## What each button does

| Button | Name | Use it to |
|---|---|---|
| AUT | Automator | Set, change or stop the schedule |
| SET | Settings | Rename the agent or switch its AI |
| BRN | Brain | Edit Rules, Knowledge, Goals and Secrets |
| 247 | Supervisor | Put a second agent on watch |
| WEB | Live browser | Watch the browser, or take over for a code or CAPTCHA |
| BRW | Browse | Open and download workspace files |
| CLN | Clone | Copy the agent |
| RET | Recovery | Set automatic retries |
| TEM | Team access | Invite a colleague |
| BCK | Backups | Save and restore encrypted copies |
| API | Keys | Let another tool or agent connect |

## Turn a checklist into the setup texts

Steps 4, 5, 6 and 8 all reuse the same information. `handover.ts` lets you write it once, as a spreadsheet with five columns, and prints the chat message, the Rules, the Secrets list and the Automator prompt.

| Column | What to write |
|---|---|
| `step` | One action, starting with a verb |
| `system` | Where it happens |
| `access` | `read` or `write` |
| `if_it_goes_wrong` | The problem, a colon, then what to do |
| `who` | `agent` or `person` |

```bash
git clone https://github.com/devoku-ai/custom-ai-agents
cd custom-ai-agents
node handover.ts examples/rental-quotes.csv --every 60 --first "7:30 a.m."
```

```text
== 1. First message, paste into the chat ==
Here is how we do this job, step by step. Read it, ask me about anything
that is not clear, then list the logins you need. Do not start yet.
1. Open new requests (Quotes inbox).
2. Look up each machine in the nightly stock file (Stock export).
3. Price the days from the rate card (Rate card).
4. Draft the quote email (Quotes inbox).
5. Add a row with the price and the draft link (Quote tracker).
A person does this part: check the price and send the email.

== 2. Rules, paste into Brain, Rules ==
- No rental dates: draft a question to the customer.
- Machine not in the file: list it for the hire desk.
- Longer than 28 days: mark it for a person.
- Customer has no email: log it and move on.
- Never change anything in Stock export.
- Never change anything in Rate card.
- Never do this yourself: check the price and send the email. Leave it for a person.
- If a case fits none of these rules, stop and ask in chat.

== 3. Secrets to add ==
- QUOTES_INBOX_LOGIN: Quotes inbox, login that can edit
- STOCK_EXPORT_LOGIN: Stock export, read only login
- RATE_CARD_LOGIN: Rate card, read only login
- QUOTE_TRACKER_LOGIN: Quote tracker, login that can edit

== 4. Automator prompt, only after the test runs pass ==
Open new requests. Look up each machine in the nightly stock file. Price the days from the rate card. Draft the quote email. Add a row with the price and the draft link. Follow Rules for every odd case.
Stop before this step and mark the case ready: check the price and send the email.
First run at 7:30 a.m., then every 60 minutes

== Check before you paste ==
- No plan for when this goes wrong: Add a row with the price and the draft link
```

Look at the last block first. It lists steps with no plan for when they fail, which is where a new agent usually gets stuck. The script needs Node 22.18 or later, has no dependencies, uses no network and calls no AI model. It does not connect to the app, so you paste each block yourself.

## Who should build it?

Vendors and agencies sell custom agentic AI solutions in very different shapes. Ask one question about each: who fixes it when your process changes in March?

| Route | Who fixes it later | Fits when |
|---|---|---|
| Ready made app | The vendor, on their timeline | Your process matches the product |
| Agency | The agency, under a support deal | There is legal risk, or nobody has time to describe the job |
| Your developers | Your developers | You want to own the code and can host it |
| Describe it to an agent | You, in chat | You know the job well and have no developer to spare |

You can mix them. An agency can set the agent up in your account and hand it over once it runs.

## When a custom agent is the wrong tool

- **Your software sits on a private network.** Standard Devoku computers cannot join a VPN or an office network. The agent needs an API or a login it can reach over the internet.
- **The decision needs a license.** An agent can gather papers and fill in a form. Approving a claim or giving legal advice stays with a qualified person.
- **The job happens twice a year.** Setup and checking would take longer than the work.
- **Nobody can explain the process.** If two colleagues describe it differently, settle that first.

## What it costs

Prices are in USD before VAT or sales tax, for the Automatic region, checked on the [pricing page](https://www.devoku.com/pricing/) on 2026-12-23. A guaranteed Europe server costs more.

| Computer | Billed monthly | Billed every 6 months | Size | Included credits |
|---|---|---|---|---|
| Beginner | $39 a month | $29 a month | 2 vCPU, 4 GB memory, 50 GB disk | 10 a month |
| Pro | $99 a month | $69 a month | 3 vCPU, 8 GB memory, 100 GB disk | 20 a month |
| Beast | $199 a month | $149 a month | 6 vCPU, 32 GB memory, 200 GB disk | 30 a month |

You pay for the computer and not for each agent, so a second and third agent lower the cost of each one. AI use beyond the included credits is extra, at $1 per credit, or billed by your own AI provider if you bring a key. Backups are on by default and use 0.09 credits per GB a month. You can turn them off with **BCK**.

**The free trial** gives you a Beginner computer for 7 days with a 10 GB disk and 3 credits. You add a card and pay $0. It renews at $39 a month unless you delete the computer under **Billing & credits** before the 7 days end. Each account gets one trial.

[Start free trial](https://app.devoku.com/)

## Script options and errors

| Option | What it does |
|---|---|
| `PROCESS.csv` | Your checklist. Required |
| `--every MINUTES` | Gap between runs, in whole minutes. Default 60 |
| `--first "TIME"` | First run, written as you want it to read. Default 7:30 a.m. |
| `--help` or `-h` | Prints usage |

| Message | Fix |
|---|---|
| `error: missing column: if_it_goes_wrong in process.csv` | Add the column to the first row, even if some cells stay empty |
| `error: process.csv line 2: access must be read or write, got "admin"` | Use one of the two words |
| `error: --every needs whole minutes, for example --every 60` | Remove the decimal |
| `error: cannot open nope.csv` | Check the path and run it from the repo folder |

Run the tests with `npm test`.

## FAQ

**Do I need to know how to code?**
No. You write in plain language, and the agent writes any script it needs. The script in this repo is optional.

**How long does setup take?**
Most of the time goes into writing down the process and checking test cases, so it depends on how many exceptions you have. Start with one job and a handful of cases.

**Can it work with software we built ourselves?**
Yes, if it has an API or web screens the agent can reach over the internet. Give it the API address, a key, one sample response and a test account if you have one.

**What if a site asks for a one time code or a CAPTCHA?**
Open **WEB** and enter it yourself, then the agent carries on. A site that asks at every sign in is a poor fit for an unattended schedule.

**Can I build custom agents for my clients?**
Yes, paid work for your own clients is allowed. Reselling accounts, access or credits needs permission first. If a client chats with an agent, tell them they are talking to AI.

**Do custom AI agents save money?**
They do when the hours saved cost more than the computer, the AI use and the time someone spends checking. Count the checking time honestly, because it is highest in the first weeks.

## Related repositories

- [what-are-ai-agents](https://github.com/devoku-ai/what-are-ai-agents): a four question test that sorts bots into chatbot, workflow or agent.
- [ai-browser-agent](https://github.com/devoku-ai/ai-browser-agent): flag price and stock changes in a daily portal check.
- [agentic-ai-governance](https://github.com/devoku-ai/agentic-ai-governance): check an agent action log against a permission policy.
- [autonomous-ai-agents](https://github.com/devoku-ai/autonomous-ai-agents): rate which agent jobs have earned their autonomy.
- [ai-agent-dashboard](https://github.com/devoku-ai/ai-agent-dashboard): see what each agent is doing and fix a failed run.
- [ai-group-chat](https://github.com/devoku-ai/ai-group-chat): share your agent with a team by tagging it in a group.

## Contributing

Pull requests are welcome. Add a process from your industry to `examples/`, or a test for a checklist the script reads wrongly.

## License

MIT
