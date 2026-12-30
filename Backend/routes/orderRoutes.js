
const express = require('express');

const { protect } = require('../middleware/authmiddl.js');
const {admin} = require('../middleware/adminMiddle.js');

const {
    createOrder,
    myOrders,
    getOrdersById,
    updateOrderStatus
} = require('../controllers/orderController.js');

const router = express.Router();

// Create Order
router.route('/')
    .post(protect, createOrder); 

// Get My Orders
router.route('/myorders')
    .get(protect, myOrders);

// Get Single Order By ID
router.route('/:id')
    .get(protect, admin, getOrdersById);

// Get All Orders (Admin)
router.route('/')
    .get(protect, admin, async (req, res) => {
        try {
            const Order = require('../model/Order');
            const orders = await Order.find()
                .populate('user', 'name email')
                .populate('products.productId', 'name price image')
                .sort({ createdAt: -1 });

            res.status(200).json(orders);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });

// Update Order Status
router.route('/:id/status')
    .put(protect, admin, updateOrderStatus);

module.exports = router;
