# Smart City Ethics Simulator
### IS 201: Computer Ethics · Final Project · AY 2026–2027
**Group Null & Void · Scenario 05: Smart City Surveillance**

---

## What This Project Is

This is an interactive website that lets you explore the ethical consequences of deploying AI-powered surveillance cameras in a city. You play the role of a city decision-maker, choosing policies like how many cameras to install, whether to use facial recognition, and how long to store footage — then watching in real time how those choices affect public safety, citizen privacy, fairness, government accountability, and the environment.

The goal is not to find the "right" answer. It is to show that every policy decision involves trade-offs: a choice that improves public safety might also reduce privacy, or a fairer oversight process might slow down emergency response. The simulator makes those trade-offs visible.

---

## Why We Built This

This project was made as a final requirement for **IS 201: Computer Ethics** at our university. The assignment asked each group to pick a real-world technology scenario and build a rule-based simulator that models the ethical consequences of different decisions — covering equity, governance, sustainability, and other dimensions.

Our group chose **Scenario 05: Smart City Surveillance**, which is relevant in the Philippines and elsewhere as more local governments adopt AI cameras in public spaces. We grounded the simulator in real legal and ethical frameworks, including the Philippine Data Privacy Act (RA 10173) and the UNESCO Recommendation on the Ethics of Artificial Intelligence.

---

## How It Works

The simulator has **6 policy decisions** you can toggle, such as:
- How widely cameras are deployed (key transit hubs vs. every street corner)
- Whether facial recognition is turned on, and to what degree
- How long video footage is stored
- Whether police dispatch is automated or requires human review

Each decision shifts one or more of the **5 ethical indicators**, each scored from 0 to 100:
- Public Safety & Response Efficiency
- Citizen Privacy & Autonomy
- Equity & Non-Discrimination
- Accountability & Due Process
- Environmental & E-Waste Sustainability

The scores update automatically as you change decisions. Some combinations also trigger **interaction effects** — for example, pairing live facial recognition with fully automated police dispatch causes a bigger equity penalty than either policy would cause on its own.

Everything is rule-based and transparent. There is no hidden algorithm or AI generating scores — every shift in every indicator is explained by an explicit "if this, then that, because of this" rule that you can read on the "How the Model Works" page.

---

## Website Pages

| Page | What's on It |
|---|---|
| **Home** | Project overview, stakeholders affected, team info, and video presentation |
| **Simulator** | The interactive decision panel, live toy-city visualization, and consequence dashboard |
| **How the Model Works** | Full list of rules, variable interactions, assumptions, and limitations |
| **References & Contributions** | Sources used, declaration of AI tool use, and each member's specific contribution |

---

## Technical Notes (for anyone who wants to run or view the code)

- Built with plain HTML, CSS, and JavaScript — no frameworks, no installation required
- Open any `.html` file directly in a browser, or visit the GitHub Pages site: https://agentproxy.github.io/is201-smart-city-simulator/
- All simulation logic lives in `js/model-data.js` (the rules and data) and `js/engine.js` (the calculator and renderer)
- Hosted on GitHub Pages from this public repository: https://github.com/AgentProxy/is201-smart-city-simulator
