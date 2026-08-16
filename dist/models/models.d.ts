import mongoose, { Schema } from "mongoose";
export declare const User: mongoose.Model<{
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    username: string;
    password: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    username: string;
    password: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    username: string;
    password: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export declare const Message: mongoose.Model<{
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    senderId: mongoose.Types.ObjectId;
    receiverId?: mongoose.Types.ObjectId | null;
    message: string;
    type: "all" | "dm" | "room";
    roomId?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=models.d.ts.map