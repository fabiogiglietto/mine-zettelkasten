---
type: structure
slug: platform-data-access
topic: "Platform Data Access"
---

# Platform Data Access

## The argument in brief

Data access is not a neutral precondition of platform research. It shapes what can be asked, who can ask it, and how far the answers can be trusted. Across these papers the line of argument runs from the loss of open APIs, through the discovery that the data which remain are distorted in consequential ways, to a contested attempt to turn access into a legal right. The unresolved question is whether law can deliver *valid and independent* observation, or only *permitted* observation.

## From open APIs to conditional access

[[Freelon2018-ao]] named the "post-API age" when Facebook closed its Pages API, and advised researchers to learn scraping and weigh its legal and ethical risks. [[Bruns2019-nr]] gave the episode a sharper political reading. In that account, the "APIcalypse" used privacy to frustrate critical scrutiny, and schemes such as Social Science One were no adequate substitute. Later histories broadly agree that access is permanently contingent but periodise it differently: [[Freelon2024-sc]] across six platforms and several access regimes, [[Giglietto2026-855a54cb]] through Twitter/X's passage from "Wild West" to brief Golden Age to paywall. [[Bastos2026-qs]] adds that Twitter's openness was the exception, which explains its outsized place in the literature, and that what ended is *research* API access, since APIs themselves remain central to the web.

The consequences are beginning to show bibliometrically. [[Murtfeldt2025-wu]] report a 13% fall in Twitter-based publications in 2024. [[Yang2026-tq]] find that social-media research in leading social science journals has plateaued and declined, still concentrated on Twitter/X and Facebook and rarely multi-platform. Both link the downturn to access restrictions, though the timing supports that inference more than it isolates a cause.

The replacement arrangements sort researchers. [[Lukito2026-nb]] describe barriers of "price, proficiency, or permission" and a severe shortage of consumption data. [[Bruns2026-pn]] show that clean rooms such as the Meta Content Library (MCL) environments obstruct qualitative, longitudinal and cross-platform work. [[Cullen2026-cb]], studying CrowdTangle users, supply the general point: an API's design and governance mediate what researchers can see and conclude.

## Access does not guarantee validity

A second strand asks what is wrong with the data one does get. [[Allen2021-ai]] show that the 100-public-share threshold in Meta's URL Shares Dataset, more than its differential-privacy noise, inflates estimated fake-news consumption about fourfold relative to a representative web panel. [[Giglietto2022-b30e8b4e]] extend the problem over time: near-identical trends across 46 countries point to platform-wide ranking changes altering which URLs cross the threshold. This bears directly on [[Rossi2023-847d5a9f]], who use the same dataset for a European comparison and find rising shares of untrustworthy URLs in Germany and Italy but relatively stable shares of views. Their divergences and trends should be read with both threshold effects in mind.

Audits of official interfaces find similar trouble. [[Rieder2025-ju]] show that YouTube's search endpoint loses still-public videos as they age and returns inconsistent results to identical queries. [[Entrena-Serrano2025-gw]] find that TikTok's Research API omits public videos, advertisements and whole accounts without explanation. [[Zheng2026-bi]] respond by building random samples outside sanctioned APIs, giving researchers the denominators that keyword and popularity samples cannot.

Scraping is therefore necessary but no gold standard. [[Ulloa2024-jm]] find that at least a third of the news content participants saw could not be recovered by static server-side scraping, mainly because of paywalls and logins, with errors unevenly distributed across news categories. Read alongside Freelon's 2018 advice and AI Forensics' defence of scraping, this suggests that each collection route needs validating against another, ideally against what users actually encountered. [[Peters2026-mo]] show that data quality is itself politically contested: academics and NGOs pushed it into the DSA's Delegated Regulation, while Meta turned quality concerns into an argument against the value of access.

## Observing a moving system

[[Rieder2020-sl35]] argue that disclosure cannot open a single "black box" and propose *observability*: continuous, collaborative observation of changing systems. Several studies show what this can yield. [[McNally2025-dn]] detect lagged effects of Facebook ranking changes on engagement with Guardian news. [[Giglietto2025-1765bb4f]] use the MCL to trace a sharp fall and partial recovery in Italian politicians' reach under Meta's political-content policy, with a rollout that appears to precede the announced one. That matters because [[Gillespie2022-jx]] warns that demotion is largely invisible to transparency mechanisms and may be nearly unmeasurable without a baseline. Longitudinal breakpoints offer a partial answer. [[Rogers2026-zz]] add that the choice of metric is political too: foregrounding reach over engagement changes who appears to perform well.

Other work assembles partial windows. [[Jurg2025-ur]] combine scraping and API data to audit YouTube's authority labels and removals. [[Tonneau2025-bv]] use DSA transparency disclosures to expose language disparities in moderator allocation, while noting that missing content volumes limit assessment. [[Yang2025-iv]] and [[Righetti2025-sl2a]] develop coordination detection, the latter deliberately platform-independent. [[Iannelli2018-ebd918b7]] recruit survey respondents through Facebook ads, with efficient results but inconclusive evidence that interest targeting reached the intended population. [[Allen2025-ot]] highlight browser-based feed reranking as a way to run causal experiments without platform cooperation. [[Schulte2026-df]] argue that such efforts must become reusable multi-platform infrastructure if they are to accumulate.

## Article 40: right, remedy, or new gate?

[[Ohme2026-nv]] present DSA Article 40 as a turning point, with distinct routes to public and non-public data. [[Philipp2026-tl]] see a "regulated data access age" for election research, though one in which platforms keep substantial control. [[de-Vreese2026-zx]] read platform resistance as a sign that regulation is beginning to bite and urge persistence. [[Pierri2026-ib]] stress the obstacles: misaligned incentives, resource asymmetries and a funding-access circularity.

The more sceptical contributions question the frame as well as its implementation. [[Annabell2026-ev]] show that the undefined term "data" lets platforms narrow it to predefined, quantified datasets. [[Bechmann2026-dr]] argues that trace data limited to systemic risks cannot capture motivations, offline consequences or infrastructural power. The EU-bound purpose limitation also leaves much of the world outside. [[Giglietto2025-ed60bc90]] (Terenzi and Giglietto) surveys APIs and tools in this period, but only its title and metadata were available for this note.

## Independence, risk and the next enclosure

Access also raises the question of who shapes the science. [[Bak-Coleman2025-pm]] catalogue routes of industry influence, and [[Bak-Coleman2026-mk]] find disclosable ties in about half of high-profile social-media papers, mostly undisclosed. [[Heiss2026-qv]] argue that preregistration cannot offset platform control over data and questions. [[Matias2026-xi]] call for public funding and mandated access as structural remedies. For those working without permission, [[Park2026-tr]] document legal threats and chilling effects in computer science, including social computing. Platform independence is thus technically possible in places but unequally safe.

[[Tornberg2026-im]] suggest these struggles are moving into generative AI, where research increasingly becomes a rented service built on opaque, nondeterministic systems. [[Pierri2026-ib]] likewise identify LLMs as a regulatory blind spot.

## Open questions

- How can researchers validate official data when the independent benchmark is itself incomplete or legally risky?
- Which findings reflect user behaviour, and which reflect thresholds, ranking changes or retrieval rules?
- Can mandated access support replication when data are non-shareable or periodically deleted?
- What protects researchers outside the EU, outside well-resourced institutions, or outside quantitative methods?
