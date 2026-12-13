import { defineType, defineField } from "sanity";

export const portfolio = defineType({
  name: "portfolio",
  title: "Portfolio",
  type: "document",
  groups: [
    { name: "intro", title: "Giới thiệu", default: true },
    { name: "images", title: "Ảnh" },
  ],
  fields: [
    defineField({
      name: "introImage",
      title: "Ảnh giới thiệu (ngang)",
      description:
        "Nên dùng ảnh ngang tỉ lệ 3:2, rộng tối thiểu 1200px. Kéo điểm focus vào phần quan trọng.",
      type: "image",
      options: { hotspot: true },
      group: "intro",
      fields: [
        defineField({
          name: "alt",
          title: "Mô tả ảnh (alt)",
          type: "string",
          description: "Tuỳ chọn. Để trống sẽ dùng tiêu đề.",
        }),
      ],
    }),
    defineField({
      name: "introTitle",
      title: "Tiêu đề",
      description: "Nên 20 đến 40 ký tự, tối đa 50.",
      type: "string",
      group: "intro",
      validation: (r) => r.max(50).error("Tiêu đề tối đa 50 ký tự"),
    }),
    defineField({
      name: "introText",
      title: "Đoạn giới thiệu",
      description:
        "Nên 250 đến 450 ký tự, tối đa 600. Xuống dòng để tách đoạn.",
      type: "text",
      rows: 8,
      group: "intro",
      validation: (r) => [
        r.max(600).error("Tối đa 600 ký tự"),
        r.max(450).warning("Nên ngắn hơn 450 ký tự để dễ đọc"),
      ],
    }),
    defineField({
      name: "images",
      title: "Ảnh Portfolio",
      description:
        "Kéo thả nhiều ảnh cùng lúc. Kéo ảnh để đổi thứ tự, thứ tự này là thứ tự hiển thị trên web.",
      type: "array",
      options: { layout: "grid" },
      group: "images",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "caption",
              title: "Chú thích",
              type: "string",
              description: "Tuỳ chọn. Hiện khi rê chuột vào ảnh.",
            }),
            defineField({
              name: "alt",
              title: "Mô tả ảnh (alt)",
              type: "string",
              description: "Tuỳ chọn. Để trống sẽ dùng chú thích.",
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Portfolio" }),
  },
});
