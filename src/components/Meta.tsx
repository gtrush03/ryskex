import { useEffect } from "react";

type MetaProps = {
  title?: string;
  description?: string;
  ogImage?: string;
};

/**
 * Meta — side-effect-only component that sets document.title
 * and upserts the relevant <meta> tags on mount / prop change.
 *
 * Usage:
 *   <Meta title="Platform · RYSKEX" description="..." />
 */
export default function Meta({ title, description, ogImage }: MetaProps) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const previousTitle = document.title;
    if (title) document.title = title;

    const url =
      typeof window !== "undefined" && window.location
        ? window.location.href
        : "";

    type TagSpec =
      | { kind: "name"; key: string; value?: string }
      | { kind: "property"; key: string; value?: string };

    const tags: TagSpec[] = [
      { kind: "name", key: "description", value: description },
      { kind: "property", key: "og:title", value: title },
      { kind: "property", key: "og:description", value: description },
      { kind: "property", key: "og:url", value: url },
      { kind: "property", key: "og:type", value: "website" },
      { kind: "property", key: "og:image", value: ogImage },
      { kind: "name", key: "twitter:card", value: "summary_large_image" },
      { kind: "name", key: "twitter:title", value: title },
      { kind: "name", key: "twitter:description", value: description },
      { kind: "name", key: "twitter:image", value: ogImage },
    ];

    const created: HTMLMetaElement[] = [];

    for (const tag of tags) {
      if (!tag.value) continue;
      const selector =
        tag.kind === "name"
          ? `meta[name="${tag.key}"]`
          : `meta[property="${tag.key}"]`;
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        if (tag.kind === "name") el.setAttribute("name", tag.key);
        else el.setAttribute("property", tag.key);
        document.head.appendChild(el);
        created.push(el);
      }
      el.setAttribute("content", tag.value);
    }

    return () => {
      // Restore previous title; remove any tags we created.
      // (We intentionally leave pre-existing tags in place — only the most
      // recent mounted <Meta /> "owns" the page meta during its lifetime.)
      document.title = previousTitle;
      for (const el of created) {
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }, [title, description, ogImage]);

  return null;
}
