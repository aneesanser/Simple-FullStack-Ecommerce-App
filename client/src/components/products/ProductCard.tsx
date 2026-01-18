import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const imageUrl = `/api${product.image}`;
    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await api.delete(`/products/${id}`);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
        onError: (error) => {
            console.error("Delete failed:", error);
            alert("Failed to delete product");
        }
    });

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
            deleteMutation.mutate(product.id);
        }
    };

    return (
        <div className="group bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full relative">
            <button
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors z-10 opacity-0 group-hover:opacity-100 disabled:opacity-50"
                title="Delete product"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                <img
                    src={imageUrl}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
            </div>
            <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">{product.name}</h3>
                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                        {product.size}
                    </span>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
                    {product.description}
                </p>
                <div className="pt-4 border-t border-slate-100 mt-auto">
                    <button className="w-full text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}
