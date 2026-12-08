import { currentSpotlight } from "../src/data/spotlight";

// Choose at request time so that campaign changes also work without JavaScript or a rebuild.
export const onRequestGet: PagesFunction = async ({ next }) => {
  const page = await next();
  if (page.status !== 200 || !page.headers.get("content-type")?.includes("text/html")) return page;

  const active = currentSpotlight(Date.now());
  const result = new HTMLRewriter().on("[data-spotlight-edition]", {
    element(element) {
      if (element.getAttribute("data-spotlight-edition") === active) element.removeAttribute("hidden");
      else element.remove();
    },
  }).transform(page);
  result.headers.delete("ETag");
  result.headers.set("Cache-Control", "no-store");
  return result;
};
