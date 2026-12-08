export type Project = { id:number; title:string; description:string; technologies:string[]; image:string; github_url:string; demo_url:string; featured:number };
export type Skill = { id:number; name:string; category:string };
export type Settings = { name:string; title:string; intro:string; about:string; email:string; github:string; linkedin:string; resume:string; profile_image:string };
export type RecordItem = Record<string, string | number | boolean | string[] | undefined> & { id:number };
