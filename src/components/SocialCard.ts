import { createElement as h } from "react";
import { SITE } from "@/data/site";

export interface Card {
  label: string;
  title: string;
  description: string;
  footer: string;
}

export function SocialCard({ label, title, description, footer }: Card) {
  return h("div", { style: {
    display: "flex", flexDirection: "column", width: "100%", height: "100%",
    padding: "52px 70px", fontFamily: "Geist", backgroundColor: "#fafafa", color: "#19191c",
  } },
    h("div", { style: { display: "flex", alignItems: "center", gap: 18, fontSize: 25 } },
      h("div", { style: {
        display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56,
        borderRadius: 13, background: "#19191c", color: "#fafafa", fontWeight: 600,
      } }, "SK"),
      new URL(SITE.url).hostname,
    ),
    h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 } },
      h("div", { style: { fontSize: 19, letterSpacing: 3, textTransform: "uppercase", color: "#65656c" } }, label),
      h("div", { style: { fontSize: title.length > 55 ? 58 : 78, fontWeight: 600, letterSpacing: -3, lineHeight: 1.08, marginTop: 14, lineClamp: 2 } }, title),
      h("div", { style: { fontSize: 30, lineHeight: 1.32, color: "#56565c", marginTop: 16, lineClamp: 2 } }, description),
    ),
    h("div", { style: { display: "flex", borderTop: "2px solid #dddddf", paddingTop: 21, color: "#56565c", fontSize: 22 } }, footer),
  );
}
