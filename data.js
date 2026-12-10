// All editable content for the Journey road and The work cards/stories.
// Every project uses the same story template. Where a story is still to be written,
// `story` is null and the page shows a clear "coming soon" placeholder.

// Journey stops. Each card can use any of these (leave out what you don't need):
//   badge   – small yellow tag next to the title (HTML allowed, e.g. "<b>3.4 / 4.0</b> CGPA")
//   intro   – a lead-in sentence
//   lines   – labelled paragraphs:  { k: "Project", v: "…" }
//   bullets – bullet list with a bold name: { k: "Agent Genie", v: "…" }
//   chips   – numbers: { v: "15%", l: "faster delivery" }
//   skills  – skill pills; `highlight` names the one shown in yellow
window.JOURNEY = [
  {
    date: "2020 – 2024",
    name: "College",
    meta: "2020 – 2024 · KIT, Kolhapur",
    title: "B.Tech, Computer Science",
    badge: "<b>3.4 / 4.0</b> CGPA",
    lines: [
      { k: "Project", v: "Smart Waste Collection System. Led a team of 4 to optimise routes for 169 garbage trucks; 1st place at Anveshan 2023." },
      { k: "Leadership", v: "Campus Relations Head, E-Cell (2023) · Media Head, Cultural Committee (2021)." }
    ],
    chips: [{ v: "~₹22 L", l: "fuel savings a year" }, { v: "+30%", l: "engagement" }],
    skills: ["Team leadership", "Problem solving", "Communication"]
  },
  {
    date: "Jan – Jul 2024",
    name: "Persistent Systems",
    meta: "Jan – Jul 2024 · Persistent Systems",
    title: "Trainee Software Engineer",
    lines: [
      { k: "Highlight", v: "Led a team of 8 in the Experiential Learning Championship, a programme on communication and leadership, and won 1st place among 30 teams." }
    ],
    chips: [{ v: "1st", l: "of 30 teams" }, { v: "2 days", l: "early on milestones" }],
    skills: ["Team leadership", "Delegation", "Problem solving", "SQL", "Google Workspace"]
  },
  {
    date: "Jul – Oct 2024",
    name: "Davprabha Mediaworks",
    meta: "Jul – Oct 2024 · Davprabha Mediaworks",
    title: "Associate Project Manager",
    badge: "First PM role",
    lines: [
      { k: "Outcome", v: "As the main link between clients and the editing team across several projects, I improved task allocation and cut delivery times by 15%, while keeping clients updated with regular progress reports." }
    ],
    chips: [{ v: "15%", l: "faster delivery" }],
    skills: ["Client communication", "Task allocation", "Stakeholder management", "Project documentation", "Problem solving"]
  },
  {
    date: "Nov 2024 – Aug 2025",
    name: "Techolution · Ch 1",
    meta: "Nov 2024 – Aug 2025 · Techolution, chapter 1",
    title: "Managing projects and teams",
    intro: "For my first 9 months, I worked on 4 client projects:",
    bullets: [
      { k: "Q-Sight Modernization", v: "Led a team of 5 QA engineers and helped them use AI to generate test cases." },
      { k: "Q-Sight Lift & Shift", v: "Took over the Azure to Google Cloud migration after the PM resigned, and ran a 24-hour production cutover." },
      { k: "News Corp", v: "Assisted on an AI pilot for remediating code vulnerabilities, leading the discovery sessions and the client side." },
      { k: "HCE-IT", v: "Led a 5-person UX team, owning UX planning and keeping design deliverables on track." }
    ],
    chips: [{ v: "0", l: "P0/P1 incidents at cutover" }, { v: "4", l: "client projects" }],
    skills: ["Team leadership", "AI-assisted testing", "Release planning", "Backlog grooming", "Stakeholder coordination"]
  },
  {
    date: "Sep 2025 – Mar 2026",
    name: "Techolution · Ch 2",
    meta: "Sep 2025 – Mar 2026 · Techolution, chapter 2",
    title: "Leading from 0 to 1",
    badge: "Built from scratch",
    intro: "Then I moved on to building products from 0 to 1:",
    bullets: [
      { k: "Agent Genie", v: "I handled LLM Studio, our existing internal AI platform, and built its successor, Agent Genie, from scratch. I interviewed about 50 users a week to decide which features the MVP should have first, and prioritised a 10-feature MVP." },
      { k: "Audacy", v: "I led discovery to map Audacy's manual ad-scheduling workflow, where building one schedule took about a day, and defined the requirements for AI agents that fetch ads and generate schedules automatically." }
    ],
    chips: [
      { v: "7 of 15", l: "teams moved to Agent Genie in month one" },
      { v: "~40%", l: "adoption lift" },
      { v: "~83%", l: "less manual ad scheduling" }
    ],
    skills: ["0 → 1 product building", "User research", "Prioritisation", "Product discovery"],
    highlight: "0 → 1 product building"
  },
  {
    date: "Apr 2026 – now",
    name: "Techolution · Ch 3",
    meta: "Apr 2026 – now · Techolution, chapter 3",
    title: "Owning the product",
    intro: "Now I own products end to end:",
    bullets: [
      { k: "ILOTJ", v: "Covered Product Owner duties and turned a one-client AI tool into a platform any team can set up in about a week, with an AI marketplace on top." },
      { k: "Georgia DOT", v: "Helped retain the client, and now leading discovery to automate five permit types." }
    ],
    chips: [
      { v: "4 mo → 1 wk", l: "team setup" },
      { v: "578", l: "security issues resolved" },
      { v: "~78%", l: "cloud cost cut" }
    ],
    skills: ["Product ownership", "Platform thinking", "Turning ambiguity into clarity", "Product discovery"]
  }
];

