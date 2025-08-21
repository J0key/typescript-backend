export type TestimonialResponse = {
    id: string;
    description: string;
    name: string;
    username: string;
    image: string;
    created_at: Date;
    updated_at: Date;
}

export type TestimonialRequest = {
    description: string;
    name: string;
    username: string;
    image: string;
}