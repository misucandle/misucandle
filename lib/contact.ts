export type ContactInput = {
  intro?: string | null;
  phone?: string | null;
  address?: string | null;
  instagramUrl?: string | null;
  facebookUrl?: string | null;
};

export type ContactRow = {
  title: string;
  value: string;
  href: string;
  external: boolean;
};

export type ContactData = {
  intro: string | null;
  rows: ContactRow[];
};

// Placeholder: chỉ dùng khi khách CHƯA Publish document "Thông tin liên hệ" lần nào
export const CONTACT_DEFAULTS: ContactInput = {
  intro:
    "Bạn muốn đặt nến theo yêu cầu, hỏi về sản phẩm hay ghé thăm xưởng? Hãy liên hệ với Misu Candle qua các kênh dưới đây.",
  phone: "0900 000 000",
  address: "123 Đường ABC, Phường X, Quận Y, TP. Hồ Chí Minh",
  instagramUrl: "https://instagram.com/misucandle",
  facebookUrl: "https://facebook.com/misucandle",
};

const clean = (s?: string | null) => s?.trim() || "";

function instagramLabel(url: string) {
  try {
    const handle = new URL(url).pathname.split("/").filter(Boolean)[0];
    return handle ? `@${handle}` : url;
  } catch {
    return url;
  }
}

function facebookLabel(url: string) {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "")}${u.pathname.replace(/\/$/, "")}`;
  } catch {
    return url;
  }
}

export function buildContact(input: ContactInput): ContactData {
  const phone = clean(input.phone);
  const address = clean(input.address);
  const instagram = clean(input.instagramUrl);
  const facebook = clean(input.facebookUrl);

  const rows: ContactRow[] = [];

  if (phone) {
    rows.push({
      title: "Điện thoại",
      value: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
      external: false,
    });
  }
  if (address) {
    rows.push({
      title: "Địa chỉ",
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      external: true,
    });
  }
  if (instagram) {
    rows.push({
      title: "Instagram",
      value: instagramLabel(instagram),
      href: instagram,
      external: true,
    });
  }
  if (facebook) {
    rows.push({
      title: "Facebook",
      value: facebookLabel(facebook),
      href: facebook,
      external: true,
    });
  }

  return { intro: clean(input.intro) || null, rows };
}
