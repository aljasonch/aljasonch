import { Journal } from "../../../components/journal";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="wrap page-body">
      <Journal slug={slug} />
    </div>
  );
}
