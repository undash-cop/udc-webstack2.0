# Demo booking API

Public demo scheduling uses eup-suite **meeting booking queues** (team/product-based, not individual users).

See [eup-suite/docs/demo-booking-integration.md](https://github.com/undash-cop/internal-ops/blob/main/docs/demo-booking-integration.md) for the full contract.

## Netlify env

| Variable | Example |
|----------|---------|
| `VITE_MEETINGS_API_BASE` | `https://app.undash-cop.com/api/v1/meetings/public` |
| `VITE_APP_BOOKING_ORIGIN` | `https://app.undash-cop.com` |

Flow: `/book-demo` → pick queue → redirect to `{VITE_APP_BOOKING_ORIGIN}/meetings/book/queue/{slug}`.
