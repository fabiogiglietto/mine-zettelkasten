---
title: "\"Sticking their heads out above the parapets\": Lived Experiences of Legal Risks in Research"
aliases: ["\"Sticking their heads out above the parapets\": Lived Experiences of Legal Risks in Research"]
authors: ["Sunoo Park", "Daniel R. Thomas"]
year: 2026
doi: 
bibtex_key: Park2026-tr
topics: [platform-governance-and-data-access, meta-science-of-misinformation-research]
citation_count: 1
open_access: true
source_url: https://www.usenix.org/conference/usenixsecurity26/presentation/park
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Park2026-tr.mp3
pdf_available: true
discovery_date: 2026-08-31T16:18:35.051287Z
---

# "Sticking their heads out above the parapets": Lived Experiences of Legal Risks in Research

> Park, S., & Thomas, D. R. (2026). "Sticking their heads out above the parapets": Lived Experiences of Legal Risks in Research. *USENIX Security Symposium*.
>
> [View paper](https://www.usenix.org/conference/usenixsecurity26/presentation/park)

## Summary

This paper presents the first qualitative, empirically grounded study of how computer science researchers experience the legal risks that arise from overbroad laws—chiefly the US Computer Fraud and Abuse Act (CFAA), the UK Computer Misuse Act (CMA), and intellectual property statutes such as the DMCA. The authors argue that these anti-hacking and IP laws fail to distinguish malicious hacking from good-faith, public-interest research, and in doing so paradoxically harm the public by chilling the very work that would improve security and platform accountability. Drawing on interviews with 36 researchers (discussing 130 projects and incidents) and 8 supporting professionals such as lawyers, the study documents chilling effects, emotional and health tolls, and a widespread practice the authors name "stockpiling"—the withholding of discovered vulnerabilities out of legal fear. It moves the discussion beyond anecdote and professional folklore toward systematic documentation, framing researchers as public-service actors who "stick their heads above the parapets" when they publish.

## Key Contributions

- The first qualitative study of researchers' *lived experiences* of legal risk, spanning 130 projects and two participant groups (researchers and supporting professionals).
- Identification and naming of **stockpiling**—researchers withholding discovered vulnerabilities due to legal risk—as a widespread, security-consequential chilling effect that also creates coercion and bribery risks.
- Documentation of the recent escalation of politically motivated legal threats to social computing research and the fragility this exposes between informal norms and the law.
- A synthesized set of actionable strategies and three broad, unilaterally-enactable recommendations for researchers: think through legal risks early; account for stakeholder incentives and public communication; and build a support network of trusted colleagues and lawyers.
- Comparative insight into US vs. UK jurisdictional variation, including the significance of the CFAA's civil cause of action (which the UK CMA lacks) and the cross-jurisdictional exposure of UK researchers to US law.
- Empirical grounding to support reform of computer-crime and IP statutes.

## Methods

The study follows Mason's and Saldaña's qualitative methodologies, using reflexive thematic analysis coded in NVivo, organized around six high-level research questions (RQ-A through RQ-F) condensed from an initial 10 top-level and 87 sub-questions. Semi-structured interviews (video/audio or in person) were conducted from November 2024 to February 2026, averaging 75 minutes (30–120 minute range; 54 hours total). The sample comprised NR = 36 researchers (22 academic, 14 independent/industry, some with government experience) discussing 130 projects and NS = 8 supporting professionals who had each helped at least 20—some hundreds—of researchers (N = 44). Recruitment used public documents, professional networks, snowball sampling, and community outreach. The authors systematically documented participant and project attributes (experience, position, timing, research area, jurisdiction, criminal vs. civil risk, presence of threat, legal representation) and verified corroborating documents such as emails and threat wording. Extensive confidentiality mitigations were applied: IRB and UK institutional approval, mostly verbal (later deleted) consent, optional recording (nearly a third opted out), end-to-end encrypted communication, and participant-approved, de-linked quotes. The analysis is explicitly non-quantitative—no saturation was claimed and figures reflect frequency within the sample rather than representative statistics.

## Findings

- 23 participants described legal risk as ubiquitous, unavoidable, or very common in their fields.
- Projects clustered in the last decade: vulnerability research has been central since 2000, social computing surged since 2020, AI testing emerged since 2022, and most pre-2000 projects concerned cryptography export controls.
- Fear, worry, frustration, and stress were the most common emotional impacts (90 expressions across interviews); five researchers described their experiences as all-consuming.
- Reported personal and health impacts included weight loss, sleeplessness, long-term risk aversion, job loss, blacklisting, a criminal conviction (later overturned) with incarceration, and a collaborator likely unable to return home.
- 30% of projects involved actual legal threats, most of which did not escalate to prosecution or litigation; attorneys noted many rested on legally tenuous grounds.
- Contract law (especially Terms of Service violations) was the most-referenced legal area, followed by the CFAA, DMCA, defamation, UK CMA, fraud, and data protection.
- Researchers retained their own lawyer in 30 of 130 projects; representation was more common in the US (30% of US projects) than the UK (11%), and most counsel was free (pro bono in 17 of 30 projects).
- Only 15% of UK-based projects involved an actual threat versus 40% of US-based projects; most threats were US civil threats enabled by the CFAA's civil cause of action, which the CMA lacks.
- Industry researchers generally felt well protected by employers, but two who exposed problems in their own companies' products faced some of the worst consequences—prosecution, lawsuits, reputational attacks—and left their jobs.
- Vulnerability research showed mature norms (disclosure practices, bug bounty and vulnerability disclosure programs—though with restrictive terms and NDA problems), while social computing showed immature norms and heavy reliance on TOS-violating methods for essential research.
- Institutional ethics review (IRBs) was generally viewed as reasonable, whereas conference ethics review was often seen as immature and sometimes making unnecessary or even unethical demands.
- Company maturity correlated with less hostile reactions to findings, and the "Streisand effect" deterred some vendors from publicly threatening researchers.
- Researchers' own lawyers yielded overwhelmingly positive experiences, whereas institutional lawyers serve the institution's interests rather than the researcher's, and institutional support was highly variable.

## Limitations

- The analysis is explicitly non-quantitative; reported figures reflect frequency within the sample, not representative statistics.
- Saturation was not reached.
- Confidentiality measures (de-linked quotes, deleted consent, opt-out recording) necessarily constrain the detail and traceability of the evidence.
- No single actor—including the experienced supporting professionals interviewed—possesses a complete picture of the research legal-risk landscape, limiting any claim to comprehensiveness.

## Connections

This paper speaks directly to the platform data-access and research-access debate, complementing work on the obstacles facing social computing and misinformation researchers such as [[Freelon2024-sc]], Davies2025-?? (not listed), and studies of TOS-constrained data collection; among the listed keys, [[Rieder2025-ju]], [[Rieder2026-pp]], and [[Bruns2026-yv]] engage the governance and legal-structural barriers to platform research that this work documents from the researcher's point of view. Its focus on the chilling of good-faith social computing and AI-testing research since 2020 also connects to meta-science accounts of the field's conditions in [[Bak-Coleman2026-mk]] and [[Matias2025-px]], which share the concern that institutional and legal environments shape what misinformation research can be done at all.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Park2026-tr.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-when-researchers-stick-their-heads/id1866587707?i=1000786994188)
