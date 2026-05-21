import { NextRequest, NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validations'
import { checkRateLimit, hashIp } from '@/lib/rate-limit'
import { getSupabaseServer } from '@/lib/supabase'
import { getResend } from '@/lib/resend'
import { buildOwnerEmail, buildClientEmail } from '@/lib/email-templates'

export const dynamic = 'force-dynamic'

const OWNER_EMAIL = process.env.OWNER_EMAIL ?? 'giorgoskoytso@gmail.com'
const FROM_EMAIL = process.env.FROM_EMAIL ?? 'onboarding@resend.dev'
const FROM_NAME = process.env.FROM_NAME ?? 'WebDev Agency'
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_MIME_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]

export async function POST(request: NextRequest) {
  // 1. Get client IP
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded?.split(',')[0]?.trim() ?? request.headers.get('x-real-ip') ?? 'unknown'

  // 2. Rate limiting
  const { allowed } = checkRateLimit(ip)
  if (!allowed) {
    return NextResponse.json(
      { success: false, message: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': '900' } }
    )
  }

  // 3. Parse form data
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 })
  }

  // 4. Honeypot check
  const honeypot = formData.get('website_url_trap')
  if (honeypot && String(honeypot).length > 0) {
    // Silent accept — don't reveal spam detection
    return NextResponse.json({ success: true, message: 'Request sent.' })
  }

  // 5. Build raw data object for validation
  const raw = {
    full_name: formData.get('full_name'),
    email: formData.get('email'),
    phone: formData.get('phone') || undefined,
    company: formData.get('company') || undefined,
    website_type: formData.get('website_type'),
    budget: formData.get('budget'),
    deadline: formData.get('deadline'),
    description: formData.get('description'),
    contact_method: formData.get('contact_method'),
    locale: formData.get('locale') || 'el',
    privacy: formData.get('privacy')
  }

  // 6. Validate with Zod
  const result = contactFormSchema.safeParse(raw)
  if (!result.success) {
    const errors: Record<string, string[]> = {}
    result.error.issues.forEach((issue) => {
      const key = issue.path[0] as string
      if (!errors[key]) errors[key] = []
      errors[key].push(issue.message)
    })
    return NextResponse.json({ success: false, message: 'Validation failed.', errors }, { status: 400 })
  }

  const data = result.data

  // 7. Handle file upload
  let file_url: string | null = null
  const file = formData.get('file') as File | null

  if (file && file.size > 0) {
    // Validate file
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ success: false, message: 'File too large. Max 10MB.' }, { status: 400 })
    }
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json({ success: false, message: 'File type not allowed.' }, { status: 400 })
    }

    const rawExt = file.name.split('.').pop() ?? 'bin'
    const ext = rawExt.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10) || 'bin'
    const safeName = file.name.slice(0, 80).replace(/[^a-zA-Z0-9._-]/g, '_')
    const uniqueId = crypto.randomUUID()
    const filePath = `${uniqueId}/${safeName}.${ext}`

    const arrayBuffer = await file.arrayBuffer()
    const sb = getSupabaseServer()
    const { error: uploadError } = await sb.storage
      .from('request-files')
      .upload(filePath, arrayBuffer, { contentType: file.type, upsert: false })

    if (!uploadError) {
      const { data: urlData } = sb.storage
        .from('request-files')
        .getPublicUrl(filePath)
      file_url = urlData.publicUrl
    } else {
      console.error('File upload error:', uploadError)
    }
  }

  // 8. Hash IP for storage
  const ipHash = await hashIp(ip)

  // 9. Insert to Supabase
  const { error: dbError } = await getSupabaseServer()
    .from('client_requests')
    .insert({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone || null,
      company: data.company || null,
      website_type: data.website_type,
      budget: data.budget,
      deadline: data.deadline,
      description: data.description,
      file_url,
      contact_method: data.contact_method,
      locale: data.locale,
      status: 'new',
      ip_hash: ipHash,
      user_agent: request.headers.get('user-agent')?.slice(0, 255) ?? null
    })

  if (dbError) {
    console.error('DB insert error:', dbError)
    return NextResponse.json(
      { success: false, message: 'Failed to save request. Please try again.' },
      { status: 500 }
    )
  }

  // 10. Send owner notification (best-effort)
  try {
    const { error: ownerEmailErr } = await getResend().emails.send({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: [OWNER_EMAIL],
      subject: `Νέο request — ${data.full_name} (${data.website_type})`,
      html: buildOwnerEmail({ ...data, file_url: file_url ?? undefined })
    })
    if (ownerEmailErr) {
      // Resend API rejected the email — not a network error, so try/catch won't catch this.
      // Common cause: onboarding@resend.dev can only send to the Resend account email.
      console.error('Owner email rejected by Resend:', JSON.stringify(ownerEmailErr))
    }
  } catch (err) {
    console.error('Owner email exception (template or network):', err)
  }

  // 11. Send client confirmation (best-effort)
  try {
    const { error: clientEmailErr } = await getResend().emails.send({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: [data.email],
      subject: data.locale === 'el'
        ? 'Το αίτημά σου ελήφθη — Θα επικοινωνήσω σύντομα'
        : 'Your request received — I\'ll be in touch soon',
      html: buildClientEmail(data, data.locale)
    })
    if (clientEmailErr) {
      console.error('Client email rejected by Resend:', JSON.stringify(clientEmailErr))
    }
  } catch (err) {
    console.error('Client email exception (template or network):', err)
  }

  return NextResponse.json({
    success: true,
    message: data.locale === 'el'
      ? 'Το αίτημά σου στάλθηκε με επιτυχία.'
      : 'Your request was sent successfully.'
  })
}
