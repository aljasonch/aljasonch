import type { Metadata } from "next";
import { Admin } from "../../components/admin";

export const metadata: Metadata = {
  title: "Journal admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <header className="backdrop page-head">
        <div className="wrap">
          <h1>Writing room.</h1>
        </div>
      </header>
      <div className="wrap page-body">
        <Admin />
      </div>
    </>
  );
}
