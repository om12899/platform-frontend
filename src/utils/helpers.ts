export const sanitizeLinks = (content: string) => {
  // Create a DOM parser to parse the content
  const parser = new DOMParser();
  const doc = parser.parseFromString(content, "text/html");

  // Find all anchor elements and sanitize their href attribute
  const anchors = doc.querySelectorAll("a");
  anchors.forEach((anchor) => {
    const href = anchor.getAttribute("href");

    // Skip anchors that contain email addresses or telephone numbers
    const isEmailOrPhone = /^(mailto:|tel:|.+@.+\..+)$/.test(href || "");

    // If href is present and doesn't start with http/https and isn't email or phone
    if (href && !/^https?:\/\//i.test(href) && !isEmailOrPhone) {
      anchor.setAttribute("href", `https://${href}`);
    }
  });

  // Serialize the document back to a string
  return doc.body.innerHTML;
};

export const getFileBlobFromUrl = async (url: string) => {
  if (
    !url ||
    !/^https?:\/\//i.test(url) ||
    !url.includes(".") ||
    !url.includes("/") ||
    !url.split("/").pop()?.includes(".")
  ) {
    return null;
  }

  const fileName = url.split("/").pop() as string;
  const response = await fetch(url);
  const blob = await response.blob();
  if (blob) {
    return new File([blob], fileName, { type: "image/webp" });
  }
  return null;
};

export const generateMemberWebPdfUrl = (url: string, slug: string): string => {
  const dirname = url.split("/")[3];

  if (!dirname) {
    return "";
  }

  const memberWebUrls: {
    [key: string]: string;
  } = {
    cmsdev: "https://devmw.ccapsys.com",
    cmsdev02: "https://dev02mw.ccapsys.com",
    cmsint: "https://ccapsys.com",
    cmsqa: "https://qamw.ccapsys.com",
    cmsqa02: "https://qa02mw.ccapsys.com",
    cmsuat: "https://uatmw.ccapsys.com",
    cmswadev: "https://wadevmw.ccapsys.com",
    cmswaqa: "https://waqamw.ccapsys.com",
    sacmsccap: "https://visoryhealth.com",
  } as const;

  return memberWebUrls[dirname] + "/pdfs/" + slug + ".pdf";
};
