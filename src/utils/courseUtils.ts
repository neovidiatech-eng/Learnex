export const toPreviewUrl = (val: any): string | null => {
  if (!val) return null;
  if (val instanceof File) return URL.createObjectURL(val);
  if (val instanceof FileList) {
    return val.length > 0 ? URL.createObjectURL(val[0]) : null;
  }
  if (typeof val === "string" && val.trim()) {
    let str = val.trim();
    if (str.startsWith("blob:") || str.startsWith("data:")) return str;

    if (str.includes("learnx.agro-plus.net")) {
      str = str.replace(/^https?:\/\/learnx\.agro-plus\.net/, "");
    }

    if (str.startsWith("http://") || str.startsWith("https://")) {
      return str;
    }

    if (str.startsWith("/uploads/")) return str;
    if (str.startsWith("uploads/")) return `/${str}`;
    return `/uploads/courses/${str.replace(/^\//, "")}`;
  }
  return null;
};

export const parseWhatYouWillLearn = (rawLearn: any): string[] => {
  if (Array.isArray(rawLearn)) return rawLearn;
  if (typeof rawLearn === "string" && rawLearn.trim()) {
    try {
      const parsed = JSON.parse(rawLearn);
      return Array.isArray(parsed) ? parsed : [rawLearn];
    } catch {
      return [rawLearn];
    }
  }
  return [];
};
