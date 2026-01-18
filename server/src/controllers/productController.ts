import { Request, Response } from 'express';
import { query } from '../db';
import fs from 'fs';
import path from 'path';

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, size, description } = req.body;
        console.log('CreateProduct Body:', req.body);
        console.log('CreateProduct File:', req.file);

        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        if (!name || !size || !description || !imagePath) {
            console.log('Validation failed. Missing fields.');
            return res.status(400).json({ message: 'All fields including image are required' });
        }

        const result = await query(
            'INSERT INTO products (name, size, description, image) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, size, description, imagePath]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating product' });
    }
};

export const getProducts = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const offset = (page - 1) * limit;

        const countResult = await query('SELECT COUNT(*) FROM products');
        const totalProducts = parseInt(countResult.rows[0].count);

        const result = await query(
            'SELECT * FROM products ORDER BY created_at DESC LIMIT $1 OFFSET $2',
            [limit, offset]
        );

        res.json({
            products: result.rows,
            page,
            pages: Math.ceil(totalProducts / limit),
            total: totalProducts,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching products' });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // First, get the product to find the image path
        const result = await query('SELECT * FROM products WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const product = result.rows[0];

        // Delete the product from database
        await query('DELETE FROM products WHERE id = $1', [id]);

        // Delete the image file from the filesystem if it exists
        if (product.image) {
            const filename = product.image.split('/').pop();
            const filePath = path.join(process.cwd(), 'uploads', filename);

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        res.json({ message: 'Product removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error deleting product' });
    }
};
