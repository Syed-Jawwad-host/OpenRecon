# Contributing to OpenRecon

Accountants and developers can both help test the matching rules. Start with the two fictional CSV files in this repository. No GitHub account is needed to run the demo.

## Try a five-minute check

1. Run the original sample. Expect 2 matches, 4 exceptions and a net difference of 200.05.
2. In a copy of statement.csv, change INV-102 from 300.00 to 300.05. Compare again. Expect 3 matches, 3 exceptions and a net difference of 200.00.
3. In a copy of ledger.csv, replace the two INV-104 rows with one INV-104 row for 300. Compare the two edited files. Expect 4 matches and 2 exceptions. The net difference stays at 200.00.

The last check illustrates why matching totals alone cannot confirm that a split payment belongs to one invoice.

## Report a problem

[Open an issue](https://github.com/Syed-Jawwad-host/OpenRecon/issues/new) and include the following information.

- Browser and version
- Steps to reproduce the behavior
- Small, invented CSV examples for A and B, including headers
- Expected and actual status, amounts and difference

Issues are public. Never attach real statements, screenshots of accounts, names, credentials or customer records. Recreate the problem with invented references and amounts. For a security concern, avoid posting sensitive details publicly.

## Propose a change

For a new matching rule, describe a fictional case where the rule should apply and one where it could create a false match. For a documentation change, explain which step was confusing.

1. Fork the repository and create a branch for one change.
2. For matching changes, include a regression test in test.js. Preserve offline processing and avoid external services.
3. Run **node test.js** with Node.js 20 or later. For interface changes, also try the sample in a browser and check the exported CSV.
4. Review the diff for private data. Open a pull request describing the change, the reason and the checks performed.

Contributions are licensed under the [MIT License](LICENSE).
