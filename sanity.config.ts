"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

export default defineConfig({
  name: "default",
  title: "Misu Candle",
  basePath: "/studio", // phải khớp với thư mục app/studio
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title("Nội dung")
          .items([
            orderableDocumentListDeskItem({
              type: "product",
              title: "Sản phẩm",
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: "category",
              title: "Category",
              S,
              context,
            }),
            S.listItem()
              .title("Portfolio")
              .id("portfolio")
              .child(
                S.document().schemaType("portfolio").documentId("portfolio"),
              ),
            S.listItem()
              .title("Thông tin liên hệ")
              .id("contact")
              .child(S.document().schemaType("contact").documentId("contact")),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global"
        ? prev.filter((t) => !["portfolio", "contact"].includes(t.templateId))
        : prev,
  },
});
