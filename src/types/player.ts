export type PlayerPost = {
  id?: string;
  player: string;
  platform: "instagram" | "twitter" | "tiktok";
  caption: string;
  image_url?: string;
  post_url?: string;
  location?: string | null;
  category?: "tour" | "vacation" | "home" | "unknown";
  created_at?: string;
};
