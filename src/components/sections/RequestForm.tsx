'use client'

import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import {
  CheckCircle2, AlertCircle, Upload, Mail, Phone,
  MessageCircle, Loader2, ArrowRight, RefreshCw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { GlassCard } from '@/components/shared/GlassCard'
import { Link } from '@/i18n/navigation'
import { useContactForm } from '@/hooks/useContactForm'
import { cn } from '@/lib/utils'

const contactMethodIcons = {
  email: Mail,
  phone: Phone,
  viber: MessageCircle,
  whatsapp: MessageCircle
}

export default function RequestForm() {
  const t = useTranslations('form')
  const locale = useLocale()
  const { form, formState, onSubmit, selectedFile, setSelectedFile, reset } = useContactForm(locale)
  const { register, handleSubmit, formState: { errors }, setValue, watch } = form
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedContactMethod = watch('contact_method')
  const privacyValue = watch('privacy')

  const contactMethods = ['email', 'phone', 'viber', 'whatsapp'] as const

  return (
    <SectionWrapper id="contact" className="bg-surface-1">
      <SectionHeader
        badge={t('badge')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        subtitle={t('subtitle')}
      />

      <div className="mx-auto max-w-5xl">
        <AnimatePresence mode="wait">
          {formState === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <GlassCard className="p-12 text-center">
                <div className="flex justify-center mb-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600/20 to-violet-600/20 border border-indigo-500/30">
                    <CheckCircle2 className="h-10 w-10 text-indigo-400" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-100 mb-3 heading-section">
                  {t('successTitle')}
                </h3>
                <p className="text-zinc-400 mb-8 max-w-md mx-auto">{t('successMessage')}</p>
                <Button
                  onClick={reset}
                  variant="outline"
                  className="border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {t('successReset')}
                </Button>
              </GlassCard>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Form */}
              <div className="lg:col-span-2">
                <GlassCard className="p-6 sm:p-8">
                  {formState === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 mb-6"
                    >
                      <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                      <p className="text-sm text-red-300">{t('errorMessage')}</p>
                    </motion.div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    {/* Honeypot — hidden from users, visible to bots */}
                    <input
                      type="text"
                      tabIndex={-1}
                      aria-hidden="true"
                      autoComplete="off"
                      style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}
                      {...register('website_url_trap' as never)}
                    />

                    {/* Row: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="full_name" className="text-zinc-300 text-sm">
                          {t('fields.fullName')} <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="full_name"
                          placeholder={t('fields.fullNamePlaceholder')}
                          className="form-input-dark"
                          aria-invalid={!!errors.full_name}
                          aria-describedby={errors.full_name ? 'full_name_error' : undefined}
                          {...register('full_name')}
                        />
                        {errors.full_name && (
                          <p id="full_name_error" className="text-xs text-red-400" role="alert">
                            {t(`errors.fullNameRequired`)}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-zinc-300 text-sm">
                          {t('fields.email')} <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder={t('fields.emailPlaceholder')}
                          className="form-input-dark"
                          aria-invalid={!!errors.email}
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-400" role="alert">
                            {t('errors.emailInvalid')}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row: Phone + Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-zinc-300 text-sm">
                          {t('fields.phone')}
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder={t('fields.phonePlaceholder')}
                          className="form-input-dark"
                          {...register('phone')}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="company" className="text-zinc-300 text-sm">
                          {t('fields.company')}
                        </Label>
                        <Input
                          id="company"
                          placeholder={t('fields.companyPlaceholder')}
                          className="form-input-dark"
                          {...register('company')}
                        />
                      </div>
                    </div>

                    {/* Row: Website type + Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="website_type" className="text-zinc-300 text-sm">
                          {t('fields.websiteType')} <span className="text-red-400">*</span>
                        </Label>
                        <Select onValueChange={(v) => setValue('website_type', v as never)}>
                          <SelectTrigger id="website_type" className="form-input-dark" aria-invalid={!!errors.website_type}>
                            <SelectValue placeholder={t('fields.websiteTypePlaceholder')} />
                          </SelectTrigger>
                          <SelectContent className="bg-surface-2 border-white/10 text-zinc-100">
                            {(['business', 'landing', 'eshop', 'portfolio', 'redesign', 'other'] as const).map((v) => (
                              <SelectItem key={v} value={v} className="hover:bg-white/5 focus:bg-white/5">
                                {t(`websiteTypes.${v}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.website_type && (
                          <p className="text-xs text-red-400" role="alert">{t('errors.websiteTypeRequired')}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="budget" className="text-zinc-300 text-sm">
                          {t('fields.budget')} <span className="text-red-400">*</span>
                        </Label>
                        <Select onValueChange={(v) => setValue('budget', v as never)}>
                          <SelectTrigger id="budget" className="form-input-dark" aria-invalid={!!errors.budget}>
                            <SelectValue placeholder={t('fields.budgetPlaceholder')} />
                          </SelectTrigger>
                          <SelectContent className="bg-surface-2 border-white/10 text-zinc-100">
                            {(['under300', '300to600', '600to1000', 'over1000', 'unsure'] as const).map((v) => (
                              <SelectItem key={v} value={v} className="hover:bg-white/5 focus:bg-white/5">
                                {t(`budgets.${v}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.budget && (
                          <p className="text-xs text-red-400" role="alert">{t('errors.budgetRequired')}</p>
                        )}
                      </div>
                    </div>

                    {/* Deadline */}
                    <div className="space-y-1.5">
                      <Label htmlFor="deadline" className="text-zinc-300 text-sm">
                        {t('fields.deadline')} <span className="text-red-400">*</span>
                      </Label>
                      <Select onValueChange={(v) => setValue('deadline', v as never)}>
                        <SelectTrigger id="deadline" className="form-input-dark" aria-invalid={!!errors.deadline}>
                          <SelectValue placeholder={t('fields.deadlinePlaceholder')} />
                        </SelectTrigger>
                        <SelectContent className="bg-surface-2 border-white/10 text-zinc-100">
                          {(['immediate', 'oneToTwo', 'thisMonth', 'noRush'] as const).map((v) => (
                            <SelectItem key={v} value={v} className="hover:bg-white/5 focus:bg-white/5">
                              {t(`deadlines.${v}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.deadline && (
                        <p className="text-xs text-red-400" role="alert">{t('errors.deadlineRequired')}</p>
                      )}
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                      <Label htmlFor="description" className="text-zinc-300 text-sm">
                        {t('fields.description')} <span className="text-red-400">*</span>
                      </Label>
                      <Textarea
                        id="description"
                        placeholder={t('fields.descriptionPlaceholder')}
                        rows={5}
                        className="form-input-dark resize-none"
                        aria-invalid={!!errors.description}
                        {...register('description')}
                      />
                      {errors.description && (
                        <p className="text-xs text-red-400" role="alert">{t('errors.descriptionRequired')}</p>
                      )}
                    </div>

                    {/* Contact method */}
                    <div className="space-y-2">
                      <Label className="text-zinc-300 text-sm">
                        {t('fields.contactMethod')} <span className="text-red-400">*</span>
                      </Label>
                      <div className="flex flex-wrap gap-2" role="group" aria-label={t('fields.contactMethod')}>
                        {contactMethods.map((method) => {
                          const Icon = contactMethodIcons[method]
                          const isSelected = selectedContactMethod === method
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setValue('contact_method', method, { shouldValidate: true })}
                              className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200',
                                isSelected
                                  ? 'border-indigo-500/50 bg-indigo-600/20 text-indigo-300'
                                  : 'border-white/8 bg-white/3 text-zinc-400 hover:border-white/15 hover:text-zinc-200'
                              )}
                              aria-pressed={isSelected}
                            >
                              <Icon className="h-4 w-4" />
                              {t(`contactMethods.${method}`)}
                            </button>
                          )
                        })}
                      </div>
                      {errors.contact_method && (
                        <p className="text-xs text-red-400" role="alert">{t('errors.contactMethodRequired')}</p>
                      )}
                    </div>

                    {/* File upload */}
                    <div className="space-y-1.5">
                      <Label className="text-zinc-300 text-sm">{t('fields.fileUpload')}</Label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        className="sr-only"
                        accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) setSelectedFile(file)
                        }}
                        aria-label={t('fields.fileUpload')}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed text-sm transition-all duration-200',
                          selectedFile
                            ? 'border-indigo-500/40 bg-indigo-600/10 text-indigo-300'
                            : 'border-white/10 bg-white/3 text-zinc-400 hover:border-white/20 hover:bg-white/5 hover:text-zinc-300'
                        )}
                      >
                        <Upload className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">
                          {selectedFile ? selectedFile.name : t('fields.fileUploadHint')}
                        </span>
                      </button>
                    </div>

                    {/* Privacy */}
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="privacy"
                        checked={privacyValue}
                        onCheckedChange={(checked) => setValue('privacy', !!checked, { shouldValidate: true })}
                        className="mt-0.5 border-white/20 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                        aria-required="true"
                      />
                      <Label htmlFor="privacy" className="text-sm text-zinc-400 leading-relaxed cursor-pointer">
                        {t('fields.privacy')}{' '}
                        <Link
                          href="/privacy"
                          className="text-indigo-400 hover:text-indigo-300 underline-offset-2 hover:underline transition-colors"
                        >
                          {t('fields.privacyLink')}
                        </Link>
                      </Label>
                    </div>
                    {errors.privacy && (
                      <p className="text-xs text-red-400 -mt-2" role="alert">{t('errors.privacyRequired')}</p>
                    )}

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-0 btn-glow h-12 text-base font-medium group"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {t('submitting')}
                        </>
                      ) : (
                        <>
                          {t('submit')}
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  </form>
                </GlassCard>
              </div>

              {/* Sidebar */}
              <div className="space-y-5">
                <GlassCard className="p-6">
                  <h3 className="text-sm font-semibold text-zinc-200 mb-4 uppercase tracking-widest">
                    {t('sidebarTitle')}
                  </h3>
                  <ul className="space-y-3">
                    {Array.from({ length: 5 }, (_, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-zinc-400">
                        <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600/20 border border-indigo-500/30">
                          <CheckCircle2 className="h-3 w-3 text-indigo-400" />
                        </div>
                        {t(`sidebarPoints.${i}`)}
                      </li>
                    ))}
                  </ul>
                </GlassCard>

                <GlassCard className="p-6">
                  <p className="text-xs text-zinc-500 mb-3 uppercase tracking-widest">
                    {t('sidebarContact')}
                  </p>
                  <a
                    href="mailto:giorgoskoytso@gmail.com"
                    className="flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    giorgoskoytso@gmail.com
                  </a>
                </GlassCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}
