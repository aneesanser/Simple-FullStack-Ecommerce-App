'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import api from '@/lib/api';
import { ProductResponse } from '@/types';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/Button';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
    const [page, setPage] = useState(1);

    // Fetch products with pagination
    const { data, isLoading, isError } = useQuery({
        queryKey: ['products', page],
        queryFn: async () => {
            const res = await api.get<ProductResponse>(`/products?page=${page}&limit=12`);
            return res.data;
        },
        placeholderData: (previousData) => previousData, // Keep previous data while fetching new page
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Products</h1>
                    <p className="text-sm text-slate-500 mt-1">Manage your product inventory</p>
                </div>
                <Link href="/dashboard/products/create">
                    <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Product
                    </Button>
                </Link>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="h-80 bg-slate-100 rounded-xl animate-pulse" />
                    ))}
                </div>
            ) : isError ? (
                <div className="bg-red-50 text-red-600 p-8 rounded-xl text-center">
                    Failed to load products. Please try again.
                </div>
            ) : data?.products.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">No products found</h3>
                    <p className="text-slate-500 mb-6">Get started by creating your first product.</p>
                    <Link href="/dashboard/products/create">
                        <Button>Add Product</Button>
                    </Link>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {data?.products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                        <p className="text-sm text-slate-500">
                            Page <span className="font-medium text-slate-900">{page}</span> of <span className="font-medium text-slate-900">{data?.pages}</span>
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setPage(p => (data && page < data.pages ? p + 1 : p))}
                                disabled={data && page === data.pages}
                            >
                                Next <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
