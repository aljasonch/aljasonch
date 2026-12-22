"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="backdrop page-head">
      <div className="wrap">
        <h1>Let’s try again.</h1>
        <p className="lede">
          Something went wrong and this page could not load. Try again, or
          return to the home page.
        </p>
        <div className="actions">
          <button className="button" onClick={reset}>
            Try again
          </button>
          <a className="button secondary" href="/">
            Back home
          </a>
        </div>
      </div>
    </div>
  );
}