window.PROJECTS = [
  {
    id: "georgia-dot",
    name: "Georgia DOT",
    subtitle: "Speed-zone permitting system",
    dates: "Nov 2026 – now",
    tint: "rose",
    summary: "Won back an at-risk government client, then took the lead on discovery.",
    metrics: [
      { v: "578", l: "critical security issues resolved" },
      { v: "~78%", l: "cloud cost cut" }
    ],
    tag: "Government client · Techolution",
    inProgress: true,
    audio: "audio/georgia-dot.mp3",
    story: {
      fullName: "Georgia Department of Transportation · Speed-zone permitting system",
      lead: "A government client was close to leaving over security and Google Cloud concerns. I helped retain them, and I'm now leading discovery to automate five permit types while managing a timeline risk.",
      kpis: [
        { v: "578", l: "critical security issues resolved, more in progress" },
        { v: "~2,000", l: "high & critical CVEs cleared" },
        { v: "~78%", l: "cloud cost cut, about $600 a day" },
        { v: "5 + 6", l: "internal teams + people I led" }
      ],
      // kind: "done" (black check) or "now" (green ring)
      timeline: [
        {
          kind: "done",
          label: "Starting point · Completed",
          title: "A government client at risk",
          situation: "The client was close to leaving over security and Google Cloud concerns.",
          role: "While my Product Owner was out sick, I led five internal teams to resolve the security issues, and a team of six to organise the Google Cloud concerns and work through them. Throughout, I kept the client in the loop on what we were fixing, so they knew their issues were being heard and acted on, and we could win back their trust.",
          outcome: "Every concern was addressed, and the client stayed.",
          chips: [
            { v: "578", l: "critical security issues resolved" },
            { v: "~2,000", l: "high & critical CVEs cleared" },
            { v: "~78%", l: "cloud cost cut (~$600 a day)" },
            { v: "5 + 6", l: "teams + people led" }
          ],
          skills: ["Stakeholder management", "Cross-team coordination", "Risk management", "Client communication", "Cloud cost optimisation"]
        },
        {
          kind: "now",
          label: "Now · In progress",
          title: "Defining what to build",
          situation: "Five permit types needed automating, but only one had a manual, and the client wasn't clear on what the rest should look like.",
          role: "I lead the discovery sessions and client calls to draw out the main requirements, and I run them to uncover the real pain points of the people who will use the system. I then work with our UX and backend teams to design the UX for each flow, and show it to the client for feedback, so they can see what we're building as it takes shape.",
          outcome: "Clarity on the user flows, so the team can build them.",
          chips: [
            { v: "5", l: "permit types" },
            { v: "1", l: "had a manual" }
          ],
          skills: ["0 → 1 product building", "Product discovery", "Requirements gathering", "Turning ambiguity into clarity", "UX collaboration"],
          highlight: "0 → 1 product building"
        },
        {
          kind: "now",
          label: "Now · In progress",
          title: "Managing a timeline risk",
          situation: "The data we needed arrived almost a month late.",
          role: "With my Product Owner, I flagged the risk early to both our internal teams and the client, and kept everyone informed as we re-planned.",
          outcome: "No extension to the project timeline; the one-month delay we foresee is covered with extra resources.",
          chips: [
            { v: "~1 month", l: "data delay" },
            { v: "0", l: "timeline extension" }
          ],
          skills: ["Risk management", "Timeline planning", "Stakeholder communication", "Transparency"]
        }
      ],
      role: "Leading the client relationship and discovery",
      team: ["DevOps", "Managed services", "Delivery", "UX", "Backend"],
      client: { name: "Georgia Department of Transportation", meta: "Government · USA" },
      topSkills: ["Product discovery", "Stakeholder management", "Root-cause analysis", "Prioritisation"]
    }
  },
  {
    id: "ilotj",
    name: "ILOTJ",
    subtitle: "Instant Learning on the Job",
    dates: "May – Sep 2026",
    tint: "yellow",
    summary: "Turned a one-client AI tool into a platform any team can set up, plus an AI marketplace.",
    metrics: [
      { v: "4 mo → 1 wk", l: "team setup time" },
      { v: "4", l: "products using the marketplace" }
    ],
    tag: "Internal AI platform · built from scratch",
    audio: "audio/ilotj.mp3",
    story: {
      fullName: "Instant Learning on the Job",
      lead: "Built for Audacy over about four months, ILOTJ lets AI agents learn when a rule should and shouldn't apply. I was promoted to lead it from scratch, and turned it into a platform any team can set up in about a week, with an AI marketplace on top.",
      kpis: [
        { v: "4 mo → 1 wk", l: "to set up ILOTJ" },
        { v: "3.5 → 4.2", l: "user rating" },
        { v: "10 → 3 min", l: "to add an entry" },
        { v: "4", l: "products on the AI marketplace" }
      ],
      timeline: [
        {
          kind: "done",
          label: "Federating ILOTJ · Completed",
          title: "From one client's tool to a platform",
          situation: "Building ILOTJ for Audacy took about four months. The goal was for any other project to set it up in about a week.",
          role: "Because I knew ILOTJ well from Audacy, I was promoted to lead it from scratch. With my product owner, I made the decisions on how the experience should work. We split each agent's prompt (interpretation, validation and action) into a fixed core, which sets how the agent behaves, and a domain-knowledge part that each team provides, and I worked with UX on how teams would supply it. We then built ILOTJ as its own mode in our product, where a team can create an instance, name it and add its domain knowledge. I defined five MVPs to get it launched.",
          outcome: "Setting up ILOTJ for a new project went from about four months to about a week.",
          chips: [
            { v: "4 mo → 1 wk", l: "setup" },
            { v: "5", l: "MVPs" }
          ],
          skills: ["0 → 1 product building", "Platform thinking", "AI product design", "Prioritisation"],
          highlight: "0 → 1 product building"
        },
        {
          kind: "done",
          label: "Live preview · Completed",
          title: "See your instance before you build it",
          situation: "Every instance shares one layout, a chat on the left and a form on the right, but the form's fields differ by project: rules for Audacy, instructions or prompts for others. Teams couldn't picture their page while setting it up.",
          role: "My idea was a live preview: teams edit their form fields, for example in a simple JSON, and see their page update instantly.",
          outcome: "It saved each user at least 20 minutes during setup, because they could see exactly how their instance would look.",
          chips: [{ v: "~20 min", l: "saved per setup" }],
          skills: ["UX thinking", "Product design", "Problem solving"]
        },
        {
          kind: "done",
          label: "Access and approvals · Completed",
          title: "Who can see, create and approve",
          situation: "Not everyone should see every team's instance, and a new rule changes how the agents behave, so it needs sign-off first.",
          role: "I designed the role-based access for ILOTJ: who can create instances, who can see which ones, and what each role can do. I also designed the approval flow: a rule's creator submits it, and an admin and a super admin approve it before it reaches the agents. Audacy and other teams needed this.",
          outcome: "Unauthorised approval risk dropped by 70–80%, and it saved about 24 hours a month of avoidable engineering effort.",
          chips: [
            { v: "70–80%", l: "less unauthorised approval risk" },
            { v: "~24 hrs", l: "engineering effort saved a month" }
          ],
          skills: ["Access design (RBAC)", "Workflow design", "Risk management"]
        },
        {
          kind: "done",
          label: "AI marketplace · Completed",
          title: "Reuse instead of rebuild",
          situation: "People often couldn't tell whether an agent they needed already existed, so they spent time building it again.",
          role: "I built an AI marketplace on top of ILOTJ, from scratch. Each item, such as an agent or a user story, carries a description and when it should and shouldn't be used, and AI search lets people ask \"do you have something for this?\" and get a match. It was packaged as a library any product could import, and I coordinated the integrations and kept refining them.",
          outcome: "Four products adopted it. The first integration took two weeks, and later ones took four days.",
          chips: [
            { v: "4", l: "products" },
            { v: "2 wks → 4 days", l: "to integrate" }
          ],
          skills: ["0 → 1 product building", "AI search", "Platform integration", "Stakeholder coordination"],
          highlight: "0 → 1 product building"
        },
        {
          kind: "done",
          label: "After launch · Completed",
          title: "Listening every week after launch",
          situation: "Once ILOTJ and the marketplace launched, the first user rating was 3.5.",
          role: "I interviewed about 30 users a week to understand their real pain points. Across those interviews, one came up again and again, though nobody named it directly: users had to go through the chat on the left to fill in the form on the right. I changed it so they could fill in the form directly, with validation afterwards. After the marketplace launch, users also asked to move their rules from one environment to another, so I designed that promotion flow with UX.",
          outcome: "Adding an entry went from about 10 minutes to 3, the rating rose from 3.5 to 4.2, and promotion saves about 2 hours per user for each environment.",
          note: {
            label: "Highlight · Why empathy matters",
            text: "No user ever said \"this is the problem\". I heard it underneath what they were all describing, and one change fixed it."
          },
          chips: [
            { v: "3.5 → 4.2", l: "rating" },
            { v: "10 → 3 min", l: "per entry" },
            { v: "~2 hrs", l: "saved per user, per environment" },
            { v: "~30", l: "user interviews a week" }
          ],
          skills: ["User research", "Empathy", "Prioritisation", "UX collaboration"]
        },
        {
          kind: "done",
          label: "Product ownership · Completed",
          title: "Wearing the product manager's hat",
          situation: "My product owner moved to the US, while the whole team stayed in India. At the same time, Audacy was testing ILOTJ and sending feature requests.",
          role: "I took on much of the product owner's role on the product side: how ILOTJ should shape up, what users were saying, whether they were adopting it and getting value, and what to build next, while my product owner stayed the technical lead. I kept the team clear on priorities, and handled Audacy's requests without letting them derail our own development.",
          outcome: "The product kept moving across time zones, with the team aligned on what mattered most.",
          skills: ["Product ownership", "Prioritisation", "Stakeholder management", "Roadmapping"]
        }
      ],
      role: "Led ILOTJ from scratch, and acted as product manager while my product owner was in the US",
      team: ["Product Owner", "UX", "Engineering", "QA"],
      client: { name: "Internal · first client: Audacy" },
      topSkills: ["0 → 1 product building", "Platform thinking", "User research", "Prioritisation", "Product ownership"]
    }
  },
  {
    id: "audacy",
    name: "Audacy",
    subtitle: "AI ad scheduling for radio, phase 2",
    dates: "Dec 2025 – May 2026",
    tint: "mint",
    summary: "Led discovery to take an AI ad-scheduling pilot to production, including the first version of ILOTJ.",
    metrics: [
      { v: "~83%", l: "less manual scheduling time" },
      { v: "58%", l: "fewer rule violations" }
    ],
    tag: "Client · AI automation · production",
    audio: "audio/audacy.mp3",
    story: {
      fullName: "AI ad scheduling for radio, phase 2",
      lead: "Audacy's traffic managers scheduled every radio ad by hand. For phase 2 of an AI scheduling system, I led discovery to take it to production and add new features, including the first version of ILOTJ.",
      kpis: [
        { v: "~83%", l: "less manual scheduling time" },
        { v: "58%", l: "fewer rule violations" },
        { v: "30 → ~5 min", l: "to add a rule (estimate)" },
        { v: "3", l: "radio stations" }
      ],
      timeline: [
        {
          kind: "done",
          label: "Phase 2 discovery · Completed",
          title: "Taking an AI pilot to production",
          situation: "Audacy runs music, news and sports stations. Their traffic managers scheduled a week of ads by hand, balancing ad tiers and revenue with rules about which ads can't share a break (two food brands, for example). A phase 1 pilot, before I joined, used AI agents to schedule ads, with the rules written into the agents' instructions. Phase 2 was about taking it to production on Google Cloud, making it scale, and adding new features.",
          role: "I led discovery for phase 2 and the new features, working out exactly what Audacy needed.",
          outcome: "A weekly flow: data comes in once a week, the agents schedule that week's ads, and anything left unscheduled rolls into the next day.",
          chips: [
            { v: "235 → ~40 min", l: "a day per station" },
            { v: "~83%", l: "less manual effort" },
            { v: "58%", l: "fewer rule violations" }
          ],
          skills: ["Product discovery", "Requirements gathering", "Workflow mapping", "Client communication"]
        },
        {
          kind: "done",
          label: "ILOTJ, first version · Completed",
          title: "Letting traffic managers write their own rules",
          situation: "The scheduling rules were fixed in the agents' instructions, so traffic managers couldn't add or change them.",
          role: "I led discovery and was closely involved in designing Instant Learning on the Job: three agents that work together. The first interprets a new rule, including when it should and shouldn't apply, and checks the details are correct. The second checks it against existing rules and helps the user resolve any overlaps or contradictions. The third saves the rule. I defined how the agents behave, their tone with users and what they can do, and where AI wasn't needed and the user could simply act directly.",
          outcome: "A traffic manager can add a rule in about 5 minutes, instead of spending around 30 minutes working out placements (an estimate). The scheduling agents only apply rules with clear conditions for when to apply them.",
          note: {
            label: "Highlight · Where ILOTJ began",
            text: "This feature became Instant Learning on the Job, the platform I was handed next."
          },
          chips: [{ v: "30 → ~5 min", l: "to add a rule (estimate)" }],
          skills: ["0 → 1 product building", "Agent design", "Conversational UX", "Product discovery", "AI product thinking"],
          highlight: "0 → 1 product building"
        },
        {
          kind: "done",
          label: "Continuity manager · Completed",
          title: "Automating missing-copy reports and order processing",
          situation: "Continuity managers spent time every day finding missing ad copy and chasing account executives, and processing each production order across WideOrbit and vCreative by hand.",
          role: "With my product owner, I led discovery for the continuity manager feature and finalised its requirements.",
          outcome: "Missing-copy reporting dropped from 15 to about 5 minutes a day, and processing a production order from about 10 to about 5 minutes.",
          chips: [
            { v: "15 → ~5 min", l: "a day" },
            { v: "10 → ~5 min", l: "per order" }
          ],
          skills: ["Product discovery", "Requirements gathering", "Process automation"]
        },
        {
          kind: "done",
          label: "Third-party coordination · Completed",
          title: "Keeping a third party in step",
          situation: "Audacy's data lived in WideOrbit, a third party that wasn't our client. We depended on them for the data, the APIs and a review of our data model, and their delays held us up.",
          role: "I brought WideOrbit into the loop as an equal partner, kept our team and Audacy informed about what was causing delays, and escalated when needed to get the data moving.",
          outcome: "The data, the APIs and the data model review moved forward despite the dependency, with everyone clear on where things stood.",
          skills: ["Stakeholder management", "Third-party coordination", "Escalation", "Risk management"]
        }
      ],
      role: "Led discovery for phase 2 and new features, including the first version of ILOTJ",
      team: ["Engineering", "Product Owner", "Audacy", "WideOrbit"],
      client: { name: "Audacy" },
      topSkills: ["Product discovery", "0 → 1 product building", "Requirements gathering", "Third-party coordination", "Risk management"]
    }
  },
  {
    id: "agent-genie",
    name: "Agent Genie",
    subtitle: "Successor to LLM Studio",
    dates: "Oct – Dec 2025",
    tint: "rose",
    summary: "Built our next internal AI platform from scratch, shaped by weekly user interviews.",
    metrics: [
      { v: "7 of 15", l: "teams migrated in month one" },
      { v: "~40%", l: "adoption lift" }
    ],
    tag: "Internal AI platform · built from scratch",
    audio: "audio/agent-genie.mp3",
    story: {
      fullName: "The AI-powered successor to LLM Studio",
      lead: "LLM Studio was the platform every internal team used to build their AI agents. I brought order to how it was supported, then led Agent Genie, its AI-powered successor, from zero to launch.",
      kpis: [
        { v: "3–4 hrs → ~10 min", l: "issue resolution" },
        { v: "10", l: "MVP features" },
        { v: "7 of 15", l: "teams moved in month one" },
        { v: "~40%", l: "adoption lift" }
      ],
      timeline: [
        {
          kind: "done",
          label: "LLM Studio · Completed",
          title: "Bringing order to support",
          situation: "LLM Studio was the backbone every other team built on, but very little active development was happening, and support was chaotic. Issues came in from everywhere while the team juggled its own work, and other teams had no idea what was happening with the issues they'd raised.",
          role: "I led a team of 10 and split it into two tracks: a small group (UX, QA and one or two developers) for active development, and a main track for support and incidents. I then set up a Jira automation: anything raised in a dedicated Slack channel became a Jira ticket automatically. The support team picked tickets up in Jira, and the Slack channel was updated with who was assigned and the ETA, and again when the fix moved to QA.",
          outcome: "Resolving an issue went from 3–4 hours to about 10 minutes, and every team could follow their issues in one Slack channel.",
          chips: [
            { v: "3–4 hrs → ~10 min", l: "issue resolution" },
            { v: "10", l: "people" },
            { v: "2", l: "tracks" }
          ],
          skills: ["Team structuring", "Process design", "Jira automation", "Incident management"]
        },
        {
          kind: "done",
          label: "LLM Studio · Completed",
          title: "A clear process for feature requests",
          situation: "Feature requests were raised at random, with no way to track or plan them.",
          role: "I set up and shared an email-based process for feature requests across all teams, backed by SLAs: how quickly we would respond, how quickly requesting teams would reply, and when we'd give an ETA.",
          outcome: "Every request was captured and mapped, and both sides knew exactly what to expect and when.",
          skills: ["Process design", "SLA setup", "Stakeholder communication"]
        },
        {
          kind: "done",
          label: "Agent Genie · Completed",
          title: "Building from zero",
          situation: "Agent Genie was planned as the AI version of LLM Studio, to be built inside one of our existing products, but nothing had been built yet.",
          role: "I identified the 10 MVP features that mattered most, starting with agent creation, built the roadmap, and prioritised where AI was needed first. I then led feature development. For example: before creating a new agent, users can now search with AI to see whether one already exists, so they don't rebuild from scratch. AI search also made it quick to find a specific AI trace, something LLM Studio couldn't do.",
          outcome: "The MVP was built and signed off by QA.",
          note: {
            label: "Highlight · My first 0 → 1, as the lead",
            text: "News Corp was where I first experienced shaping a product. Agent Genie was the first one I led from nothing: no product, no features, just a problem to solve."
          },
          chips: [{ v: "10", l: "MVP features" }],
          skills: ["0 → 1 product building", "Roadmapping", "Prioritisation", "AI product thinking"],
          highlight: "0 → 1 product building"
        },
        {
          kind: "done",
          label: "Agent Genie · Completed",
          title: "Launching it and winning teams over",
          situation: "Teams were so used to LLM Studio that they resisted switching, even though Agent Genie could do more.",
          role: "I pitched Agent Genie to the internal teams: I ran demos in team calls and company-wide calls, and showed exactly what it made easier. I also ran user interviews every day, about 50 a week, and used them to decide the next week's priorities.",
          outcome: "7 of 15 target teams moved in the first month, and adoption grew by about 40%.",
          chips: [
            { v: "7 of 15", l: "teams in month one" },
            { v: "~40%", l: "adoption lift" },
            { v: "~50", l: "user interviews a week" }
          ],
          skills: ["Product launch", "Change management", "User research", "Product demos"]
        }
      ],
      role: "Led LLM Studio's support and process, then Agent Genie from 0 to 1",
      team: ["Team of 10", "Developers", "UX", "QA", "Support"],
      client: { name: "Internal teams" },
      topSkills: ["0 → 1 product building", "Process design", "Prioritisation", "Product launch", "User research"]
    }
  },
  {
    id: "q-sight",
    name: "Q-Sight",
    subtitle: "Website modernization & Azure → Google Cloud cutover",
    dates: "Nov 2024 – Apr 2025",
    tint: "yellow",
    summary: "Cut test-case writing from days to hours, then stepped in to lead the production cutover.",
    metrics: [
      { v: "2 days → 2 hrs", l: "to write test cases" },
      { v: "0", l: "P0/P1 incidents at cutover" }
    ],
    tag: "Client · production website",
    audio: "audio/q-sight.mp3",
    story: {
      fullName: "Website modernization & Azure → Google Cloud cutover",
      lead: "My first client project at Techolution: modernising Q-Sight's production website, then stepping in to lead its move from Azure to Google Cloud.",
      kpis: [
        { v: "2 days → 2 hrs", l: "to write test cases" },
        { v: "5", l: "QA engineers" },
        { v: "0", l: "P0/P1 incidents at cutover" },
        { v: "15+", l: "people at the cutover, incl. the client" }
      ],
      timeline: [
        {
          kind: "done",
          label: "Q-Sight Modernization · Completed",
          title: "Modernizing a production website",
          situation: "Q-Sight was moving an existing website to a new one, a large, production-level project. Testing was manual, and with so much to cover, the QA team couldn't test everything. Just writing the test cases took about two days.",
          role: "I managed the QA team, and for a while also the UX team while the PM was away. To speed up testing, I set up a Claude project loaded with the SOW and project context; for each Jira user story, it generated test cases from the acceptance criteria and child stories. I was also client-facing: I ran the stand-ups with the client, maintained their Jira boards, and ran project demos, including in front of our CEO.",
          outcome: "Writing test cases went from about two days to about two hours, for a team of five QA engineers.",
          // note: the yellow "Highlight" box under the outcome
          note: {
            label: "Highlight · Where it began",
            text: "Working closely with our QA engineers, I realised I was more interested in how a product is built, and where its flaws come from, than in just testing it. That's where my interest in product management began."
          },
          chips: [
            { v: "2 days → 2 hrs", l: "test case creation" },
            { v: "5", l: "QA engineers" }
          ],
          skills: ["AI-assisted testing", "Team leadership", "Client management", "Jira", "Product demos"]
        },
        {
          kind: "done",
          label: "Q-Sight Lift & Shift · Completed",
          title: "Stepping in for the production cutover",
          situation: "Midway through the move from Azure to Google Cloud, the project manager resigned, with the production cutover still ahead.",
          role: "I took over cutover readiness. I made sure staging was ready and signed off, created the cutover charter, and scheduled people so the right resources were available at the right time, with buffer built in. I kept the client informed throughout, got their sign-off, and led the cutover call.",
          outcome: "The cutover finished on time, with zero P0/P1 incidents.",
          chips: [
            { v: "0", l: "P0/P1 incidents" },
            { v: "1-day", l: "cutover" },
            { v: "15+", l: "people, incl. the client" }
          ],
          skills: ["Release planning", "Resource planning", "Risk management", "Stakeholder coordination", "Crisis management"]
        }
      ],
      role: "Project manager: QA and client lead, then cutover lead",
      team: ["QA (5)", "UX", "Engineering", "DevOps", "Client"],
      client: { name: "Q-Sight" },
      topSkills: ["Stakeholder management", "Risk management", "Release planning", "AI-assisted testing", "Team leadership"]
    }
  },
  {
    id: "news-corp-hce-it",
    name: "News Corp & HCE-IT",
    subtitle: "An AI pilot for remediating vulnerabilities · UX for HCE-IT",
    dates: "May – Aug 2025",
    tint: "mint",
    summary: "Led discovery and the client side on an AI pilot, and led the UX and QA teams on HCE-IT.",
    metrics: [
      { v: "1", l: "AI pilot delivered" },
      { v: "5 + 2", l: "UX designers + QA engineers led" }
    ],
    tag: "Client projects",
    audio: "audio/news-corp-hce-it.mp3",
    story: {
      fullName: "An AI pilot for remediating vulnerabilities · UX for HCE-IT",
      lead: "Two client projects: an AI pilot at News Corp for remediating code vulnerabilities, where I assisted, led the discovery sessions and handled the client side, and HCE-IT for HarperCollins, where I led the UX and QA teams.",
      kpis: [
        { v: "2", l: "client projects" },
        { v: "1", l: "AI pilot" },
        { v: "5", l: "UX designers led" },
        { v: "2", l: "QA engineers led" }
      ],
      timeline: [
        {
          kind: "done",
          label: "News Corp · Completed",
          title: "Shaping an AI pilot from discovery",
          situation: "News Corp already had a tool that detected security vulnerabilities in pull requests, but fixing them was manual. The pilot was to add AI agents that remediate those vulnerabilities.",
          role: "I joined midway through discovery and assisted on the project. I led the discovery sessions with the client to pin down the exact problem statement: what they needed, and how the UI should look. I broke that down into the backlog and ran backlog grooming. I also handled the client side: running demos, gathering their feedback, taking it to the team, and making sure every piece of feedback was built in.",
          outcome: "The pilot was delivered, with each round of client feedback built in.",
          note: {
            label: "Highlight · Seeing a product take shape",
            text: "Assisting on this project showed me how a product goes from discovery to build. It was the first time I experienced shaping a product from the discovery stage, not just delivering one."
          },
          chips: [{ v: "1", l: "AI pilot delivered" }],
          skills: ["Product discovery", "Backlog grooming", "Client management", "Product demos", "Feedback management"]
        },
        {
          kind: "done",
          label: "HCE-IT · Completed",
          title: "Keeping UX on plan",
          situation: "HarperCollins' HCE-IT project had a UX plan that needed to be delivered on track, alongside testing of the application.",
          role: "I led a 5-person UX team to keep the UX work on plan, and a 2-person QA team to test the application.",
          outcome: "The UX work stayed on plan and the design deliverables stayed on track.",
          chips: [
            { v: "5", l: "UX designers" },
            { v: "2", l: "QA engineers" }
          ],
          skills: ["UX planning", "Team leadership", "Delivery management", "QA coordination"]
        }
      ],
      role: "Assisted on News Corp (discovery and client side); led UX and QA on HCE-IT",
      team: ["Engineering", "UX (5)", "QA (2)", "Client"],
      client: { name: "News Corp · HarperCollins" },
      topSkills: ["Product discovery", "Product demos", "Client management", "Backlog grooming", "Team leadership"]
    }
  }
];

