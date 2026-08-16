declare module "http" {
    interface IncomingMessage {
        user?: {
            username: string;
        };
    }
}
export interface messageFormat {
    "type": string;
    "payload": {
        "roomId"?: string;
        "recieverId"?: string;
        "message": string;
        "senderId"?: string;
        "date": Date;
    };
}
//# sourceMappingURL=types.d.ts.map