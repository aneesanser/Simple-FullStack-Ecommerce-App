'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Upload, X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateProductPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const [name, setName] = useState('');
    const [size, setSize] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState('');

    const createMutation = useMutation({
        mutationFn: async (formData: FormData) => {
            const res = await api.post('/products', formData);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            router.push('/dashboard/products');
        },
        onError: () => {
            setError('Failed to create product. Please try again.');
        }
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setImage(null);
        setPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !size || !description || !image) {
            setError('All fields are required');
            return;
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('size', size);
        formData.append('description', description);
        formData.append('image', image);

        await createMutation.mutateAsync(formData);
    };
    console.log("ee", image)

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/products" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Create Product</h1>
                    <p className="text-sm text-slate-500">Add a new item to your catalog</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-lg font-semibold text-slate-900 pb-2 border-b border-slate-100">
                            Product Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Product Name"
                                placeholder="e.g. Premium Cotton T-Shirt"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <Input
                                label="Size"
                                placeholder="e.g. M, L, XL or 42EU"
                                value={size}
                                onChange={(e) => setSize(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Description</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
                                placeholder="Detailed description of the product..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-lg font-semibold text-slate-900 pb-2 border-b border-slate-100">
                            Product Media
                        </h2>

                        <div
                            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer relative group ${preview ? 'border-indigo-300 bg-indigo-50/50' : 'border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/30'
                                }`}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageChange}
                            />

                            {preview ? (
                                <div className="relative aspect-video max-w-sm mx-auto rounded-lg overflow-hidden shadow-sm">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div
                                        className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors z-10"
                                        onClick={removeImage}
                                    >
                                        <X className="w-4 h-4" />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                                        <Upload className="w-8 h-8 text-indigo-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">Click to upload or drag and drop</p>
                                        <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                        <Link href="/dashboard/products">
                            <Button type="button" variant="secondary">Cancel</Button>
                        </Link>
                        <Button
                            type="submit"
                            disabled={createMutation.isPending}
                            className="min-w-[120px]"
                        >
                            {createMutation.isPending ? 'Creating...' : 'Create Product'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
