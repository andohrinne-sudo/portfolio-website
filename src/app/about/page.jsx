import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/papa_in_a_lab.png'

function SocialLink({ className, href, children, icon: Icon }) {
  const isExternal = href.startsWith('http')

  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata = {
  title: 'About | Papa Andoh Duncan, MD',
  description: 'Physician-Engineer specialized in Clinical AI and Deep Learning.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Papa Andoh Duncan, MD"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800 shadow-xl"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Physician-Engineer bridging Clinical Logic and Deep Learning.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              I am an ECFMG-certified MD and AI Engineer focused on the intersection of medicine and machine intelligence. I specialize in building end-to-end Computer Vision and NLP pipelines designed for the high-stakes environment of clinical care.
            </p>
            <p>
              By combining medical domain expertise with deep learning architectures, I develop Clinical Decision Support (CDS) tools that move beyond research and into deployment. My current work centers on volumetric 3D Brain MRI segmentation and diagnostic modeling for thoracic pathologies.
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              Technical Core
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-zinc-200 pt-6 text-base dark:border-zinc-700/40 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-teal-500">Expertise</h3>
                <ul role="list" className="mt-4 space-y-4 text-zinc-600 dark:text-zinc-400">
                  <li><strong>Medical Imaging:</strong> 3D U-Net, DenseNet, Grad-CAM Visualization</li>
                  <li><strong>Clinical NLP:</strong> Medical Entity Recognition, Transformers</li>
                  <li><strong>Deployment:</strong> Full-stack Streamlit, GCP, Azure Pipelines</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-teal-500">Toolbox</h3>
                <ul role="list" className="mt-4 space-y-4 text-zinc-600 dark:text-zinc-400">
                  <li><strong>Frameworks:</strong> PyTorch, TensorFlow, Hugging Face</li>
                  <li><strong>Stack:</strong> Python (NumPy, OpenCV), Next.js, Django</li>
                  <li><strong>Certifications:</strong> Stanford (AI in Healthcare), DeepLearning.AI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://github.com/andohrinne-sudo" icon={GitHubIcon}>
              View Technical Projects
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/papa-andoh-duncan-18065b118" icon={LinkedInIcon} className="mt-4">
              Connect on LinkedIn
            </SocialLink>
            <SocialLink href="https://x.com/EB_duncan" icon={XIcon} className="mt-4">
              Follow Research on X
            </SocialLink>
            <SocialLink
              href="mailto:andohd4@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              andohd4@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
