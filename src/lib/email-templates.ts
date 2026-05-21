import type { ContactFormData } from './validations'

const websiteTypeLabels: Record<string, Record<string, string>> = {
  el: {
    business: 'Business Website',
    landing: 'Landing Page',
    eshop: 'E-shop',
    portfolio: 'Portfolio',
    redesign: 'Redesign υπάρχουσας σελίδας',
    other: 'Άλλο'
  },
  en: {
    business: 'Business Website',
    landing: 'Landing Page',
    eshop: 'E-shop',
    portfolio: 'Portfolio',
    redesign: 'Redesign existing site',
    other: 'Other'
  }
}

const budgetLabels: Record<string, Record<string, string>> = {
  el: {
    under300: 'Έως 300€',
    '300to600': '300€ – 600€',
    '600to1000': '600€ – 1.000€',
    over1000: '1.000€+',
    unsure: 'Δεν είμαι σίγουρος/η'
  },
  en: {
    under300: 'Up to €300',
    '300to600': '€300 – €600',
    '600to1000': '€600 – €1,000',
    over1000: '€1,000+',
    unsure: 'Not sure yet'
  }
}

const deadlineLabels: Record<string, Record<string, string>> = {
  el: { immediate: 'Άμεσα', oneToTwo: '1-2 εβδομάδες', thisMonth: 'Μέσα στον μήνα', noRush: 'Δεν υπάρχει βιασύνη' },
  en: { immediate: 'ASAP', oneToTwo: '1-2 weeks', thisMonth: 'This month', noRush: 'No rush' }
}

const contactMethodLabels: Record<string, string> = {
  email: 'Email',
  phone: 'Τηλέφωνο / Phone',
  viber: 'Viber',
  whatsapp: 'WhatsApp'
}

function field(label: string, value: string | undefined | null): string {
  if (!value) return ''
  return `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:4px;">${label}</div>
        <div style="color:#e4e4e7;font-size:15px;font-weight:500;">${value}</div>
      </td>
    </tr>`
}

function safeFormatDate(locale: string): string {
  try {
    return new Date().toLocaleString(locale === 'el' ? 'el-GR' : 'en-GB', {
      dateStyle: 'full', timeStyle: 'short'
    })
  } catch {
    // Fallback for Node.js runtimes with limited ICU
    return new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
  }
}

