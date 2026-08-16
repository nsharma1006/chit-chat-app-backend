import { IncomingMessage } from "http";

declare module "http" {
  interface IncomingMessage {
    user?: {
      username: string;
      // email: string;
      // add whatever your JWT user contains
    };
  }
}

export interface messageFormat {
  "type" : string,
  "payload" : {
    "roomId" ?: string,
    "recieverId" ?: string,
    "message" : string,
    "senderId" ?: string,
    "date" :  Date
  }
}