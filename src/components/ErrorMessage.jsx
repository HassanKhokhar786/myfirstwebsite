function ErrorMessage({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="state-box" role="alert">
      <div className="state-icon error">!</div>
      <h2>{title}</h2>
      <p>{message || 'We could not load data right now. Please try again.'}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
