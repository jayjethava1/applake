import { Section } from '../components/Section'
import { SEO } from '../components/SEO'
import { useCallback } from 'react'

export function ChildSafetyPage() {
  const scrollToId = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div>
      <SEO
        title="Child Safety Standards | MATRIMONIC"
        description="MATRIMONIC Child Safety Standards — our commitment to preventing child sexual abuse and exploitation (CSAE), reporting mechanisms, CSAM policy, and child safety point of contact."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Child Safety</p>
          <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">Child Safety Standards</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            At MATRIMONIC, we are committed to maintaining a safe platform free from child sexual abuse and exploitation. This page outlines our standards, reporting mechanisms, and compliance with child safety regulations.
          </p>
        </div>
      </section>

      <Section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
          <aside className="hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 p-8 text-zinc-300 lg:block lg:sticky lg:top-24 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-4">
            <div className="mb-8 rounded-3xl bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Contents</p>
              <nav className="mt-6 space-y-3 text-sm leading-7 text-zinc-300">
                <a href="#commitment" onClick={(e) => scrollToId(e, 'commitment')} className="block hover:text-white">Our Commitment</a>
                <a href="#zero-tolerance" onClick={(e) => scrollToId(e, 'zero-tolerance')} className="block hover:text-white">Zero Tolerance Policy</a>
                <a href="#age-restriction" onClick={(e) => scrollToId(e, 'age-restriction')} className="block hover:text-white">Age Restriction</a>
                <a href="#csam-policy" onClick={(e) => scrollToId(e, 'csam-policy')} className="block hover:text-white">CSAM Policy</a>
                <a href="#grooming" onClick={(e) => scrollToId(e, 'grooming')} className="block hover:text-white">Grooming & Exploitation</a>
                <a href="#reporting" onClick={(e) => scrollToId(e, 'reporting')} className="block hover:text-white">In-App Reporting</a>
                <a href="#action" onClick={(e) => scrollToId(e, 'action')} className="block hover:text-white">Appropriate Action</a>
                <a href="#legal-compliance" onClick={(e) => scrollToId(e, 'legal-compliance')} className="block hover:text-white">Legal Compliance</a>
                <a href="#prevention" onClick={(e) => scrollToId(e, 'prevention')} className="block hover:text-white">Prevention Measures</a>
                <a href="#contact" onClick={(e) => scrollToId(e, 'contact')} className="block hover:text-white">Child Safety Contact</a>
              </nav>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Published by</p>
              <p className="mt-4 text-base font-semibold text-white">APPLAKE PRIVATE LIMITED</p>
              <p className="mt-3 text-sm text-zinc-400">Website: applake.in</p>
              <p className="mt-1 text-sm text-zinc-400">Email: techflakespvtltd@gmail.com</p>
            </div>
          </aside>

          <article className="space-y-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-zinc-300 shadow-2xl shadow-black/20 lg:p-10">
            <section id="commitment" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">1. Our Commitment</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC, operated by APPLAKE PRIVATE LIMITED, is committed to protecting children from sexual abuse and exploitation. We maintain a zero-tolerance approach toward any form of Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM) on our platform.
              </p>
              <p className="text-zinc-400 leading-8">
                These Child Safety Standards are published in accordance with Google Play's Child Safety Standards Policy and reflect our dedication to maintaining a safe environment for all users. We continuously review and strengthen our policies, detection mechanisms, and response procedures.
              </p>
            </section>

            <section id="zero-tolerance" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">2. Zero Tolerance Policy</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC has a zero-tolerance policy toward:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Any content depicting, promoting, or facilitating child sexual abuse or exploitation.</li>
                <li>User behaviour intended to groom, exploit, or endanger minors.</li>
                <li>Sharing, storing, or distributing Child Sexual Abuse Material (CSAM) in any form.</li>
                <li>Attempts to circumvent age verification or safety measures.</li>
              </ul>
              <p className="text-zinc-400 leading-8">
                Violation of this policy results in immediate account termination, content removal, and reporting to relevant law enforcement authorities and organizations such as the National Center for Missing & Exploited Children (NCMEC).
              </p>
            </section>

            <section id="age-restriction" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">3. Age Restriction</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC is strictly intended for adults aged 18 years and older. Individuals under the age of 18 are prohibited from creating accounts or using our platform.
              </p>
              <p className="text-zinc-400 leading-8">
                We require users to confirm their age during registration. Any account found to belong to a minor or created on behalf of a minor is immediately terminated. We do not knowingly collect, store, or process personal information from individuals under 18 years of age.
              </p>
            </section>

            <section id="csam-policy" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">4. Child Sexual Abuse Material (CSAM) Policy</h2>
              <p className="text-zinc-400 leading-8">
                CSAM is strictly prohibited on MATRIMONIC. CSAM includes any visual depiction — including photos, videos, and computer-generated imagery — involving a minor engaged in sexually explicit conduct.
              </p>
              <p className="text-zinc-400 leading-8">
                We take the following measures against CSAM:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Proactive content moderation using automated detection systems.</li>
                <li>Immediate removal of any identified CSAM content.</li>
                <li>Permanent account suspension of offending users.</li>
                <li>Mandatory reporting to NCMEC and relevant law enforcement agencies.</li>
                <li>Preservation of evidence for law enforcement investigations.</li>
              </ul>
            </section>

            <section id="grooming" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">5. Grooming & Exploitation Prevention</h2>
              <p className="text-zinc-400 leading-8">
                We prohibit any behaviour that constitutes grooming or exploitation of children, including:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Building emotional connections with a minor for sexual exploitation.</li>
                <li>Sextortion — threatening to expose sexual content involving a minor.</li>
                <li>Trafficking of a child for sexual purposes.</li>
                <li>Any form of online enticement of children for sexual acts.</li>
              </ul>
              <p className="text-zinc-400 leading-8">
                We monitor user interactions for patterns indicative of grooming behaviour and take swift action when such behaviour is detected.
              </p>
            </section>

            <section id="reporting" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">6. In-App Reporting Mechanism</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC provides an in-app mechanism for users to report concerns, including suspected CSAE or CSAM. Users can report other users, specific content, or conversations directly within the app without needing to leave the platform.
              </p>
              <p className="text-zinc-400 leading-8">
                To report a concern:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Use the <strong className="text-white">Report User</strong> option on any user's profile page.</li>
                <li>Use the <strong className="text-white">Block &amp; Report</strong> feature during conversations.</li>
                <li>Contact us via the in-app <strong className="text-white">Settings → Help &amp; Support</strong> section.</li>
                <li>Email us directly at <strong className="text-white">techflakespvtltd@gmail.com</strong> for urgent safety concerns.</li>
              </ul>
              <p className="text-zinc-400 leading-8">
                All reports are reviewed by our safety team. We aim to acknowledge reports within 24 hours and take appropriate action promptly.
              </p>
            </section>

            <section id="action" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">7. Appropriate Action</h2>
              <p className="text-zinc-400 leading-8">
                Upon receiving a report or detecting CSAE/CSAM through our monitoring systems, we take the following actions:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Immediate content removal and evidence preservation.</li>
                <li>Permanent termination of the offending user's account.</li>
                <li>Reporting to NCMEC (via CyberTipline) and local law enforcement as required by law.</li>
                <li>Cooperation with law enforcement investigations.</li>
                <li>Implementation of preventative measures to reduce recurrence.</li>
              </ul>
            </section>

            <section id="legal-compliance" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">8. Legal Compliance</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC complies with all applicable child safety laws, including:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>The Protection of Children from Sexual Offences (POCSO) Act, 2012 (India).</li>
                <li>The Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 (India).</li>
                <li>The U.S. federal law 18 U.S.C. § 2258A requiring reporting of apparent child sexual exploitation.</li>
                <li>Applicable international child protection laws and conventions.</li>
              </ul>
              <p className="text-zinc-400 leading-8">
                We cooperate fully with law enforcement agencies and child protection organizations in investigating and prosecuting offenses related to CSAE and CSAM.
              </p>
            </section>

            <section id="prevention" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">9. Prevention Measures</h2>
              <p className="text-zinc-400 leading-8">
                MATRIMONIC employs multiple layers of prevention to protect children:
              </p>
              <ul className="mt-4 space-y-2 text-zinc-400 list-disc pl-6">
                <li>Age verification during account registration with minimum age requirement of 18 years.</li>
                <li>Automated content moderation to detect and flag potentially harmful content.</li>
                <li>Human review of reported content by trained safety team members.</li>
                <li>User behaviour monitoring for patterns associated with grooming or exploitation.</li>
                <li>Regular training of our moderation and safety teams on CSAE/CSAM detection.</li>
                <li>Partnership with child safety organizations and adherence to Tech Coalition best practices.</li>
              </ul>
            </section>

            <section id="contact" className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">10. Child Safety Point of Contact</h2>
              <p className="text-zinc-400 leading-8">
                For questions about our Child Safety Standards, to report concerns, or to contact our designated child safety representative:
              </p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 space-y-3">
                <div>
                  <p className="text-sm text-zinc-500">Point of Contact</p>
                  <p className="text-base font-semibold text-white">Jay Jethava, Child Safety Officer</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Organization</p>
                  <p className="text-base text-white">APPLAKE PRIVATE LIMITED</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Email</p>
                  <p className="text-base text-white">techflakespvtltd@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Website</p>
                  <p className="text-base text-white">applake.in</p>
                </div>
              </div>
            </section>
          </article>
        </div>
      </Section>
    </div>
  )
}
