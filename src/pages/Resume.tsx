import { useState, useCallback, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Download } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { SectionButton } from '../components/ui/SectionButton';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const Resume = () => {
  const [showFallback, setShowFallback] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const pdfUrl = '/assets/Dhrubaraj-Resume.pdf';

  const googleDriveEmbedUrl =
    'https://drive.google.com/file/d/1F4bYZ9lgLXF2qEZ9XCLXkqJntEcHAfNL/preview';

  const pdfDownloadUrl =
    'https://drive.google.com/uc?export=download&id=1F4bYZ9lgLXF2qEZ9XCLXkqJntEcHAfNL';

  const onDocumentLoadSuccess = useCallback(() => {
    // Gradually remove blur after a short delay
    setTimeout(() => {
      setIsLoaded(true);
    }, 300);
  }, []);

  const onDocumentLoadError = useCallback(() => {
    setShowFallback(true);
    setIsLoaded(true);
  }, []);

  const handleDownload = () => {
    const device = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
      ? 'Mobile'
      : 'Desktop';

    fetch('/api/notify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      keepalive: true,
      body: JSON.stringify({
        type: 'resume_download',
        device,
        referrer: document.referrer || undefined,
      }),
    }).catch(() => {});

    const link = document.createElement('a');
    link.href = pdfDownloadUrl;
    link.download = 'Dhrubaraj_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background pt-20 md:pt-28 pb-16">
      <div className="max-w-[690px] mx-auto w-full px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-left mb-12">
            <h4 className="text-3xl md:text-4xl font-bold font-outfit mb-3 text-foreground">
              Resume
            </h4>
            <p className="text-muted-foreground mt-2 font-poppins text-sm md:text-base">
              My professional resume and experience overview.
            </p>
          </div>
        </ScrollReveal>

        {/* Resume Viewer */}
        <ScrollReveal delay={0.1}>
          <div className="w-full flex justify-center">
            <div ref={containerRef} className="relative bg-white rounded-lg shadow-2xl border border-border overflow-hidden w-full">
              {showFallback ? (
                <iframe
                  src={googleDriveEmbedUrl}
                  className="w-full h-[65vh] sm:h-[90vh] border-0"
                  title="Resume Viewer"
                  allowFullScreen
                />
              ) : (
                <>
                  <div
                    className={`absolute inset-0 z-10 bg-background/80 backdrop-blur-md transition-all duration-1000 ease-out ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                      }`}
                  >
                    <div className="flex items-center justify-center h-full w-full">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mx-auto mb-4"></div>
                        <p className="text-muted-foreground font-medium">Loading resume...</p>
                      </div>
                    </div>
                  </div>
                  <Document
                    file={pdfUrl}
                    onLoadSuccess={onDocumentLoadSuccess}
                    onLoadError={onDocumentLoadError}
                    loading={
                      <div className="flex items-center justify-center h-[65vh] sm:h-[90vh] w-full">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-foreground mx-auto mb-4"></div>
                          <p className="text-muted-foreground">Loading resume...</p>
                        </div>
                      </div>
                    }
                    className="flex justify-center"
                  >
                    {containerWidth > 0 && (
                      <Page
                        pageNumber={1}
                        width={containerWidth}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        className={`transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                      />
                    )}
                  </Document>
                </>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Download Button */}
        <ScrollReveal delay={0.15}>
          <div className="text-center mt-8 sm:mt-12">
            <SectionButton
              onClick={handleDownload}
              text="Download Resume"
              icon={<Download className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />}
              className="text-base sm:text-sm py-2 sm:py-1.5"
            />
          </div>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mt-6 sm:mt-8">
            <p className="text-sm text-muted-foreground font-satoshi">
              Resume last updated: January 2026
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Resume;