// ---------------------------------------------------------
// "Right now" section: the two front cards.
// The Georgia DOT card flips to the Georgia DOT story above (same as in The work).
// The side-build card flips to the SIDE_BUILD page below.
// ---------------------------------------------------------
window.RIGHT_NOW = {
  projectId: "georgia-dot",
  tag: "Techolution",
  since: "Since Nov 2026",
  // wrap a word in <span class="hl">…</span> to give it the yellow highlight
  titleHTML: 'Speed-zone permitting system, <span class="hl">Georgia</span>',
  skills: ["0 → 1 product building", "Turning ambiguity into clarity", "Product discovery", "Prioritisation"],
  highlight: "0 → 1 product building",
  kpis: [
    { v: "578", l: "critical security issues resolved" },
    { v: "~78%", l: "cloud cost cut" },
    { v: "10", l: "people on the team" }
  ]
};

// Side build: move a stage forward by changing its status ("done", "now" or "next").
// Leave a post url as "" until the LinkedIn post is live; the link then shows "coming soon".
window.SIDE_BUILD = {
  name: "Prompt Migration & Stabilisation",
  tag: "Side build",
  dates: "2026 – now",
  tint: "yellow",
  inProgress: true,
  audioNote: "1-minute voice note on why I'm building it",
  cardLine: "Building it end to end, from discovery to launch.",
  lead: "A tool that helps AI engineers move their prompts to a new LLM version. It shows which part of the prompt stopped working on the new model.",
  audio: "audio/prompt-migration.mp3",
  stages: [
    {
      short: "Discovery", name: "Discovery", status: "done",
      text: "Framed the problem: a prompt that works on one model can behave very differently on another, turning a simple model upgrade into days of debugging, prompt iterations and QA cycles.",
      skills: ["Problem framing"],
      post: "https://lnkd.in/p/diS4TFsY"
    },
    {
      short: "Research", name: "User interviews & market research", status: "done",
      text: "Talked to engineers and reviewed the tools on the market. Found that getting a migrated prompt stable takes about a week. Tools can already compare models and spot regressions, but none show which part of the prompt stopped working on the new model, and why.",
      chips: [{ v: "~1 wk", l: "to stabilise a prompt today" }],
      skills: ["User research"],
      post: "https://lnkd.in/p/dUx4jM4W"
    },
    {
      short: "Solutioning", name: "Solutioning", status: "done",
      text: "Wrote the PRD and designed the architecture. Scoped one loop for the MVP (baseline, compare, diagnose, suggest, re-validate), and finished architecture.",
      skills: ["Scoping an MVP", "Technical fluency"],
      post: ""
    },
    {
      short: "UX design", name: "UX design", status: "now",
      text: "Designing the screens for the end to end solution from importing a prompt to the final report.",
      skills: ["UX design"]
    },
    { short: "Build", name: "Build the solution", status: "next" },
    { short: "Launch", name: "Launch", status: "next" }
  ],
  skills: ["Problem framing", "User research", "Scoping an MVP", "Technical fluency", "UX design"],
  highlight: "Problem framing",
  // "stages done" is counted from the stages above
  numbers: [{ v: "~1 wk", l: "to stabilise a migrated prompt today" }],
  posts: [
    { title: "Discovery", text: "Why model migration needs prompt stabilisation", url: "https://lnkd.in/p/diS4TFsY" },
    { title: "Research", text: "What I learned from interviews and the market", url: "https://lnkd.in/p/dUx4jM4W" },
    { title: "Solutioning", text: "Coming soon", url: "" }
  ]
};

