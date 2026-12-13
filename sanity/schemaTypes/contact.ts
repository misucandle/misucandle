import { defineType, defineField } from "sanity";

export const contact = defineType({
  name: "contact",
  title: "Thông tin liên hệ",
  type: "document",
  fields: [
    defineField({
      name: "intro",
      title: "Lời nhắn",
      description:
        "Đoạn chào hiển thị cạnh tiêu đề. Nên dưới 200 ký tự, tối đa 300.",
      type: "text",
      rows: 4,
      validation: (r) => [
        r.max(300).error("Tối đa 300 ký tự"),
        r.max(200).warning("Nên ngắn hơn 200 ký tự để dễ đọc"),
      ],
    }),
    defineField({
      name: "phone",
      title: "Số điện thoại",
      description: "Ví dụ 0900 000 000. Để trống nếu không muốn hiển thị.",
      type: "string",
      validation: (r) => r.max(20).error("Quá dài"),
    }),
    defineField({
      name: "address",
      title: "Địa chỉ",
      description:
        "Khách bấm vào sẽ mở Google Maps. Để trống nếu không muốn hiển thị.",
      type: "string",
      validation: (r) => r.max(200).error("Tối đa 200 ký tự"),
    }),
    defineField({
      name: "instagramUrl",
      title: "Link Instagram",
      description: "Dán link đầy đủ, ví dụ https://instagram.com/misucandle",
      type: "url",
      validation: (r) => [
        r
          .uri({ scheme: ["https", "http"] })
          .error("Dán link đầy đủ, bắt đầu bằng https://"),
        r
          .custom(
            (v) =>
              !v ||
              String(v).includes("instagram.com") ||
              "Link này không giống link Instagram",
          )
          .warning(),
      ],
    }),
    defineField({
      name: "facebookUrl",
      title: "Link Facebook",
      description: "Dán link đầy đủ, ví dụ https://facebook.com/misucandle",
      type: "url",
      validation: (r) => [
        r
          .uri({ scheme: ["https", "http"] })
          .error("Dán link đầy đủ, bắt đầu bằng https://"),
        r
          .custom(
            (v) =>
              !v ||
              String(v).includes("facebook.com") ||
              String(v).includes("fb.com") ||
              "Link này không giống link Facebook",
          )
          .warning(),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Thông tin liên hệ" }),
  },
});
