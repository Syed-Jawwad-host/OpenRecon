# OpenRecon

Compare two CSV exports on your own computer. OpenRecon pairs unique references, checks signed amounts to the cent, and separates exceptions from exact matches. It works offline without a server or package installation.

## Try it in a minute

1. Select **Code > Download ZIP** on GitHub and extract the folder.
2. Open **index.html** in a modern browser. Keep **recon.js** beside it.
3. Choose **ledger.csv** for A and **statement.csv** for B. Both are fictional.
4. Select **Reconcile files**. Use **Show exceptions only** to investigate, or **Export all results** to save the complete CSV.

The demo has **2 matched references**, **4 to review**, and a net difference of **200.05** (A minus B).

| Reference | Result | Explanation |
| --- | --- | --- |
| INV-101 | Matched | Both amounts are 1200.00 |
| INV-102 | Difference | The ledger exceeds the statement by 0.05 |
| INV-103 | Only A | 450.00 appears only in the ledger |
| INV-104 | Repeated | Two ledger rows total 300.00 against one statement row. Verify the split manually. |
| REF-105 | Matched | Both files show a refund of -60.00 |
| INV-106 | Only B | 250.00 appears only on the statement |

## Prepare your files

Use UTF-8, comma-separated CSV with unique column names. Extra columns are ignored. Map your bank transaction ID, vendor bill number or invoice number to a common Reference column.

~~~csv
Reference,Amount
INV-001,1350.25
REF-002,-90.00
~~~

Use a single currency, period and account per comparison. Align debit and credit signs before exporting. Use plain signed amounts with up to two decimal places and no thousands separators. Import references as text in spreadsheets to preserve leading zeros.

## How to read results

- Matching is case-sensitive after trimming outer whitespace. Each reference gets one result row.
- Repeated references on either side always require review. The report shows counts and totals per side. A blank amount means that reference is absent.
- Differences use integer minor units. An absent side counts as zero for arithmetic. A zero net difference can hide offsetting exceptions.
- This version does not infer partial payments, match by date or convert currencies. Check exceptions against source records before posting anything.

Files are read in browser memory. The app makes no network requests. Keep exported reports private. Use fictional examples when reporting issues.

## Development

Run **node test.js** from the extracted folder using Node.js 20 or later. No dependencies are required. Matching and CSV handling live in **recon.js**, with the browser interface in **index.html**.

## Help test OpenRecon

Try the [five-minute reconciliation check](CONTRIBUTING.md#try-a-five-minute-check) with fictional data. It shows how a split payment can change the number of matches without changing the net balance.

[Report a problem](https://github.com/Syed-Jawwad-host/OpenRecon/issues/new) or read the [contribution guide](CONTRIBUTING.md). Only share invented examples in public issues.

## License

[MIT License](LICENSE) - Copyright (c) 2026 Syed Jawwad.