// ---------------------------------------------------------
// "My projects" section: Smart Waste Collection System (college).
// Card front + flipped page. All stages are "done", so the card
// shows `doneLabel` under the stage bar instead of "Now: …".
// ---------------------------------------------------------
window.SMART_WASTE = {
  name: "Smart Waste Collection System",
  tag: "College · team lead",
  dates: "2023",
  metaLine: "2023 · KIT, Kolhapur",
  tint: "mint",
  inProgress: false,
  cardLine: "From a problem on the streets to a national win.",
  doneLabel: "All stages done · 1st place, Anveshan 2023",
  lead: "Kolhapur's garbage trucks ran without fixed, optimised routes. I led a team of four to understand the problem on the ground, collect real route data and optimise the routes with Dijkstra's algorithm, and we won 1st place at Anveshan 2023.",
  audio: "audio/smart-waste.mp3",
  audioNote: "1-minute voice note on the project",
  // short = name on the card's stage bar; name = on the page
  stages: [
    {
      short: "Discovery", name: "Discovery", status: "done",
      title: "Finding the real problem",
      did: "My team of four started by pinning down the problem statement: garbage trucks were running without fixed, optimised routes, burning fuel and time on every round.",
      skills: ["Problem framing", "Team leadership"]
    },
    {
      short: "Field research", name: "Field research", status: "done",
      title: "Seeing how it really works",
      did: "We visited the municipal corporation to understand how the collection system works. One of my teammates travelled with the garbage collectors on their rounds to see the routes first-hand.",
      skills: ["Field research", "Stakeholder interviews"]
    },
    {
      short: "Data", name: "Data collection", status: "done",
      title: "Collecting real route data",
      did: "We collected real data from two trucks: where each truck went, in what order and at what time.",
      chips: [{ v: "2", l: "trucks tracked" }],
      skills: ["Data collection", "User research"]
    },
    {
      short: "Solutioning", name: "Solutioning", status: "done",
      title: "Optimising the routes",
      didLabel: "What I did",
      did: "I applied Dijkstra's algorithm to the route data to find the shortest path from one collection point to the next, then projected it across Kolhapur's fleet of 169 trucks across 81 wards.",
      outcome: "Each truck saves about 5 km and 30 minutes per round, carrying the same load, projected to save the corporation about ₹22 lakh a year in fuel.",
      chips: [
        { v: "~5 km", l: "saved per truck, per round" },
        { v: "~30 min", l: "saved per round" },
        { v: "~₹22 L", l: "projected fuel savings a year" },
        { v: "169", l: "trucks · 81 wards" }
      ],
      skills: ["Algorithms", "Problem solving", "Data analysis"]
    },
    {
      short: "Presenting", name: "Presenting", status: "done",
      title: "Taking it to the judges",
      did: "We presented the project at Anveshan 2023, a national-level innovation competition at the Nehru Science Centre in Mumbai, and won.",
      outcome: "1st place nationally. We were invited to present to the Kolhapur and Mumbai municipal corporations, and pursued a patent filing.",
      chips: [{ v: "1st", l: "place, Anveshan 2023" }],
      skills: ["Presenting", "Storytelling", "Stakeholder communication"]
    }
  ],
  skills: ["Team leadership", "Problem framing", "Field research", "Algorithms", "Presenting"],
  highlight: "Team leadership",
  // the two numbers on the card front
  cardNumbers: [
    { v: "~₹22 L", l: "projected fuel savings a year" },
    { v: "1st", l: "place, Anveshan 2023" }
  ],
  // "The numbers" box on the page
  numbers: [
    { v: "~₹22 L", l: "projected fuel savings a year" },
    { v: "~5 km", l: "saved per truck, per round" },
    { v: "169", l: "trucks across 81 wards" },
    { v: "1st", l: "place, Anveshan 2023" }
  ],
  role: "Team lead of four, from discovery to presenting the solution",
  recognition: [
    "1st place, Anveshan 2023 (national level), Nehru Science Centre, Mumbai",
    "Invited to present to the Kolhapur and Mumbai municipal corporations",
    "Patent filing pursued"
  ]
};

