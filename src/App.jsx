import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Issues from './components/Issues';
import Articles from './components/Articles';
import Team from './components/Team';
import ReaderModal from './components/ReaderModal';
import Toast from './components/Toast';
import { ArrowUpIcon } from './components/Icons';
import { ARTICLES, ISSUES, TEAM_MEMBERS } from './data/magazineData';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('innovatex-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('innovatex-bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeIssue, setActiveIssue] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('innovatex-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('innovatex-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3000);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleBookmark = (articleId) => {
    setBookmarks((prev) => {
      const exists = prev.includes(articleId);
      const next = exists
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      showToast(exists ? 'Removed from saved articles.' : 'Article saved for later.');
      return next;
    });
  };

  const handleOpenIssue = (issue) => {
    setActiveArticle(null);
    setActiveIssue(issue);
  };

  const handleOpenArticle = (article) => {
    setActiveIssue(null);
    setActiveArticle(article);
  };

  const handleCloseModal = useCallback(() => {
    setActiveIssue(null);
    setActiveArticle(null);
  }, []);

  const handleDownloadIssue = (issue) => {
    const content = [
      `InnovateX Magazine — Issue ${issue.number}: ${issue.title}`,
      `${issue.subtitle}`,
      `Published: ${issue.date} | ${issue.pages} pages`,
      '',
      "Editor's Note:",
      issue.editorsNote,
      '',
      'Table of Contents:',
      ...issue.toc.map((entry) => `${entry.chapter}. ${entry.title} — ${entry.author}`)
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `InnovateX-Issue-${issue.number}-Brief.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded brief for Issue ${issue.number}.`);
  };

  const handleShareArticle = async (article) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#articles`;
    try {
      await navigator.clipboard.writeText(`${article.title} — ${shareUrl}`);
      showToast('Article link copied to clipboard.');
    } catch {
      showToast(`Ready to share: ${article.title}`);
    }
  };

  const handleCopyEmail = async (email, name) => {
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${name}'s email (${email}).`);
    } catch {
      showToast(`${name}: ${email}`);
    }
  };

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        bookmarkCount={bookmarks.length}
      />

      <main>
        <Hero featuredIssue={ISSUES[0]} onReadIssue={handleOpenIssue} />
        <About />
        <Issues
          issues={ISSUES}
          onReadIssue={handleOpenIssue}
          onDownloadIssue={handleDownloadIssue}
        />
        <Articles
          articles={ARTICLES}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onSelectArticle={handleOpenArticle}
        />
        <Team members={TEAM_MEMBERS} onCopyEmail={handleCopyEmail} />
      </main>

      <Footer onNotify={showToast} />

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUpIcon />
      </button>

      <ReaderModal
        key={
          activeArticle
            ? `article-${activeArticle.id}`
            : activeIssue
              ? `issue-${activeIssue.id}`
              : 'closed'
        }
        issue={activeIssue}
        article={activeArticle}
        articles={ARTICLES}
        isBookmarked={activeArticle ? bookmarks.includes(activeArticle.id) : false}
        onToggleBookmark={toggleBookmark}
        onSelectArticle={handleOpenArticle}
        onDownloadIssue={handleDownloadIssue}
        onShareArticle={handleShareArticle}
        onClose={handleCloseModal}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
