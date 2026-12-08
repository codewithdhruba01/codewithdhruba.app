import { useEffect, useState } from 'react';
import { GitMerge, GitPullRequest, GitPullRequestClosed } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

type PRState = 'merged' | 'open' | 'closed';

interface PullRequestNode {
  title: string;
  url: string;
  createdAt: string;
  mergedAt?: string;
  closedAt?: string;
  additions: number;
  deletions: number;
  repository: {
    nameWithOwner: string;
    isPrivate: boolean;
  };
}

interface PRGroups {
  merged: PullRequestNode[];
  open: PullRequestNode[];
  closed: PullRequestNode[];
}

const TAB_CONFIG: { id: PRState; label: string; heading: string }[] = [
  { id: 'merged', label: 'Merged', heading: 'Merged pull requests' },
  { id: 'open', label: 'Open', heading: 'Open pull requests' },
  { id: 'closed', label: 'Closed', heading: 'Closed pull requests' },
];

const getDiffBlocks = (additions: number, deletions: number): ('add' | 'del' | 'neutral')[] => {
  const total = additions + deletions;
  if (total === 0) return Array(5).fill('neutral');

  const greenCount = Math.floor((additions / total) * 5);
  const redCount = Math.floor((deletions / total) * 5);
  const neutralCount = Math.max(0, 5 - greenCount - redCount);

  return [
    ...Array(greenCount).fill('add' as const),
    ...Array(redCount).fill('del' as const),
    ...Array(neutralCount).fill('neutral' as const),
  ];
};

const GitHubPullRequests = () => {
  const [activeTab, setActiveTab] = useState<PRState>('merged');
  const [prGroups, setPrGroups] = useState<PRGroups>({
    merged: [],
    open: [],
    closed: [],
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [showAll, setShowAll] = useState<boolean>(false);

  const playClickSound = () => {
    const audio = new Audio('/Audio/mouse-click.mp3');
    audio.volume = 0.2;
    audio.play().catch((err) => console.log('Audio play blocked or failed:', err));
  };

  useEffect(() => {
    let isMounted = true;

    const fetchPullRequests = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const res = await fetch('/api/github?type=prs');
        if (!res.ok) {
          throw new Error('Failed to fetch pull requests');
        }
        const data = await res.json();

        if (isMounted && data?.user) {
          setPrGroups({
            merged: data.user.merged?.nodes || [],
            open: data.user.open?.nodes || [],
            closed: data.user.closed?.nodes || [],
          });
        }
      } catch (error) {
        console.error('GitHub PR Fetch Error:', error);
        if (isMounted) setHasError(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchPullRequests();

    return () => {
      isMounted = false;
    };
  }, []);

  const formatMonthYear = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const renderStateIcon = (state: PRState) => {
    if (state === 'merged') {
      return <GitMerge className="w-4 h-4 text-[#8250DF] dark:text-[#A371F7] shrink-0 mt-1" strokeWidth={2} />;
    }
    if (state === 'open') {
      return <GitPullRequest className="w-4 h-4 text-[#00DC82] shrink-0 mt-1" strokeWidth={2} />;
    }
    return <GitPullRequestClosed className="w-4 h-4 text-red-500 dark:text-[#F85149] shrink-0 mt-1" strokeWidth={2} />;
  };

  const currentConfig = TAB_CONFIG.find((t) => t.id === activeTab) || TAB_CONFIG[0];
  const currentList = prGroups[activeTab] || [];
  const displayedPRs = showAll ? currentList : currentList.slice(0, 5);

  return (
    <section id="pull-requests" className="pt-2 pb-8 bg-background">
      <div className="max-w-[690px] mx-auto w-full px-6">
        <ScrollReveal>
          {/* Header Row: Heading on Left, Double-Border 3-Button Toggle on Right */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="text-sm sm:text-base font-semibold font-hanken text-muted-foreground">
              {currentConfig.heading}
            </span>

            {/* Double Border Toggle Group */}
            <div className="pr-toggle-double-outer select-none">
              <div className="pr-toggle-double-inner" role="tablist" aria-label="Pull Request States">
                {TAB_CONFIG.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        if (activeTab !== tab.id) {
                          setActiveTab(tab.id);
                          setShowAll(false);
                          playClickSound();
                        }
                      }}
                      className={`px-3 py-1 rounded-[7px] text-xs sm:text-sm font-hanken font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-neutral-900 text-white dark:bg-[#222226] dark:text-white shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200 bg-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pull Requests List */}
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex items-start justify-between gap-4 py-1.5 animate-pulse">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-4 h-4 rounded-full bg-muted shrink-0 mt-1" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3.5 bg-muted/70 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 mt-1">
                    <div className="h-3.5 w-8 bg-muted rounded" />
                    <div className="h-3.5 w-6 bg-muted rounded" />
                    <div className="flex items-center gap-[2px] ml-0.5">
                      {Array.from({ length: 5 }).map((_, bIdx) => (
                        <div key={bIdx} className="w-2 h-2 rounded-[2px] bg-muted" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : hasError ? (
            <div className="py-6 text-sm font-hanken text-muted-foreground">
              Unable to load pull requests right now.
            </div>
          ) : displayedPRs.length === 0 ? (
            <div className="py-6 text-sm font-hanken text-muted-foreground">
              No {activeTab} pull requests found.
            </div>
          ) : (
            <div className="space-y-3">
              {displayedPRs.map((pr, index) => {
                const displayDate = formatMonthYear(pr.mergedAt || pr.closedAt || pr.createdAt);
                return (
                  <a
                    key={`${pr.url}-${index}`}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="group flex items-start justify-between gap-3 sm:gap-4 py-2 px-2.5 -mx-2.5 rounded-xl hover:bg-muted/40 transition-colors duration-200"
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      {renderStateIcon(activeTab)}
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] sm:text-base font-semibold text-foreground font-hanken leading-snug group-hover:text-foreground/85 transition-colors break-words">
                          {pr.title}
                        </p>
                        <p className="text-sm font-hanken text-muted-foreground mt-0.5 truncate">
                          {pr.repository.nameWithOwner}
                          {displayDate ? ` · ${displayDate}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-hanken font-medium text-xs sm:text-sm tabular-nums shrink-0 mt-0.5">
                      <span className="text-[#1A7F37] dark:text-[#3FB950]">+{pr.additions}</span>
                      <span className="text-[#CF222E] dark:text-[#F85149]">-{pr.deletions}</span>
                      <span className="inline-flex items-center gap-[2px] ml-0.5" aria-hidden="true">
                        {getDiffBlocks(pr.additions, pr.deletions).map((block, bIdx) => (
                          <span
                            key={bIdx}
                            className={`w-2 h-2 rounded-[2px] ${
                              block === 'add'
                                ? 'bg-[#2DA44E] dark:bg-[#238636]'
                                : block === 'del'
                                ? 'bg-[#CF222E] dark:bg-[#DA3633]'
                                : 'bg-neutral-100 dark:bg-[#1C2128] border border-neutral-300 dark:border-[#3D444D]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  </a>
                );
              })}

              {currentList.length > 5 && (
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setShowAll((prev) => !prev);
                      playClickSound();
                    }}
                    className="text-sm font-hanken font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    {showAll ? 'Show less' : `Show more (${currentList.length - 5} more)`}
                  </button>
                </div>
              )}
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GitHubPullRequests;
