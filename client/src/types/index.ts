export interface User {
    id: number;
    username: string;
}

export interface Product {
    id: number;
    name: string;
    size: string;
    description: string;
    image: string;
    created_at: string;
}

export interface ProductResponse {
    products: Product[];
    page: number;
    pages: number;
    total: number;
}
