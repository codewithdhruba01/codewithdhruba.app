import type { ReactNode } from 'react';
import HoverInfo from '../ui/HoverInfo';
import ReactIcon from '../svgs/ReactIcon';
import TypeScript from '../svgs/TypeScript';
import TailwindCss from '../svgs/TailwindCss';
import NextJs from '../svgs/NextJs';
import { Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';
import { FilmStripCard } from '../gallery/film-strip-card';
import { tinyTick } from '../../lib/sounds';

interface TechTriggerProps {
    label: string;
    badgeClassName: string;
    icon: ReactNode;
}

const TechTrigger = ({ label, badgeClassName, icon }: TechTriggerProps) => (
    <span className="group inline text-muted-foreground hover:text-foreground transition-colors">
        <span
            className={`w-[17px] h-[17px] rounded-[4px] inline-flex items-center justify-center align-middle -translate-y-[1px] mr-1.5 shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110 ${badgeClassName}`}
        >
            {icon}
        </span>
        {label}
    </span>
);

export const AboutContent = () => {

    return (
        <div className="flex flex-col mt-0">
            {/* Film Strip Gallery Banner */}
            <FilmStripCard className="-mt-6 sm:-mt-10 mb-8" />
            <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-relaxed font-hanken text-muted-foreground">
                <p>
                    I am a Full Stack Developer with a strong focus on building modern,
                    visually appealing, and user-centric web applications. My journey into development
                    is fueled by curiosity about how technology can solve real-world problems and a
                    constant desire to learn and grow. I enjoy crafting pixel-perfect user interfaces and building scalable,
                    maintainable frontend architectures. With hands-on experience in modern
                    tools and frameworks like{' '}
                    <HoverInfo
                        trigger={
                            <TechTrigger
                                label="React"
                                badgeClassName="bg-[#16181D] border border-black/10 dark:border-white/10"
                                icon={<ReactIcon className="w-3 h-3" />}
                            />
                        }
                        title="React"
                        description="The library for web and native user interfaces. I use it to build component-based architecture."
                        joinedDate="May 2013"
                        icon={ReactIcon}
                    />,{' '}
                    <HoverInfo
                        trigger={
                            <TechTrigger
                                label="TypeScript"
                                badgeClassName="bg-[#007acc] overflow-hidden"
                                icon={<TypeScript className="w-full h-full" />}
                            />
                        }
                        title="TypeScript"
                        description="TypeScript is a strongly typed programming language that builds on JavaScript."
                        joinedDate="Oct 2012"
                        icon={TypeScript}
                    />,{' '}
                    <HoverInfo
                        trigger={
                            <TechTrigger
                                label="Tailwind CSS"
                                badgeClassName="bg-[#0F172A] border border-black/10 dark:border-white/10"
                                icon={<TailwindCss className="w-3 h-3" />}
                            />
                        }
                        title="Tailwind CSS"
                        description="A utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup."
                        joinedDate="Nov 2017"
                        icon={TailwindCss}
                    />{' '}and{' '}
                    <HoverInfo
                        trigger={
                            <TechTrigger
                                label="Next.js"
                                badgeClassName="bg-white border border-black/10 dark:border-transparent"
                                icon={<NextJs className="w-3.5 h-3.5" />}
                            />
                        }
                        title="Next.js"
                        description="The React Framework for the Web. Used for server-side rendering and static site generation."
                        joinedDate="Oct 2016"
                        icon={NextJs}
                    />{' '}I
                    create responsive, accessible, and performance-optimized web applications.
                </p>
                <p>
                    Beyond writing code, I care deeply about delivering great user experiences,{' '}
                    <span className="text-foreground font-medium">writing clean and reusable code, and collaborating effectively within a team.</span>{' '}
                    I’m always eager to explore new technologies and apply them to meaningful projects.
                </p>
                <p>
                    I am seeking opportunities where I can contribute my skills to impactful products
                    while continuing to evolve as a developer and professional.
                </p>
            </div>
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
    );
};
