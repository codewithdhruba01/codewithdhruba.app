import { ChevronRight } from 'lucide-react';
import DOMPurify from 'dompurify';
import { cn } from '../../lib/utils';
import { ExperienceInterface } from '../../constants/experience';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';
import { tinyTick } from '../../lib/sounds';

const parseDescription = (text: string): string => {
    return text.replace(/\*(.*?)\*/g, '<b>$1</b>');
};

interface ExperienceCardProps {
    experience: ExperienceInterface;
    isOpen: boolean;
    onClick: () => void;
    transparentOnOpen?: boolean;
    alwaysOpen?: boolean;
}

export function ExperienceCard({ experience, isOpen, onClick, alwaysOpen = false }: ExperienceCardProps) {
    const isExpanded = alwaysOpen || isOpen;

    return (
        <div className="flex flex-col py-2 sm:py-3 w-full transition-all duration-300">
            {/* Header info */}
            <div
                className={cn(
                    "flex flex-col gap-1 w-full group",
                    !alwaysOpen ? "cursor-pointer select-none" : ""
                )}
                onClick={alwaysOpen ? undefined : onClick}
            >
                <div className="flex items-center justify-between w-full">
                    {/* Left: Company name & Working badge & Chevron toggle */}
                    <div className="flex items-center gap-2">
                        <h3 className={cn(
                            "text-lg sm:text-lg font-bold font-hanken text-foreground tracking-wide transition-colors",
                            experience.isBlur && "blur-[6px] select-none opacity-80"
                        )}>
                            {experience.company}
                        </h3>

                        {experience.isCurrent && (
                            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#00DC82]/30 bg-[#00DC82]/10 px-2 py-0.5 text-xs sm:text-[10px] font-hanken text-muted-foreground font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00DC82] animate-pulse"></span>
                                Working
                            </div>
                        )}

                        {/* Toggle Button for collapsible items on homepage */}
                        {!alwaysOpen && (
                            <div className={cn(
                                "flex items-center justify-center w-5 h-5 rounded transition-all duration-300 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground",
                                isExpanded ? "rotate-90 text-foreground opacity-100" : ""
                            )}>
                                <ChevronRight className="w-4 h-4 shrink-0 transition-transform duration-300" strokeWidth={2.5} />
                            </div>
                        )}
                    </div>

                    {/* Right: Date Range (Desktop/Tablet) */}
                    <div className="hidden sm:block text-muted-foreground text-sm md:text-base font-hanken text-right shrink-0">
                        {experience.startDate} – {experience.isCurrent ? 'Present' : experience.endDate}
                    </div>

                    {/* Right: Date Range (Mobile) */}
                    <div className="block sm:hidden text-muted-foreground text-[15px] font-hanken text-right shrink-0">
                        {experience.startDate} – {experience.isCurrent ? 'Present' : (experience.endDate || '').replace(/20\d{2}/, (match) => match.slice(-2))}
                    </div>
                </div>

                {/* Subtitle row */}
                <div className="flex items-center justify-between w-full mt-0.5">
                    <p className="text-muted-foreground font-hanken font-medium text-base sm:text-base leading-snug">
                        {experience.position}
                    </p>

                    {/* Location (Desktop) */}
                    <p className="hidden sm:block text-muted-foreground text-sm md:text-base font-hanken">
                        {experience.location}
                    </p>

                    {/* Location (Mobile) */}
                    <p className="block sm:hidden text-muted-foreground font-hanken text-sm">
                        {experience.location.includes('(') ? experience.location.replace(/.*\((.*)\)/, '$1') : experience.location}
                    </p>
                </div>
            </div>

            {/* Expanded Content */}
            <div
                className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
            >
                <div className="overflow-hidden">
                    <div className="mt-4 space-y-4 border-t border-border pt-4">
                        {/* Description / What I've Done */}
                        <div>
                            <h4 className="text-sm sm:text-xs font-outfit font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">What I've done</h4>
                            <ul className="flex flex-col gap-2">
                                {experience.description.map((description: string, descIndex: number) => (
                                    <li key={descIndex} className="flex gap-2 items-start">
                                        <span className="text-muted-foreground shrink-0 select-none mt-1.5 text-sm sm:text-xs">•</span>
                                        <span
                                            className="text-muted-foreground font-poppins text-[15px] sm:text-sm leading-relaxed"
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(parseDescription(description)),
                                             }}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Technologies & Tools */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <h4 className="text-base sm:text-sm font-hanken font-medium text-muted-foreground">Technologies & Tools :</h4>
                            <div className="flex flex-wrap items-center gap-2.5 text-foreground font-synonym">
                                <TooltipProvider>
                                    {experience.technologies.map((technology, techIndex: number) => (
                                        <Tooltip key={techIndex}>
                                            <TooltipTrigger>
                                                <div
                                                    onMouseEnter={() => tinyTick()}
                                                    className="w-5 h-5 flex items-center justify-center transition-all duration-300 hover:scale-125 cursor-pointer [&>svg]:w-[17px] [&>svg]:h-[17px] filter hover:brightness-110"
                                                    aria-label={technology.name}
                                                >
                                                    {technology.icon}
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{technology.name}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    ))}
                                </TooltipProvider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
