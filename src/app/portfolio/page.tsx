import type { Metadata } from "next";
import ProjectList from "@/components/project-list";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Full-stack applications, freelance websites, and community projects by Jason Christian.",
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  return (
    <>
      <header className="backdrop page-head">
        <div className="wrap">
          <h1>
            <span className="tight">Ideas, made</span>
            <br />
            <span className="wide">useful.</span>
          </h1>
          <p className="lede">
            A selection of things I’ve built, from business tools to community
            platforms. Different challenges. The same attention to detail.
          </p>
        </div>
      </header>
      <div className="wrap page-body">
        <ProjectList />
      </div>
    </>
  );
}
