# Ledger Pair

Compare small ledger exports entirely in a browser. A pair of maps indexes case-sensitive references, flags repeated IDs before matching, and uses integer minor units to avoid rounding errors. It never combines currencies.

The sample returns one match and five exceptions. Correct INV-02 in the ledger to 230.20 and press Compare rows to see two matches. Filtering does not change totals.

Use plain comma or tab separated rows in the order reference, currency, amount. No headers, quoting or thousands separators. USD, EUR, CNY and GBP are supported. This demo never posts changes to a real ledger.

## Run locally

Download and unzip this repository, then open `index.html` with `core.js` beside it. No package installation or server is needed. Run `node --test test.mjs` with Node.js 22 or later to check the core behavior.

## Provenance

Independent portfolio demonstration developed with AI assistance. All sample records are fictional. No customer data, proprietary project files, trackers or external requests.