// ---------------------------------------------------------
// "Case studies" section: the cards and their flipped pages.
// linkedin: paste the post URL when it's live; until then the
// LinkedIn links show "coming soon". page: null = no page yet.
// Step parts are labelled paragraphs: { k: "What I found", v: "…" }
// ---------------------------------------------------------
window.CASE_STUDIES = [
  {
    id: "duolingo",
    name: "Duolingo",
    letter: "D",
    tint: "mint",
    tag: "Product case study",
    summary: "Why goal-driven learners finish lessons but can't hold a conversation: two AI-powered fixes and a sized business case.",
    linkedin: "https://lnkd.in/p/dzG3Pb2h",
    page: {
      meta: "Self-initiated",
      lead: "Duolingo is brilliant at building habits, but its goal-oriented learners often finish lessons without being able to hold a conversation. I dug into why, proposed two AI-powered fixes and sized the opportunity.",
      audio: "audio/duolingo.mp3",
      audioNote: "1-minute voice note on the case study",
      stageLine: "From product research to a business case",
      stages: ["Product research", "User segmentation", "The problem", "Solutions", "Opportunity sizing", "Enhancements"],
      steps: [
        {
          label: "Step 1 · Product research",
          title: "What makes Duolingo work",
          parts: [{ k: "What I found", v: "Duolingo is a gamified language-learning platform built on bite-sized lessons, points and daily streaks. Its mission is to develop the best education in the world and make it universally available. It works because of gamification, habit formation, free access and a mobile-first experience, and it runs on a freemium model: Super and Max subscriptions, ads, the Duolingo English Test and in-app purchases." }],
          chips: [
            { v: "135M", l: "monthly active users" },
            { v: "12.5M", l: "paid users" },
            { v: "122.5M", l: "free users" }
          ],
          skills: ["Product analysis", "Business model analysis"]
        },
        {
          label: "Step 2 · User segmentation",
          title: "Who uses it, and why",
          parts: [{ k: "What I found", v: "I split the user base by motivation: learners, tourists and hobby or cultural learners. About 74.3M of them learn with a specific goal in mind, such as education, career growth, travel or relocation." }],
          chips: [
            { v: "47.3M", l: "learners" },
            { v: "27.0M", l: "tourists" },
            { v: "60.7M", l: "hobby / cultural" },
            { v: "74.3M", l: "goal-oriented users" }
          ],
          skills: ["User segmentation", "Market sizing"]
        },
        {
          label: "Step 3 · The problem",
          title: "Habits over mastery",
          parts: [
            { k: "The problem", v: "The experience prioritises habit formation over language mastery, so goal-oriented learners struggle with conversational fluency and intermediate learners are at risk of leaving." },
            { k: "Root causes", v: "Repetitive lesson formats, little real conversation practice, and a gap between completing lessons and communicating confidently." },
            { k: "Business impact", v: "About 74.3M goal-oriented users are affected, about 122.5M free users have little reason to upgrade without clear learning outcomes, and users are more likely to switch to other apps for fluency and grammar." }
          ],
          skills: ["Root-cause analysis", "Problem framing"]
        },
        {
          label: "Step 4 · Solution 1",
          title: "Post-lesson AI scenario practice",
          parts: [
            { k: "The idea", v: "After each lesson, users unlock a short AI-powered conversation built on what they just learned. Instead of moving straight to the next lesson, they apply the vocabulary, grammar and sentence structures in a realistic scenario." },
            { k: "Why it works", v: "Concepts are applied while they're still fresh, they stick better through use, and users build confidence in a safe space before real-world conversations." }
          ],
          skills: ["Solution design", "AI product thinking"]
        },
        {
          label: "Step 5 · Solution 2",
          title: "Smart mistake review and grammar feedback",
          parts: [
            { k: "The idea", v: "Instead of repeating a wrong question, Duolingo explains the mistake: the grammar rule, the sentence structure and the right usage in context. It then shows the correct answer and generates a new practice question on the same concept in a different scenario." },
            { k: "Why it works", v: "Users understand the language instead of memorising answers, grammar sticks better, and learning becomes personalised." }
          ],
          skills: ["Solution design", "Personalisation"]
        },
        {
          label: "Step 6 · Opportunity sizing",
          title: "Business impact and ROI",
          parts: [{ k: "What I estimated", v: "Of 135M monthly users, about 74.3M are goal-oriented. If about half of them (~37M) move beyond beginner level, 30–40% of those (~11–15M) may disengage before reaching fluency. If 1% of the at-risk users we retain convert to Super or Max, that's about 150K new subscribers." }],
          chips: [
            { v: "37M", l: "intermediate learners" },
            { v: "11–15M", l: "at risk of leaving" },
            { v: "~150K", l: "new subscribers" },
            { v: "$12.75M", l: "revenue opportunity a year" }
          ],
          skills: ["Opportunity sizing", "Business case"]
        },
        {
          label: "Step 7 · Good-to-have",
          title: "Two extra enhancements",
          parts: [
            { k: "Learn-to-earn hearts", v: "Free users win back hearts by finishing a short personalised practice on concepts they struggled with, instead of waiting or watching ads. It turns frustration into learning." },
            { k: "Custom AI scenarios for Max", v: "Move basic lesson-based conversation practice to all users, and reposition Duolingo Max around custom AI scenarios that users generate from their own prompt, which sets it apart from free AI tools." }
          ],
          skills: ["Feature prioritisation", "Monetisation strategy"]
        }
      ],
      numbersTitle: "The numbers (my estimates)",
      numbers: [
        { v: "74.3M", l: "goal-oriented learners" },
        { v: "11–15M", l: "intermediate learners at risk" },
        { v: "~150K", l: "potential new subscribers" },
        { v: "$12.75M", l: "annual revenue opportunity" }
      ],
      role: "Self-initiated case study: product research, problem framing, solution design and the business case",
      skills: ["Product analysis", "User segmentation", "Root-cause analysis", "Solution design", "Opportunity sizing", "Metrics definition"],
      metrics: [
        { k: "User", v: "intermediate learner retention, conversation completion rate, grammar accuracy, weekly active users" },
        { k: "Business", v: "premium conversion, subscriber growth, session length, 90-day retention" }
      ],
      sourceNote: "Figures are estimates based on Duolingo reports and public learner-motivation data."
    }
  },
  {
    id: "google-maps",
    name: "Google Maps",
    letter: "M",
    tint: "yellow",
    tag: "Feature concept",
    summary: "What if Maps understood why you're travelling? A \"Trip Purpose\" layer that shapes the route around the journey you want.",
    linkedin: "https://lnkd.in/p/d8yrsa7n",
    page: {
      title: "Google Maps: Trip Purpose",
      tint: "mint", // page colour (the card stays yellow)
      meta: "Self-initiated",
      lead: "Google Maps is great at finding the fastest way there, but \"best\" depends on why you're travelling. I explored a Trip Purpose feature that asks what you want from the journey and shapes the route around it.",
      audio: "audio/google-maps.mp3",
      audioNote: "1-minute voice note on the case study",
      linkLabel: "Read the full post",
      linkSub: "The original post on LinkedIn",
      sideLinkLabel: "See the full post",
      stageLine: "From a problem to a feature concept",
      stages: ["The problem", "The missing layer", "The solution", "Designing each purpose", "Why it matters", "Asking users"],
      steps: [
        {
          label: "Step 1 · The problem",
          title: "\"Best\" depends on intent",
          parts: [
            { k: "The problem", v: "Google Maps is exceptionally good at answering one question: what's the fastest or best way to get there? But \"best\" depends on why you're going." },
            { k: "Example", v: "Two people travel from Pune to Lonavala. One is going to work and wants the fastest route. The other is going for a weekend ride and wants enjoyable roads, scenic stretches and good places to stop. They enter the same destination but want different journeys." }
          ],
          skills: ["Problem framing", "User empathy"]
        },
        {
          label: "Step 2 · The missing layer",
          title: "Users do the work themselves",
          parts: [{ k: "What I found", v: "Today, users work this out by hand. They add stops, explore alternative routes, check places along the way and make the trade-offs themselves. The missing layer is intent." }],
          skills: ["User research", "Jobs to be done"]
        },
        {
          label: "Step 3 · The solution",
          title: "Introducing \"Trip Purpose\"",
          parts: [
            { k: "The idea", v: "Maps asks \"What's the purpose of your trip?\" as well as \"Where do you want to go?\" The user picks one, and Maps handles the complexity." },
            { k: "Commute", v: "get there as quickly as possible." },
            { k: "Scenic Drive", v: "enjoy beautiful roads and views." },
            { k: "Weekend Ride", v: "find enjoyable roads for your ride." },
            { k: "Road Trip", v: "plan the journey, stops and breaks." },
            { k: "Sightseeing", v: "explore attractions and landmarks." }
          ],
          skills: ["Solution design", "Feature definition"]
        },
        {
          label: "Step 4 · Designing each purpose",
          title: "One destination, different journeys",
          parts: [
            { k: "Commute", v: "the fastest route with live traffic and alternatives, plus a \"Save this commute\" toggle for quick access later." },
            { k: "Scenic Drive", v: "asks how much extra time you'll spend (+15, +30 or +60 min, or no limit), then suggests the most scenic route with stops worth adding." },
            { k: "Weekend Ride", v: "recommends a route built for riding, with winding roads, scenic stretches and a good place to stop." },
            { k: "Sightseeing", v: "asks what you want to explore (popular attractions, historical places, nature, food) and builds the route around those spots." }
          ],
          skills: ["UX thinking", "Prototyping"]
        },
        {
          label: "Step 5 · Why it matters at scale",
          title: "More value from every journey",
          parts: [{ k: "Why it matters", v: "The opportunity isn't just better routing. It's adding value to every single Maps journey. Google Maps has 2B+ monthly users, gave 1 trillion km of directions in 2024, and in India alone gives roughly 2.5 billion km of directions every day." }],
          chips: [
            { v: "2B+", l: "monthly users" },
            { v: "1T km", l: "directions in 2024" },
            { v: "~2.5B km", l: "a day in India" }
          ],
          skills: ["Opportunity sizing", "Product strategy"]
        },
        {
          label: "Step 6 · Asking users",
          title: "Which one would you use?",
          parts: [{ k: "What I asked", v: "I put the question to my LinkedIn network: if Maps gave you a Trip Purpose option today, which would you use most: Commute, Scenic Drive, Weekend Ride, Road Trip or Sightseeing?" }],
          skills: ["User validation", "Community engagement"]
        }
      ],
      numbersTitle: "The numbers",
      numbers: [
        { v: "2B+", l: "monthly users" },
        { v: "1T km", l: "of directions in 2024" },
        { v: "~2.5B km", l: "of directions a day in India" },
        { v: "5", l: "trip purposes" }
      ],
      // Concept mockups: images live in assets/google-maps/
      mockups: [
        { title: "Purpose picker", src: "assets/google-maps/1-purpose-picker.webp" },
        { title: "All trip purposes", src: "assets/google-maps/2-trip-purpose-overview.webp" },
        { title: "Commute", src: "assets/google-maps/3-commute.webp" },
        { title: "Scenic Drive", src: "assets/google-maps/4-scenic-drive.webp" },
        { title: "Scenic Drive and Weekend Ride", src: "assets/google-maps/5-scenic-drive-and-weekend-ride.webp" },
        { title: "Sightseeing", src: "assets/google-maps/6-sightseeing.webp" }
      ],
      role: "Self-initiated feature concept: problem framing, solution design and UI mockups",
      skills: ["Problem framing", "User empathy", "Solution design", "UX thinking", "Prototyping", "Opportunity sizing"],
      sourceNote: "Mockups are concept designs I created for this case study."
    }
  }
];
