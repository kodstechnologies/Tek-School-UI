

export interface IProject {
  id: number;
  title: string;
  body_title: string;
  body_desc: string;
  body_icons:string[];
  body_duration:string;
  body_timing:string;
  body_subtitle: string;
  body_lists: string[];
  bg_img: string;
  video_id: string;
  isShow?: boolean;
  parent?: string;
  page: string;
}