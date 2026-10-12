export interface LessonTranslation {
    locale: string;
    title: string;
    description: string;
}

export interface CreateSection {
    title: string;
    order: number;
}

export interface CreateLesson {
    order: number;
    durationMinutes: number;
    type: string;
    contentUrl?: string;
    isFreePreview?: boolean;
    translations?: LessonTranslation[];
}

export interface UpdateSection {
    title?: string;
    order?: number;
}

export interface UpdateLesson {
    title?: string;
    durationMinutes?: number;
    type?: string;
    contentUrl?: string;
    description?: string;
    isFreePreview?: boolean;
    order?: number;
}