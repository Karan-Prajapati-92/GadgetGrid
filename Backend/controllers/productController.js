
const products = require('../model/Product.js');
const cloudinary = require('../config/cloudinary.js');

// Get All Products
const getProducts = async (req, res) => {
    try {
        const allProducts = await products.find();

        res.status(200).json(allProducts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Product By ID
const getProductById = async (req, res) => {
    try {
        const product = await products.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create Product
const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        let imageUrls = '';

        if (req.file) {
            const result = await cloudinary.uploader.upload(
                req.file.path,
                { folder: 'products' }
            );

            imageUrls = result.secure_url;
        }

        const newProduct = await products.create({
            name,
            description,
            price,
            category,
            stock,
            image: imageUrls
        });

        res.status(201).json({
            message: 'Product created successfully',
            product: newProduct
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Product
const updateProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        const product = await products.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        product.name = name ?? product.name;
        product.description = description ?? product.description;
        product.price = price ?? product.price;
        product.category = category ?? product.category;
        product.stock = stock ?? product.stock;

        // Update Image in Cloudinary
        if (req.file) {
            const result = await cloudinary.uploader.upload(
                req.file.path,
                { folder: 'products' }
            );

            product.image = result.secure_url;
        }

        const updatedProduct = await product.save();

        res.status(200).json({
            message: 'Product updated successfully',
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




const deleteProduct = async (req, res) => {
    try {
        const product = await products.findById(req.params.id);
        if(product){
            await product.remove();
            res.json({message: 'Product removed'});
        } else {
            res.status(404).json({message: 'Product not found'});
        }


    }catch (error) {
        res.status(500).json({message: error.message});
    }   

};



module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
    
};
