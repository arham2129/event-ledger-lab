# Event Ledger

Inspect duplicate completions and out-of-order notifications. Amounts are integer USD cents. Models processing and completed only. Production handling needs durable transactional uniqueness, scoped IDs, reconciliation and explicit reversal semantics. No funds or integrations.

![Example result](preview.png)

## Reproduce

Open **index.html** in a browser. No server or packages required. Run **node test.cjs** for automated checks. Use the buttons from left to right, or jump directly to a state. Each recalculates from the same input.

- Baseline → $100.00
- Replay notice → $200.00
- Enable checks → $100.00
- Late update → $100.00
- New event ID → $100.00

## Edit data

Rows are [event ID, transfer ID, status, integer cents, positive sequence]. End with a completed event. The buttons append simulated notices about that transfer. Only processing and completed are supported. Edit data accepts JSON under 50,000 characters. Export JSON saves the visible decision report. Use synthetic inputs only. Files remain local.

## Motivation

Inspired by the [Radilink role description](https://wellfound.com/jobs/5245540-senior-backend-engineer). Independent demonstration by Irham Shafi. This is a hypothetical failure mode, with no access to production data or evidence of a defect in Radilink.

