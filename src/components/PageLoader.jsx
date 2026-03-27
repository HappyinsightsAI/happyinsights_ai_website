/**
 * Suspense fallback shown while a lazy-loaded route chunk is being fetched.
 * Keep this tiny — it ships in the main bundle and is the first thing shown.
 */
export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <div className="page-loader__spinner" aria-hidden="true" />
    </div>
  );
}
