import { languages } from "@/lib/site";

export default function sitemap() {
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
