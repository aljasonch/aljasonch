import type { Metadata } from "next";
import { Journal } from "../../components/journal";

export const metadata: Metadata = { title: "Journal" };

export default function BlogPage() {
  return (
    <>
      <header className="backdrop page-head">
        <div className="wrap">
          <h1>The journal.</h1>
          <p className="lede">
            Notes from the work: ideas, experiments, and lessons from building
            things for the web.
          </p>
        </div>
      </header>
      <div className="wrap page-body">
        <Journal />
      </div>
    </>
  );
}
