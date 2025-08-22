import { User } from "./user";

export interface Blog {
  id?:number;
  title:string;
  content : string;
  date:Date;
  user_id?:number;
  user : User ;
}
