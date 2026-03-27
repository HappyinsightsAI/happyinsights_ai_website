/**
 * TASK 1.2 — WebP format with lazy loading and explicit width/height
 * TASK 1.3 — Standard img optimization pattern for plain React + Vite
 *
 * WHY THIS MATTERS:
 *  • WebP is ~30% smaller than JPEG and ~26% smaller than PNG at equal quality.
 *  • loading="lazy" defers off-screen images, cutting initial page payload.
 *  • Explicit width + height let the browser reserve layout space before the
 *    image loads, eliminating Cumulative Layout Shift (CLS).
 *  • The <picture> + <source type="image/webp"> pattern provides a JPEG/PNG
 *    fallback for older browsers that don't support WebP (< 5% of users).
 *  • The LCP hero image should NOT use loading="lazy" — it must load eagerly
 *    (and be preloaded in <head>) to maximise LCP score.
 *
 * CONVERTING IMAGES TO WEBP (run once in your project):
 *   # Using cwebp (Google's official encoder):
 *   cwebp -q 80 src/assets/hero.jpg -o public/images/hero.webp
 *
 *   # Using Sharp via Node.js:
 *   npx sharp-cli --input "src/assets/**/*.{jpg,png}" \
 *     --output "public/images/" \
 *     --format webp --quality 80
 *
 *   # Or use Squoosh (https://squoosh.app) in the browser for one-offs.
 *
 * USAGE:
 *   // Above-the-fold / LCP image — load eagerly, no lazy
 *   <OptimizedImage
 *     src="/images/hero-dashboard.webp"
 *     fallbackSrc="/images/hero-dashboard.jpg"
 *     alt="HappyInsights dashboard showing YouTube comment analytics"
 *     width={960}
 *     height={600}
 *     priority   // <-- pass this prop for the LCP image
 *   />
 *
 *   // Below-the-fold image — lazy load
 *   <OptimizedImage
 *     src="/images/feature-sentiment.webp"
 *     fallbackSrc="/images/feature-sentiment.jpg"
 *     alt="Sentiment analysis chart"
 *     width={480}
 *     height={320}
 *   />
 */

/**
 * @param {object}  props
 * @param {string}  props.src           - Path to the WebP image
 * @param {string}  [props.fallbackSrc] - Path to the JPEG/PNG fallback
 * @param {string}  props.alt           - Alt text (required; pass "" for decorative images)
 * @param {number}  props.width         - Intrinsic width in px (prevents layout shift)
 * @param {number}  props.height        - Intrinsic height in px (prevents layout shift)
 * @param {boolean} [props.priority]    - true = eager load (use for LCP image only)
 * @param {string}  [props.sizes]       - Responsive sizes hint, e.g. "(max-width:768px) 100vw, 50vw"
 * @param {string}  [props.className]   - CSS class for the <img> element
 * @param {string}  [props.style]       - Inline styles for the wrapper
 */
export default function OptimizedImage({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  priority = false,
  sizes,
  className,
  style,
}) {
  return (
    /*
     * <picture> lets the browser pick the best source.
     * The browser tries each <source> in order; if none match it falls
     * back to the <img> src. Older Safari/IE will skip the WebP source
     * and use the JPEG/PNG fallback automatically.
     */
    <picture style={style}>
      {/* WebP source — served to all modern browsers */}
      {src && (
        <source
          srcSet={src}
          type="image/webp"
          {...(sizes && { sizes })}
        />
      )}

      {/*
       * Fallback <img>:
       *  - src       = JPEG/PNG for browsers without WebP support
       *  - alt       = descriptive text (or "" for decorative)
       *  - width     = intrinsic width  → prevents layout shift (CLS)
       *  - height    = intrinsic height → prevents layout shift (CLS)
       *  - loading   = "lazy" defers off-screen images;
       *                "eager" (default) is used for the LCP hero image
       *  - decoding  = "async" lets the browser decode off the main thread
       *  - fetchPriority = "high" tells the browser to prioritise
       *                    downloading the LCP image above other resources
       */}
      <img
        src={fallbackSrc || src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  );
}
