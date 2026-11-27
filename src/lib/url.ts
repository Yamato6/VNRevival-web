/** A site path ("/manual/") with the deploy base in front. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export const GITHUB = {
  vnrevival: "https://github.com/Yamato6/VNRevival",
  vntools: "https://github.com/Yamato6/VNTools-rs",
};
