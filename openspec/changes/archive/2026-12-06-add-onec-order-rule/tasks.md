## 1. Rule and test

- [x] 1.1 Write `НужноПодтверждение` as a common-module function (proved by the OneScript test).
- [x] 1.2 Test it against the README table, including an address of spaces (proved by `oscript examples/order-address/test.os`).
- [x] 1.3 Check the module with BSL Language Server (proved by the CI job).
- [x] 1.4 Keep the README rows in `cases.json`, read them in the OneScript and browser tests (the browser test checks that each row has a scenario), and compare the file with the README (proved by `npm run test:unit`).

## 2. CI and docs

- [x] 2.1 Run both in CI with pinned releases and checked digests (proved by a green run on the pull request).
- [x] 2.2 Describe the module, the form handler and what is not covered in `examples/order-address/README.md`, and link it from the README (proved by `npm run check:links`).
