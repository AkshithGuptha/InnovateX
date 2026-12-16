import { useEffect, useRef, useState } from 'react';
import {
  ArrowRightIcon,
  BookmarkIcon,
  CloseIcon,
  DownloadIcon,
  ShareIcon
} from './Icons';
import './ReaderModal.css';

const ReaderModal = ({
  issue,
  article,
  articles,
  isBookmarked,
  onToggleBookmark,
  onSelectArticle,
  onDownloadIssue,
  onShareArticle,
  onClose
}) => {
  const [readProgress, setReadProgress] = useState(0);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!issue && !article) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [issue, article, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [article?.id, issue?.id]);

  if (!issue && !article) return null;

  const handleScroll = (event) => {
    const el = event.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const currentIndex = article
    ? articles.findIndex((item) => item.id === article.id)
    : -1;
  const nextArticle =
    currentIndex >= 0 ? articles[(currentIndex + 1) % articles.length] : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={article ? article.title : issue.title}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {article && (
          <div className="modal-progress-track" aria-hidden="true">
            <div
              className="modal-progress-bar"
              style={{ width: `${readProgress}%` }}
            />
          </div>
        )}

        <div className="modal-topbar">
          <div className="modal-topbar-meta">
            {article ? (
              <>
                <span className="modal-pill">{article.category}</span>
                <span className="modal-muted">{article.readTime}</span>
              </>
            ) : (
              <>
                <span className="modal-pill">Issue {issue.number}</span>
                <span className="modal-muted">
                  {issue.date} &middot; {issue.pages} pages
                </span>
              </>
            )}
          </div>

          <div className="modal-topbar-actions">
            {article && (
              <>
                <button
                  type="button"
                  className={`modal-icon-btn ${isBookmarked ? 'active' : ''}`}
                  onClick={() => onToggleBookmark(article.id)}
                  aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
                  title={isBookmarked ? 'Saved' : 'Save article'}
                >
                  <BookmarkIcon filled={isBookmarked} />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => onShareArticle(article)}
                  aria-label="Share article link"
                  title="Copy article link"
                >
                  <ShareIcon />
                </button>
              </>
            )}
            <button
              type="button"
              className="modal-icon-btn"
              onClick={onClose}
              aria-label="Close reader"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="modal-scroll-area" ref={bodyRef} onScroll={handleScroll}>
          {article ? (
            <article className="reader-article">
              <header className="reader-article-header">
                <h2>{article.title}</h2>
                <p className="reader-excerpt">{article.excerpt}</p>
                <div className="reader-author-row">
                  <div className="reader-avatar">
                    {article.author
                      .split(' ')
                      .filter((part) => !part.includes('.'))
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <strong>{article.author}</strong>
                    <span>
                      {article.authorRole} &middot; {article.date}
                    </span>
                  </div>
                </div>
              </header>

              <div className="reader-takeaways">
                <h3>Key Takeaways</h3>
                <ul>
                  {article.takeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="reader-prose">
                {article.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {nextArticle && (
                <div className="reader-next-bar">
                  <div>
                    <span className="modal-muted">Up Next</span>
                    <h4>{nextArticle.title}</h4>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectArticle(nextArticle)}
                  >
                    Read Next
                    <ArrowRightIcon />
                  </button>
                </div>
              )}
            </article>
          ) : (
            <div className="reader-issue">
              <div
                className="reader-issue-banner"
                style={{ background: issue.gradient }}
              >
                <span className="reader-issue-num">Volume {issue.number}</span>
                <h2>{issue.title}</h2>
                <p>{issue.subtitle}</p>
              </div>

              <div className="reader-issue-note">
                <h3>Editor&apos;s Note</h3>
                <p>{issue.editorsNote}</p>
              </div>

              <div className="reader-toc">
                <h3>Inside This Issue</h3>
                <div className="reader-toc-list">
                  {issue.toc.map((entry) => {
                    const linkedArticle = entry.articleId
                      ? articles.find((item) => item.id === entry.articleId)
                      : null;

                    return (
                      <div key={entry.chapter} className="reader-toc-item">
                        <span className="toc-chapter">{entry.chapter}</span>
                        <div className="toc-info">
                          <strong>{entry.title}</strong>
                          <span>By {entry.author}</span>
                        </div>
                        {linkedArticle ? (
                          <button
                            type="button"
                            className="btn btn-outline toc-btn"
                            onClick={() => onSelectArticle(linkedArticle)}
                          >
                            Read
                            <ArrowRightIcon />
                          </button>
                        ) : (
                          <span className="toc-print-only">Print Feature</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="reader-issue-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onDownloadIssue(issue)}
                >
                  <DownloadIcon />
                  Download Edition Brief
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReaderModal;