export function buildOwnerEmail(data: ContactFormData & { file_url?: string }): string {
  const locale = data.locale || 'el'
  const date = safeFormatDate(locale)

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Νέο Request</title>
</head>
<body style="margin:0;padding:0;background:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <!-- Header -->
    <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-radius:12px 12px 0 0;padding:32px;">
      <div style="display:inline-block;background:rgba(255,255,255,0.15);padding:4px 12px;border-radius:20px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.9);margin-bottom:12px;">Νέο Αίτημα</div>
      <h1 style="margin:0 0 8px;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.02em;">Νέο request για κατασκευή website</h1>
      <p style="margin:0;color:rgba(255,255,255,0.65);font-size:13px;">${date}</p>
    </div>

    <!-- Body -->
    <div style="background:#0e0e11;border-radius:0 0 12px 12px;padding:32px;border:1px solid rgba(255,255,255,0.06);border-top:0;">
      <table style="width:100%;border-collapse:collapse;">
        ${field('Ονοματεπώνυμο', data.full_name)}
        ${field('Email', data.email)}
        ${field('Τηλέφωνο', data.phone || '—')}
        ${field('Εταιρεία', data.company || '—')}
        ${field('Τύπος Website', websiteTypeLabels[locale]?.[data.website_type] ?? data.website_type)}
        ${field('Προϋπολογισμός', budgetLabels[locale]?.[data.budget] ?? data.budget)}
        ${field('Χρονοδιάγραμμα', deadlineLabels[locale]?.[data.deadline] ?? data.deadline)}
        ${field('Προτιμώμενη Επικοινωνία', contactMethodLabels[data.contact_method] ?? data.contact_method)}
        ${field('Γλώσσα φόρμας', locale.toUpperCase())}
      </table>

      <div style="margin:20px 0 0;padding-top:20px;border-top:1px solid rgba(255,255,255,0.06);">
        <div style="color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Περιγραφή project</div>
        <div style="color:#e4e4e7;font-size:14px;line-height:1.7;white-space:pre-line;">${data.description}</div>
      </div>

      ${data.file_url ? `
      <div style="margin:20px 0 0;padding-top:20px;border-top:1px solid rgba(255,255,255,0.06);">
        <div style="color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Επισυναπτόμενο αρχείο</div>
        <a href="${data.file_url}" style="color:#818cf8;font-size:14px;">Προβολή αρχείου</a>
      </div>` : ''}

      <div style="margin-top:28px;">
        <a href="mailto:${data.email}" style="display:inline-block;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-size:14px;font-weight:600;letter-spacing:-0.01em;">
          Απάντηση στον Πελάτη
        </a>
      </div>
    </div>

    <p style="text-align:center;color:#3f3f46;font-size:11px;margin-top:16px;">
      Web Agency · giorgoskoytso@gmail.com
    </p>
  </div>
</body>
</html>`
}

export function buildClientEmail(data: ContactFormData, locale: string): string {
  const isEl = locale === 'el'

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${isEl ? 'Αίτημα ελήφθη' : 'Request received'}</title>
</head>
<body style="margin:0;padding:0;background:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:24px;">
    <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-radius:12px 12px 0 0;padding:40px 32px;text-align:center;">
      <div style="width:56px;height:56px;background:rgba(255,255,255,0.15);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;">
        <span style="font-size:24px;">✓</span>
      </div>
      <h1 style="margin:0 0 8px;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.02em;">
        ${isEl ? 'Αίτημα ελήφθη!' : 'Request received!'}
      </h1>
      <p style="margin:0;color:rgba(255,255,255,0.75);font-size:15px;">
        ${isEl ? `Γεια σου, ${data.full_name}!` : `Hello, ${data.full_name}!`}
      </p>
    </div>

    <div style="background:#0e0e11;border-radius:0 0 12px 12px;padding:32px;border:1px solid rgba(255,255,255,0.06);border-top:0;">
      <p style="color:#a1a1aa;font-size:15px;line-height:1.7;margin:0 0 24px;">
        ${isEl
          ? 'Το αίτημά σου για κατασκευή ιστοσελίδας στάλθηκε με επιτυχία. Θα επικοινωνήσω μαζί σου <strong style="color:#818cf8;">εντός 24 ωρών</strong>.'
          : 'Your website development request was sent successfully. I will get back to you <strong style="color:#818cf8;">within 24 hours</strong>.'}
      </p>

      <div style="background:rgba(79,70,229,0.08);border:1px solid rgba(99,102,241,0.2);border-radius:10px;padding:20px;margin-bottom:24px;">
        <div style="color:#818cf8;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px;">${isEl ? 'Σύνοψη αιτήματος' : 'Request summary'}</div>
        <table style="width:100%;">
          ${field(isEl ? 'Τύπος website' : 'Website type', websiteTypeLabels[locale]?.[data.website_type] ?? data.website_type)}
          ${field(isEl ? 'Προϋπολογισμός' : 'Budget', budgetLabels[locale]?.[data.budget] ?? data.budget)}
          ${field(isEl ? 'Χρονοδιάγραμμα' : 'Timeline', deadlineLabels[locale]?.[data.deadline] ?? data.deadline)}
        </table>
      </div>

      <p style="color:#71717a;font-size:13px;line-height:1.6;margin:0 0 20px;">
        ${isEl
          ? 'Αν θέλεις να επικοινωνήσεις άμεσα:'
          : 'If you want to reach out directly:'}
      </p>
      <a href="mailto:giorgoskoytso@gmail.com" style="color:#818cf8;font-size:14px;text-decoration:none;">
        giorgoskoytso@gmail.com
      </a>
    </div>

    <p style="text-align:center;color:#3f3f46;font-size:11px;margin-top:16px;">
      © Web Agency · ${isEl ? 'Πολιτική Απορρήτου' : 'Privacy Policy'}
    </p>
  </div>
</body>
</html>`
}
