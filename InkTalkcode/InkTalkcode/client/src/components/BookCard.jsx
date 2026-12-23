import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaStar, FaTimes } from 'react-icons/fa';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const [showSynopsis, setShowSynopsis] = useState(false);
  const reviews = useSelector((state) =>
    state.reviews.reviews.filter((r) => r.bookId === book.id)
  );

  const { avg, count } = useMemo(() => {
    if (!reviews.length) return { avg: 0, count: 0 };
    const sum = reviews.reduce((s, r) => s + r.rating, 0);
    return { avg: sum / reviews.length, count: reviews.length };
  }, [reviews]);

  const openSynopsis = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setShowSynopsis(true);
  };

  const closeSynopsis = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setShowSynopsis(false);
  };

  const goToDetails = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setShowSynopsis(false);
    navigate(`/book/${book.id}`);
  };

  const synopsisText = book.synopsis || book.description || 'No synopsis available.';

  return (
    <>
      <article
        className="book-card discover-card"
        role="button"
        tabIndex={0}
        onClick={openSynopsis}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openSynopsis(e);
          }
        }}
      >
        <div className="book-cover-stage">
          {book.cover ? (
            <img src={book.cover} alt={book.title} />
          ) : (
            <div className="cover-placeholder">{book.title.slice(0, 1)}</div>
          )}
        </div>
        <div className="book-card-body">
          <div className="book-card-meta">
            <p className="book-genre">{book.category}</p>
            <h3>{book.title}</h3>
            <p className="book-author">{book.author}</p>
            <p className="book-desc">{book.description}</p>
            <p className="book-rating">
              <FaStar /> {avg ? avg.toFixed(1) : '—'} / 5
              <span>
                {' '}
                • {count} {count === 1 ? 'review' : 'reviews'}
              </span>
            </p>
          </div>
        </div>
      </article>

      {showSynopsis &&
        createPortal(
          <div
            className="synopsis-overlay"
            role="presentation"
            onClick={closeSynopsis}
          >
            <div
              className="synopsis-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="synopsis-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="synopsis-close"
                aria-label="Close"
                onClick={closeSynopsis}
              >
                <FaTimes />
              </button>
              <h3 id="synopsis-title">{book.title}</h3>
              <p className="synopsis-author">by {book.author}</p>
              <div className="synopsis-body">
                <p>{synopsisText}</p>
              </div>
              <div className="synopsis-actions">
                <button type="button" className="btn-secondary-ink" onClick={closeSynopsis}>
                  Close
                </button>
                <button type="button" className="btn-primary-ink" onClick={goToDetails}>
                  View full details
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default BookCard;