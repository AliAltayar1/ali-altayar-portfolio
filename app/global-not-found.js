import en from "@/messages/en.json";
import NotFound from "./[locale]/not-found";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata = { title: `404 | ${en.notFound.title}` };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fonts}>
      <body>
        <NotFound />
      </body>
    </html>
  );
}
