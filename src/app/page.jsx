import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'
import { ClinicalAssistant } from '@/components/ClinicalAssistant'

function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m3 6 9 6 9-6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay updated on Clinical AI</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish new research or deploy new medical models.
      </p>
      <div className="mt-6 flex">
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(theme(spacing.2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 dark:border-zinc-700 dark:bg-zinc-700/[0.15] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/10 sm:text-sm"
        />
        <button
          type="submit"
          className="ml-4 inline-flex flex-none items-center justify-center rounded-md bg-zinc-800 px-3 py-2 text-sm font-semibold text-white outline-offset-2 hover:bg-zinc-700 active:bg-zinc-800 active:text-white/80 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:active:bg-zinc-700 dark:active:text-white/80"
        >
          Join
        </button>
      </div>
    </form>
  )
}

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

export default function Home() {
  return (
    <Container className="mt-9">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            MD-Engineer: Advancing Medicine in the Age of AGI.
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I am Papa Andoh Duncan, an ECFMG-certified MD and AI specialist. My work 
            lives at the intersection of clinical excellence and deep learning, 
            dedicated to pioneering <strong>ethically sound</strong> and <strong>safe medical AI</strong>. 
          </p>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            As we move closer to <strong>Artificial General Intelligence</strong>, I am focused on 
            leveraging GenAI to personalize patient care while advocating for 
            <strong> International Regulations</strong> to protect healthcare systems from 
            adversarial misuse.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink href="https://x.com/EB_duncan" aria-label="Follow on X" icon={XIcon} />
            <SocialLink href="https://github.com/andohrinne-sudo" aria-label="Follow on GitHub" icon={GitHubIcon} />
            <SocialLink href="https://www.linkedin.com/in/papa-andoh-duncan-18065b118" aria-label="Follow on LinkedIn" icon={LinkedInIcon} />
          </div>
        </div>
        <div className="lg:pl-20 space-y-10">
          <ClinicalAssistant />
          <Newsletter />
        </div>
      </div>
    </Container>
  )
}
