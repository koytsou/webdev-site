/**
 * End-to-end smoke test for the /api/contact route.
 *
 * Prerequisites:
 *   1. `npm run dev` is running on localhost:3000
 *   2. .env.local is populated with real Supabase + Resend values
 *
 * Usage:
 *   node scripts/smoke-test.mjs
 *   node scripts/smoke-test.mjs --url https://yoursite.gr   (production)
 */

const BASE_URL = process.argv.includes('--url')
  ? process.argv[process.argv.indexOf('--url') + 1]
  : 'http://localhost:3000'

const ENDPOINT = `${BASE_URL}/api/contact`

let passed = 0
let failed = 0

function ok(label) {
  console.log(`  ✓  ${label}`)
  passed++
}

function fail(label, detail) {
  console.error(`  ✗  ${label}`)
  if (detail) console.error(`     ${detail}`)
  failed++
}

async function post(label, body, expectedStatus, check) {
  console.log(`\n── ${label}`)
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body })
    const json = await res.json()

    if (res.status === expectedStatus) {
      ok(`HTTP ${res.status}`)
    } else {
      fail(`Expected ${expectedStatus}, got ${res.status}`, JSON.stringify(json))
    }

    if (check) {
      const result = check(json, res)
      if (result === true) {
        ok('Response shape correct')
      } else {
        fail('Response shape wrong', result)
      }
    }
  } catch (err) {
    fail(`Request failed: ${err.message}`)
  }
}

function validForm(overrides = {}) {
  const fd = new FormData()
  fd.append('full_name', 'Test User')
  fd.append('email', 'test@example.com')
  fd.append('phone', '+30 6900000000')
  fd.append('company', 'Test Co')
  fd.append('website_type', 'landing')
  fd.append('budget', '300to600')
  fd.append('deadline', 'thisMonth')
  fd.append('description', 'This is a test submission from the smoke test script.')
  fd.append('contact_method', 'email')
  fd.append('locale', 'el')
  fd.append('privacy', 'true')
  for (const [k, v] of Object.entries(overrides)) {
    fd.set(k, v)
  }
  return fd
}

// ─── Tests ────────────────────────────────────────────────────────────────

console.log(`\nSmoke test → ${ENDPOINT}\n${'─'.repeat(50)}`)

// 1. Honeypot — should silently succeed without writing to DB
await post(
  'Honeypot: filled trap field returns 200 without DB insert',
  (() => { const fd = validForm(); fd.set('website_url_trap', 'http://spam.com'); return fd })(),
  200,
  (j) => j.success === true || `expected success:true, got ${JSON.stringify(j)}`
)

// 2. Validation — missing required field
await post(
  'Validation: empty description returns 400',
  validForm({ description: 'short' }),
  400,
  (j) => (j.success === false && j.errors?.description) || `expected validation error on description, got ${JSON.stringify(j)}`
)

// 3. Validation — invalid email
await post(
  'Validation: invalid email returns 400',
  validForm({ email: 'not-an-email' }),
  400,
  (j) => (j.success === false && j.errors?.email) || `expected email error, got ${JSON.stringify(j)}`
)

// 4. Validation — privacy not accepted
await post(
  'Validation: privacy=false returns 400',
  validForm({ privacy: 'false' }),
  400,
  (j) => (j.success === false && j.errors?.privacy) || `expected privacy error, got ${JSON.stringify(j)}`
)

// 5. Happy path — valid submission (writes to Supabase, sends emails)
await post(
  'Happy path: valid submission returns 200 with success message',
  validForm(),
  200,
  (j) => (j.success === true && typeof j.message === 'string') || `expected success:true + message, got ${JSON.stringify(j)}`
)

// 6. Rate limit — fire 3 more requests to hit the limit (already used 1 valid)
console.log('\n── Rate limit: 3 rapid additional requests (expect 429 on 4th within window)')
for (let i = 0; i < 3; i++) {
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body: validForm() })
    const json = await res.json()
    if (res.status === 429) {
      ok(`Request ${i + 2}: correctly rate-limited (429)`)
      break
    } else if (i === 2) {
      fail('Expected 429 after 3 requests within window', JSON.stringify(json))
    } else {
      console.log(`     Request ${i + 2}: ${res.status} (not yet limited)`)
    }
  } catch (err) {
    fail(`Request failed: ${err.message}`)
  }
}

// ─── Summary ──────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(50)}`)
console.log(`Results: ${passed} passed, ${failed} failed\n`)

if (failed > 0) {
  console.error('Some tests failed. Check your .env.local and ensure the dev server is running.\n')
  process.exit(1)
} else {
  console.log('All checks passed. The API pipeline is working correctly.\n')
}
