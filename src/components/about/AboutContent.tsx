import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ReactIcon from '../svgs/ReactIcon';
import TypeScript from '../svgs/TypeScript';
import TailwindCss from '../svgs/TailwindCss';
import NextJs from '../svgs/NextJs';
import NodeJs from '../svgs/NodeJs';
import { Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';
import { tinyTick } from '../../lib/sounds';
import { MusicShelf } from './MusicShelf';

interface TechTriggerProps {
  label: string;
  href: string;
  badgeClassName: string;
  icon: ReactNode;
}

const TechTrigger = ({ label, href, badgeClassName, icon }: TechTriggerProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline text-muted-foreground hover:text-foreground transition-colors"
  >
    <span
      className={`w-[17px] h-[17px] rounded-[4px] inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1.5 shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110 ${badgeClassName}`}
    >
      {icon}
    </span>
    {label}
  </a>
);

const EDITORIAL_LINK_CLS =
  'text-[#d9483b] dark:text-[#f06458] no-underline hover:opacity-80 transition-opacity';

export const AboutContent = () => {
  return (
    <div className="flex flex-col mt-0">
      {/* Editorial Header */}
      <header className="mb-7">
        <h1 className="font-['Instrument_Serif'] font-normal text-4xl sm:text-5xl tracking-tight text-foreground leading-none">
          About
        </h1>
        <p className="mt-2.5 text-lg sm:text-xl font-medium font-hanken text-foreground/90 leading-snug">
          A little about who I am and this site you&apos;re on
        </p>
        <p className="mt-1 text-sm font-hanken text-muted-foreground/80">
          Last updated December 18, 2026
        </p>
      </header>

      <div className="space-y-4 text-base sm:text-[15.5px] leading-[1.7] font-hanken text-muted-foreground">
        <p>
          If you landed here, it probably means you have questions either about who I am or about this site you&apos;re on.
          I&apos;ll do my best to answer both.
        </p>

        {/* The Longer Version */}
        <h2 className="text-lg font-semibold font-hanken text-foreground pt-5">
          The longer version
        </h2>

        <p>
          I&apos;m Dhrubaraj Pati, a developer from Kolkata, India, currently pursuing my Bachelors of CS
        </p>

        <p>
          I got into web development out of curiosity and now spend my time building clean interfaces, full-stack web apps,
          and RAG-powered AI tools, while sharing my learnings on my{' '}
          <Link to="/blog" onMouseEnter={() => tinyTick()} className={EDITORIAL_LINK_CLS}>
            blog
          </Link>{' '}
          and contributing to open source. In my free time, I enjoy{' '}
          <Link to="/photos" onMouseEnter={() => tinyTick()} className={EDITORIAL_LINK_CLS}>
            photography
          </Link>{' '}
          and tinkering with new developer tools. The quickest way to reach me is probably on X{' '}
          <a
            href="https://x.com/codewithdhruba"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => tinyTick()}
            className={EDITORIAL_LINK_CLS}
          >
            @codewithdhruba
          </a>
          , or you can shoot me an email at{' '}
          <a
            href="mailto:codewithdhruba@gmail.com"
            onMouseEnter={() => tinyTick()}
            className={EDITORIAL_LINK_CLS}
          >
            codewithdhruba@gmail.com
          </a>
          .
        </p>

        <p>
          I&apos;ve always been interested in technology and the things people can create with it. Over time, that curiosity
          turned into something more than just an interest. I started exploring how websites work, how different technologies
          connect, and how ideas can be transformed into something people can actually use.
        </p>

        <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
          Finding My Way Into Development
        </h3>

        <p>
          My journey into web development started with curiosity. I wanted to understand how websites were built, how their
          interfaces worked, and what happened behind the scenes when someone interacted with them.
        </p>

        <p>
          As I explored more, I started learning the fundamentals of web development, including HTML, CSS, and JavaScript.
          What initially felt like an exploration gradually became something I genuinely enjoyed doing.
        </p>

        <p>
          I began experimenting with different ideas, building small projects, breaking things, fixing them, and learning
          from the process. I realized that development wasn&apos;t just about writing code; it was about solving problems and
          turning ideas into reality.
        </p>

        <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
          Exploring the Web Development Ecosystem
        </h3>

        <p>
          As I became more comfortable with the fundamentals, I started exploring modern frontend technologies.
        </p>

        <p>
          I learned{' '}
          <TechTrigger
            label="React.js"
            href="https://react.dev/"
            badgeClassName="bg-[#16181D] border border-black/10 dark:border-white/10"
            icon={<ReactIcon className="w-3 h-3" />}
          />
          ,{' '}
          <TechTrigger
            label="Next.js"
            href="https://nextjs.org/"
            badgeClassName="bg-white border border-black/10 dark:border-transparent"
            icon={<NextJs className="w-3.5 h-3.5" />}
          />
          ,{' '}
          <TechTrigger
            label="Tailwind CSS"
            href="https://tailwindcss.com/"
            badgeClassName="bg-[#0F172A] border border-black/10 dark:border-white/10"
            icon={<TailwindCss className="w-3 h-3" />}
          />
          , and{' '}
          <TechTrigger
            label="TypeScript"
            href="https://www.typescriptlang.org/"
            badgeClassName="bg-[#007acc] overflow-hidden"
            icon={<TypeScript className="w-full h-full" />}
          />
          , which helped me understand how to build more structured, responsive, and maintainable web applications.
        </p>

        <p>
          I became particularly interested in creating clean user interfaces and building experiences that feel simple and
          intuitive. I enjoy paying attention to the small details, from typography and spacing to animations and interactions.
        </p>

        <p>
          But frontend development was only one part of the picture. I also wanted to understand what happens behind the
          interface, how APIs work, how databases manage information, and how different services communicate with each other.
        </p>

        <p>
          That curiosity gradually led me towards backend development and full-stack engineering. I&apos;m continuing to explore
          technologies like{' '}
          <TechTrigger
            label="Node.js"
            href="https://nodejs.org/"
            badgeClassName="bg-[#16181D] border border-black/10 dark:border-white/10"
            icon={<NodeJs className="w-3 h-3" />}
          />{' '}
          and working towards becoming more comfortable with the entire development process.
        </p>

        <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
          Learning Through Building
        </h3>

        <p>
          For me, one of the best ways to learn something is to build with it.
        </p>

        <p>
          I&apos;ve worked on different ideas and projects, experimenting with technologies and trying to solve practical
          problems. Some of these projects started as simple concepts, while others gradually turned into more ambitious
          applications.
        </p>

        <p>
          I&apos;ve also explored areas like Artificial Intelligence and Retrieval-Augmented Generation (RAG). Building
          AI-powered applications has made me curious about how large language models, embeddings, vector databases, and
          information retrieval systems work together.
        </p>

        <p>
          I enjoy exploring new tools, understanding their capabilities, and figuring out how they can be used to build
          something useful.
        </p>

        <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
          Open Source and Collaboration
        </h3>

        <p>
          At some point, I realized that learning and building shouldn&apos;t happen in isolation.
        </p>

        <p>
          That&apos;s one of the reasons I became interested in open-source development. Contributing to open-source projects
          gave me an opportunity to explore real-world codebases, understand how existing projects are structured, and learn
          how developers collaborate.
        </p>

        <p>
          Through this journey, I&apos;ve become more familiar with Git, GitHub, issues, pull requests, code reviews, and
          collaborative development workflows.
        </p>

        <p>
          I enjoy exploring projects, identifying areas that could be improved, and contributing whenever I find an opportunity.
        </p>

        <p>
          For me, open source is not just about writing code. It&apos;s also about learning from other developers, sharing
          knowledge, and becoming part of a community.
        </p>

        <MusicShelf />

        <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
          What I&apos;m Doing Today
        </h3>

        <p>
          Right now, I&apos;m balancing my Bachelor's coursework with building production-ready full-stack products and applied AI
          systems especially around retrieval-first workflows, resilient APIs, and interfaces that feel fast and
          intentional down to the smallest interaction.
        </p>

        <p>
          Most days, you&apos;ll find me shipping new{' '}
          <Link to="/projects" onMouseEnter={() => tinyTick()} className={EDITORIAL_LINK_CLS}>
            projects
          </Link>
          , refining backend architectures, contributing to open-source repositories, and turning complex engineering topics
          into practical deep dives on my{' '}
          <Link to="/blog" onMouseEnter={() => tinyTick()} className={EDITORIAL_LINK_CLS}>
            blog
          </Link>
          .
        </p>

        <p>
          This website is my corner of the internet to bring all of that together a living workshop to ship experiments,
          document hard-won lessons, and share thoughts on software, design, and AI while learning in the open.
        </p>

        <p>
          I don&apos;t claim to have everything figured out. Every architecture trade-off, tricky bug, and late-night
          prototype reminds me there&apos;s always a sharper craft to learn and a better system to build.
        </p>

        <p>
          And honestly, that&apos;s what keeps the journey exciting.
        </p>

        <p className="text-foreground font-semibold pt-1">
          I&apos;m just getting started.
        </p>
      </div>

      <div className="border-t border-border mt-10 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-10 py-6 text-left">
          <div className="md:col-span-1 flex items-center md:items-start gap-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground font-mono">
            <span>Education</span>
            <div className="hidden md:block h-[1px] flex-1 bg-border mt-2"></div>
          </div>
          <div className="md:col-span-3 flex flex-col gap-8">
            <div className="flex flex-col gap-1 group/title w-fit cursor-default">
              <div className="flex items-center gap-2.5">
                <h4 className="text-lg md:text-xl font-bold font-outfit text-foreground">Bachelors of Computer Application</h4>
                <Tooltip>
                  <TooltipTrigger>
                    <a
                      href="https://swamivivekanandauniversity.ac.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => tinyTick()}
                      className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-border bg-transparent opacity-0 -translate-x-1.5 scale-90 group-hover/title:opacity-100 group-hover/title:translate-x-0 group-hover/title:scale-100 hover:border-muted-foreground transition-all duration-300 ease-out select-none cursor-pointer"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-foreground"></span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span className="text-xs font-mono">Link</span>
                  </TooltipContent>
                </Tooltip>
              </div>
              <p className="text-xs font-mono text-[#00DC82] mt-0.5">Swami Vivekananda University (2023-2027)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
