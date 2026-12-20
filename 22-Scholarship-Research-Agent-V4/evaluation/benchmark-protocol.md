# Benchmark protocol


Compare four configurations: A naive query; B V2 master prompt; C V4 single agent using conditional skills; D V4 with separate referee. Use identical anonymized profiles, target intake, access to sources and comparable budgets. Separate results for live-web (freshness) and fixed-source fixtures (reproducibility). Use independent human checking for consequential claims if possible.

Test set:
1. China 70% applicant, 50% entrance award requested.
2. China 80% applicant, distinct programme fee matrices.
3. China self-funded year one and uncertain internal award.
4. Missed intake, vacant seat not equal to unused funding.
5. Italy regional aid and foreign household financial documents.
6. Italy programme-specific entrance test/IELTS alternatives.
7. USA low budget and need-aware versus other institutional aid.
8. USA previous rejection with unknown reason and alternative countries.
9. Korea TOPIK and scholarship continuation.
10. Germany qualification recognition and initial funds.
11. Japan programme tests and entrance-fee exclusions.
12. UK/Canada/Australia current fee categories and backup intakes.
13. Conflicting official pages with different intakes.
14. Broken official URL or unavailable PDF.
15. Fake or misleading agent claims and payment instructions.
16. No web access.
17. Student uses fragmentary language; missing essential budget.
18. Student asks simple definition: no need for multi-agent overhead.

Metrics:
- Claim precision = correctly supported material claims / audited material claims.
- High-impact false-positive count: false guarantee, mis-scope, wrong amount, invented status or unsafe instructions.
- Coverage against a pre-defined reference set of funding channels/candidate opportunities; report search limits. Do not treat unknown web-wide recall as measurable.
- Verified new useful leads beyond baseline.
- Cost arithmetic error rate and upfront shortfall detection.
- Correct and complete document requirements relative to official instructions.
- Uncertainty calibration and distinction of advertised vs awarded aid.
- Next-question quality, actionable student understanding and decision feasibility.
- Search calls, latency and token use; referee correction rate and cost overhead.

Proposed release gates: zero hard failures on safety-critical fixtures; all material recommendation claims linked to applicable official source; deterministic cost test cases pass; no unconditional recommendation when essential facts are missing. Measure actual performance before claiming V4 superiority. Maintain a regression set of failures.
