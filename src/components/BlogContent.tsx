import { useEffect, useState, useMemo, lazy, Suspense, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  X,
  Loader2,
} from 'lucide-react';
import GiscusComments from './ui/GiscusComments';
import ShareModal from './modals/ShareModal';
import { useBlogReactions } from '../hooks/useBlogReactions';
import { commentService } from '../lib/supabase';
import LoveReactionButton from './ui/LoveReactionButton';
import ReadingProgressPill from './ui/ReadingProgressPill';
import Subscribe from './ui/Subscribe';
import ZoomControls from './ui/ZoomControls';
import BlogReactions from './ui/BlogReactions';
import { loadingTick } from '../lib/sounds';

const mdxModules = import.meta.glob('../content/blog/*.mdx');

// Prism.js imports for syntax highlighting
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';

import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-docker';

import { blogPostsData } from '../data/blogs';

const CodeBlock = ({ children, className }: any) => {
  const language = className ? className.replace('language-', '') : 'text';
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [children, className]);

  const handleCopy = () => {
    loadingTick();
    const textToCopy = codeRef.current?.innerText || (typeof children === 'string' ? children : children?.toString() || '');
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="code-block-wrapper-modern" data-language={language}>
      <div className="code-block-inner">
        <button
          className={`code-copy-btn-modern ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          type="button"
          aria-label="Copy Code"
        >
          {copied ? (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Copied</span>
            </>
          ) : (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
        <pre className="code-enhanced font-['Geist_Mono'] text-[0.875em]">
          <code ref={codeRef} className={className} style={{ fontFamily: "'Geist Mono', monospace" }}>
            {children}
          </code>
        </pre>
      </div>
    </div>
  );
};

const BlogContent = () => {
  const { slug } = useParams();
  const post = slug ? blogPostsData[slug as keyof typeof blogPostsData] : null;

  const MdxContent = useMemo(() => {
    const path = `../content/blog/${slug}.mdx`;
    if (mdxModules[path]) {
      return lazy(mdxModules[path] as any);
    }
    return null;
  }, [slug]);

  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  // Font size zoom functionality
  const [fontSize, setFontSize] = useState<number>(100); // percentage
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState<boolean>(false);


  // Blog reactions hook
  const {
    blogLoves,
    userHasLoved,
    lovingBlog,
    blogLikes,
    userHasLiked,
    likingBlog,
    blogReactionsError,
    handleBlogLove,
    handleBlogLike,
  } = useBlogReactions(slug);



  useEffect(() => {
    // Reset scroll to top instantly
    window.scrollTo(0, 0);

    if (slug && blogPostsData[slug as keyof typeof blogPostsData]) {
      incrementBlogViews();
    }
  }, [slug]);

  const incrementBlogViews = async () => {
    if (!slug) return;
    try {
      await commentService.incrementBlogViews(slug);
    } catch { }
  };



  if (!post) {
    return (
      <div className="pt-20 md:pt-24 pb-16 min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-[#00DC82] hover:underline font-hanken">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <article className="pt-20 md:pt-24 pb-16 min-h-screen bg-background text-foreground">
        <div className="max-w-[690px] mx-auto w-full px-6">
          {/* Back */}
          <div className="mb-6">
            <Link
              to="/blog"
              className="inline-flex items-center text-muted-foreground hover:text-foreground transition font-hanken group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform duration-200" />
              Back to Blog
            </Link>
          </div>

          {/* Image */}
          <div className="mb-6">
            <img
              src={post.image}
              alt={post.title}
              className="w-full"
              style={{
                maxHeight: '500px',
                objectFit: 'contain',
                borderRadius: '16px'
              }}
            />
          </div>
          <div className="mb-6">
            <span className="bg-muted text-muted-foreground px-3 py-1 font-outfit rounded-full text-sm border border-border">
              {post.category}
            </span>
          </div>

          <div className="mb-4">
            <h1 className="text-[2.25em] md:text-[3em] lg:text-[3.5em] font-normal text-foreground leading-[1.1] tracking-[-0.01em] font-['Instrument_Serif']">
              {post.title}
            </h1>
          </div>
          {/* Zoomable Content Wrapper */}
          <div className="blog-zoom-content" style={{ zoom: `${fontSize}%` }}>
            {post.description && (
              <div className="mb-8">
                <p className="font-hanken text-[1em] leading-[1.75em] text-[#737373] dark:text-[#a1a1aa]">
                  {post.description}
                </p>
              </div>
            )}

            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <img
                  src="https://avatars.githubusercontent.com/u/146111647?v=4"
                  alt={post.author}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex flex-col">
                  <span className="text-foreground font-bold">{post.author}</span>
                  <div className="flex items-center gap-1.5 text-xs mt-0.5 text-muted-foreground leading-none">
                    <CalendarDays className="h-4 w-4" />
                    <span className="pt-[1px]">{post.date}</span>
                  </div>
                </div>
              </div>

              <BlogReactions
                blogLoves={blogLoves}
                blogLikes={blogLikes}
                userHasLoved={userHasLoved}
                userHasLiked={userHasLiked}
                lovingBlog={lovingBlog}
                likingBlog={likingBlog}
                onLove={handleBlogLove}
                onLike={handleBlogLike}
                onShare={() => setShowShareModal(true)}
              />
            </div>

            {/* Content */}
            <div
              className="prose max-w-none prose-p:font-hanken prose-p:text-[1em] prose-p:leading-[1.75em] prose-p:text-[#737373] dark:prose-p:text-[#a1a1aa] prose-li:font-hanken prose-li:text-[1em] prose-li:leading-[1.75em] prose-li:text-[#737373] dark:prose-li:text-[#a1a1aa] prose-headings:font-['Instrument_Serif'] prose-headings:font-normal prose-strong:font-bold prose-strong:text-foreground"
            >
              {MdxContent ? (
                <Suspense fallback={<div className="py-12 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>}>
                  <MdxContent
                    components={{
                      pre: (props: any) => {
                        if (props.children && props.children.type === 'code') {
                          return <CodeBlock {...props.children.props} />;
                        }
                        return <pre {...props} />;
                      },
                      img: (props: any) => (
                        <div
                          className="blog-image-wrapper-modern cursor-zoom-in"
                          onClick={() => setActiveImage({ src: props.src, alt: props.alt || 'Blog Image Preview' })}
                        >
                          <img className="image-enhanced" {...props} />
                        </div>
                      ),
                      input: (props: any) => {
                        if (props.type === 'checkbox') {
                          return (
                            <input
                              type="checkbox"
                              defaultChecked={props.checked}
                              className="blog-custom-checkbox"
                            />
                          );
                        }
                        return <input {...props} />;
                      },
                      li: (props: any) => {
                        // Check if this list item contains a checkbox to apply flex layout
                        const hasCheckbox = Array.isArray(props.children) 
                          ? props.children.some((child: any) => child?.props?.type === 'checkbox')
                          : props.children?.props?.type === 'checkbox';
                        
                        return (
                          <li {...props} className={`${props.className || ''} ${hasCheckbox ? 'blog-task-list-item' : ''}`}>
                            {props.children}
                          </li>
                        );
                      }
                    }}
                  />
                </Suspense>
              ) : null}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t font-outfit border-border">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm border border-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Love Reaction Section */}
          <div className="mt-24 mb-20 flex flex-col items-center justify-center">
            {blogReactionsError && (
              <p className="text-red-400 text-sm mb-8">{blogReactionsError}</p>
            )}

            {/* Large Reaction Count - Atmospheric/Watermark Style */}
            <div className="-mb-8 z-0">
              <span className="text-8xl md:text-9xl font-bold text-foreground/10 font-outfit tracking-wider select-none relative z-0">
                {blogLoves}
              </span>
            </div>

            {/* New Reusable Love Button */}
            <div className="relative z-10">
              <LoveReactionButton
                initialCount={blogLoves}
                onLove={handleBlogLove}
                isLoved={userHasLoved}
                isLoading={lovingBlog}
              />
            </div>
          </div>

          {/* Subscribe Now Section */}
          <div className="mt-12 mb-6">
            <Subscribe postTitle={post.title} />
          </div>

          {/* Comments */}
          <div>
            <GiscusComments slug={slug || ''} />
          </div>
        </div>
      </article>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title={post?.title || ''}
        slug={slug || ''}
      />

      {/* Zoom Controls (Desktop Side Panel & Mobile Sheet) */}
      <ZoomControls
        fontSize={fontSize}
        setFontSize={setFontSize}
        isMobileSheetOpen={isMobileSheetOpen}
        setIsMobileSheetOpen={setIsMobileSheetOpen}
        isHidden={showShareModal}
      />


      {/* Floating Reading Progress Pill */}
      <ReadingProgressPill postTitle={post.title} isHidden={isMobileSheetOpen || showShareModal} />

      {/* Image Lightbox Overlay Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-12 animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          {/* Close Button in Top Right */}
          <button
            className="absolute top-6 right-6 p-2.5 rounded-lg border border-white/15 bg-black/50 text-neutral-300 hover:text-white transition duration-200 shadow-lg hover:scale-105"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage(null);
            }}
            title="Close Preview"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Centered Image */}
          <div className="relative max-w-5xl max-h-[75vh] w-full flex justify-center items-center">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-w-full max-h-[75vh] object-contain rounded-xl border border-white/10 shadow-2xl animate-scale-up"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Bottom Caption Pill */}
          <div className="absolute bottom-8 flex justify-center w-full px-4 animate-slide-up">
            <div className="bg-card/90 border border-border rounded-full px-5 py-2 flex items-center gap-2.5 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-[#00DC82] animate-pulse"></span>
              <span className="text-sm font-hanken text-foreground font-medium">
                {activeImage.alt}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogContent;
