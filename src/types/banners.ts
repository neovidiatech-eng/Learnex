export type ActionType = "COURSES" | "DISCOUNT_ON_COURSES"|"CATEGORIES"|"INSTRUCTORS"|"EXTERNAL_URL"|"NONE";


export interface BannerTranslation {
    id:string;
    bannerId:string;
    title:string;
    subtitle:string;
    buttonText:string;
    locale:string;
}

export interface Pagination{
    page:number;
    limit:number;
    totalITems:number;
    totalPages:number;
    hasNextPage:boolean
}

export interface Banners {
    id:string;
    isActive:boolean;
    imageUrl: string;
    targetId:string;
    actionType:ActionType;
    order?: number;
    createdAt:string;
    updatedAt:string;
    translations:BannerTranslation[]
}

export type Banner = Banners;

export interface BannersResponse{
    message:string;
    data:{
        banners:Banners[];
        pagination:Pagination;
    }
}

export interface SingleBannerResponse {
    message: string;
    data: {
        banner: Banners;
    };
}


export interface BannersTranslationPayload{
    title:string;
    subtitle:string;
    buttonText:string;
    locale:string;
}

export interface BannersPayload{
    image:File;
    actionType:ActionType;
    isActive:boolean;
    target:string;
    translations:BannersTranslationPayload[]

}
