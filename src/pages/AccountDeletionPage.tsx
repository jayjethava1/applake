import { CheckCircle2, Circle, Trash2, HelpCircle, Mail } from 'lucide-react'
import { Section } from '../components/Section'
import { SEO } from '../components/SEO'

const deletedData = [
  'Profile Information',
  'Photos',
  'Partner Preferences',
  'Interests',
  'Chats (except where legally required)',
  'Account Information',
  'Device Tokens',
  'Search History',
]

const retainedData = [
  'Transaction records (if applicable)',
  'Audit logs',
  'Security logs',
  'Fraud prevention records',
  'Information required under applicable law',
  'Records necessary for resolving legal disputes',
]

export function AccountDeletionPage() {
  return (
    <div>
      <SEO
        title="Delete Your Account | MATRIMONIC"
        description="You have full control over your personal information. Learn how to delete your MATRIMONIC account, what data is removed, and what may be retained under applicable Indian law."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Account Management</p>
          <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">Delete Your Matrimonic Account</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            You have full control over your personal information. You can request deletion of your Matrimonic account at any time.
          </p>
        </div>
      </section>

      <Section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-8">

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500/10">
                <Trash2 size={20} className="text-pink-400" />
              </div>
              <h2 className="text-2xl font-semibold text-white">How to Delete Your Account</h2>
            </div>
            <p className="mb-8 leading-7 text-zinc-400">
              You can delete your account directly from the Matrimonic mobile application. Follow the steps below:
            </p>
            <div className="space-y-4">
              {[
                'Open the Matrimonic app.',
                'Go to Profile.',
                'Open Settings.',
                'Tap Delete Account.',
                'Confirm the deletion request.',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4 rounded-2xl border border-white/5 bg-zinc-950/70 p-4">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-pink-600 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-zinc-300">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <h2 className="mb-6 text-2xl font-semibold text-white">What Happens After You Submit a Deletion Request</h2>
            <div className="space-y-4 text-zinc-400 leading-7">
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>Your account will be immediately deactivated.</p>
              </div>
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>Your profile will no longer be visible to other users.</p>
              </div>
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>New messages, matches, and interactions will stop immediately.</p>
              </div>
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>Your deletion request will be processed according to applicable Indian laws and regulatory requirements.</p>
              </div>
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>Certain information may be retained for a limited period where required by law, to comply with legal obligations, resolve disputes, prevent fraud, detect abuse, or enforce our Terms &amp; Conditions.</p>
              </div>
              <div className="flex items-start gap-3">
                <Circle size={8} className="mt-2.5 flex-shrink-0 fill-pink-400 text-pink-400" />
                <p>Once the applicable retention period expires and no legal obligation requires further retention, the remaining personal data will be permanently deleted or anonymized.</p>
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <h2 className="mb-6 text-2xl font-semibold text-white">Data That Will Be Deleted</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {deletedData.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/5 bg-zinc-950/70 p-4">
                  <CheckCircle2 size={18} className="flex-shrink-0 text-pink-400" />
                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <h2 className="mb-6 text-2xl font-semibold text-white">Data That May Be Retained Temporarily</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {retainedData.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/5 bg-zinc-950/70 p-4">
                  <Circle size={18} className="flex-shrink-0 text-zinc-500" />
                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-pink-500/10 bg-pink-500/5 p-5">
              <p className="text-sm leading-6 text-zinc-400">
                These records are retained only for as long as required by applicable laws or legitimate business purposes
                and are securely deleted or anonymized thereafter.
              </p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500/10">
                <HelpCircle size={20} className="text-pink-400" />
              </div>
              <h2 className="text-2xl font-semibold text-white">Need Help?</h2>
            </div>
            <p className="leading-7 text-zinc-400">
              If you cannot access your account, contact our support team.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/5 bg-zinc-950/70 p-5">
              <Mail size={18} className="flex-shrink-0 text-pink-400" />
              <a href="mailto:support@applake.in" className="text-pink-300 hover:text-pink-200">
                support@applake.in
              </a>
            </div>
          </section>

          <section className="rounded-[2rem] border border-pink-500/20 bg-white/5 p-8 shadow-2xl shadow-black/20 lg:p-10">
            <h2 className="mb-6 text-2xl font-semibold text-white">Contact</h2>
            <div className="space-y-3 text-zinc-400">
              <p className="font-semibold text-white text-lg">Applake Private Limited</p>
              <div className="flex items-center gap-3">
                <Mail size={16} className="flex-shrink-0 text-pink-400" />
                <a href="mailto:support@applake.in" className="text-pink-300 hover:text-pink-200">
                  support@applake.in
                </a>
              </div>
            </div>
          </section>

          <div className="rounded-2xl border border-white/5 bg-zinc-950/70 p-6 text-center">
            <p className="text-sm leading-6 text-zinc-400">
              Matrimonic respects your privacy and is committed to protecting your personal information in accordance
              with applicable Indian laws and our Privacy Policy.
            </p>
          </div>

        </div>
      </Section>
    </div>
  )
}
