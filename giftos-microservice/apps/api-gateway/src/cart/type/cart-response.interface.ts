

export interface CartResponseInterface{
    readonly id: number;
    readonly userId: number;
    readonly items: {
        id: number;
        productId: number;
        name: string;
        quantity: number;
        subTotal: number;
        imageUrl: string;
        price: number;
    }[];
    readonly totalAmount: number;
    readonly totalItems: number;
    readonly currency: string;
}