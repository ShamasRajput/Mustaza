import { TopicTemplate } from "@/components/pages/TopicTemplate";
import { topicPages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const page = topicPages["fbr-digital-invoicing"];

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function Page() {
  return <TopicTemplate page={page} />;
}
