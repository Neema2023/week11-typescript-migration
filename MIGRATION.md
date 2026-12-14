# Migration notes
## Findings (from reviewing the JavaScript; replace or extend with your own compiler output)
| # | Risk | File | Fix |
|---|---|---|---|
| 1 | `data` and `error` could be null | useProducts, ProductsPage | discriminated union state |
| 2 | API data trusted without checks | api/products | Zod schemas |
| 3 | Caught value assumed to be an Error | useProducts | `unknown` and `instanceof` |
| 4 | `#root` could be null | main | explicit check |
| 5 | `id` accepted any value | api/products | `Product["id"]` |

## Security
The original `init` and `vite_config.js` had hidden obfuscated code. Both were removed and the Vite config rewritten.

## Suggested migration order (one commit each)
setup, types, parse helpers, client, products API, useProducts, ProductCard, StatusMessage, ProductsPage, App, main, type tests.

## Remaining risks
No runtime tests. The page always shows the first 12 products.
