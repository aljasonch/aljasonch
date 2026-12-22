import Link from "next/link";

export default function NotFound() {
  return (
    <div className="backdrop page-head">
      <div className="wrap missing">
        <div>
          <h1>
            Nothing here.
            <br />
            Yet.
          </h1>
          <p className="lede">
            404, a wrong turn. The page may have moved. Let’s get you back to
            the work.
          </p>
          <Link className="button" href="/">
            Back home
          </Link>
        </div>
        <div className="empty-print" aria-hidden="true" />
      </div>
    </div>
  );
}
