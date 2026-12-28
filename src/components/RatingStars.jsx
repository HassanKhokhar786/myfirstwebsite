function RatingStars({ rate = 0, count = 0 }) {
  const rounded = Math.round(rate);

  return (
    <div className="rating-row" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rounded ? 'star-filled' : ''}>
            ★
          </span>
        ))}
      </span>
      <span>
        {Number(rate).toFixed(1)} ({count})
      </span>
    </div>
  );
}

export default RatingStars;
