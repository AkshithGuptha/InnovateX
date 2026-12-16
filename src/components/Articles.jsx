import { useMemo, useState } from 'react';
import {
  ArrowRightIcon,
  BookmarkIcon,
  CloseIcon,
  SearchIcon
} from './Icons';
import './Articles.css';

const COVER_STYLES = [
  'linear-gradient(135deg, #2563EB, #1E3A8A)',
  'linear-gradient(135deg, #059669, #064E3B)',
  'linear-gradient(135deg, #7C3AED, #4C1D95)',
  'linear-gradient(135deg, #0284C7, #0F172A)',
  'linear-gradient(135deg, #0D9488, #134E4A)',
  'linear-gradient(135deg, #6366F1, #312E81)'
];

const Articles = ({
  articles,
  bookmarks,
  onToggleBookmark,
  onSelectArticle
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((item) => item.category)));
    return ['All', ...unique, ...(bookmarks.length > 0 ? ['Saved'] : [])];
  }, [articles, bookmarks.length]);

  const activeCategory =
    selectedCategory === 'Saved' && bookmarks.length === 0
      ? 'All'
      : selectedCategory;

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Saved'
          ? bookmarks.includes(article.id)
          : article.category === activeCategory;

      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [articles, activeCategory, bookmarks, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section className="articles section-padding" id="articles">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Editorial Deep Dives</span>
          <h2 className="section-title">
            Featured <span>Articles</span>
          </h2>
          <p className="section-subtitle">
            Research briefings, technical essays, and field reports from across the frontier.
          </p>
        </div>

        <div className="articles-controls">
          <div className="category-tabs" role="tablist" aria-label="Filter articles by topic">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`category-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'Saved' ? `Saved (${bookmarks.length})` : category}
              </button>
            ))}
          </div>

          <div className="article-search">
            <span className="search-icon">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search topics, authors..."
              aria-label="Search articles"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="articles-empty">
            <p>No articles match your current filter.</p>
            <button type="button" className="btn btn-outline" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="articles-grid">
            {filteredArticles.map((article, idx) => {
              const isBookmarked = bookmarks.includes(article.id);
              const gradient = COVER_STYLES[(article.id - 1) % COVER_STYLES.length];

              return (
                <article key={article.id} className="article-card">
                  <div
                    className="article-image"
                    onClick={() => onSelectArticle(article)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectArticle(article);
                      }
                    }}
                    aria-label={`Read ${article.title}`}
                  >
                    <div
                      className="article-placeholder-img"
                      style={{ background: gradient }}
                    >
                      <span className="article-index">0{idx + 1}</span>
                      <span className="article-cover-tag">{article.category}</span>
                    </div>
                    <button
                      type="button"
                      className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleBookmark(article.id);
                      }}
                      aria-label={
                        isBookmarked
                          ? `Remove ${article.title} from saved`
                          : `Save ${article.title}`
                      }
                    >
                      <BookmarkIcon filled={isBookmarked} />
                    </button>
                  </div>

                  <div className="article-content">
                    <div className="article-meta">
                      <span className="article-category">{article.category}</span>
                      <span className="article-read-time">
                        {article.date} &middot; {article.readTime}
                      </span>
                    </div>

                    <h3>
                      <button
                        type="button"
                        className="article-title-btn"
                        onClick={() => onSelectArticle(article)}
                      >
                        {article.title}
                      </button>
                    </h3>

                    <p>{article.excerpt}</p>

                    <div className="article-footer">
                      <span className="article-author">By {article.author}</span>
                      <button
                        type="button"
                        className="read-more"
                        onClick={() => onSelectArticle(article)}
                      >
                        Read Article
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Articles;
