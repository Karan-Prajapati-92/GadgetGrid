
const Order = require('../model/Order');
const sendEmail = require('../utils/sendEmail');

// 1. Create Order
const createOrder = async (req, res) => {
    const { products, totalamount, address, paymentId } = req.body;

    if (!Array.isArray(products) || products.length === 0 || !Number.isFinite(Number(totalamount)) || Number(totalamount) <= 0 || !address || !paymentId) {
        return res.status(400).json({ message: 'Products, a valid total, shipping address, and payment reference are required' });
    }

    try {
        const order = await Order.create({
            user: req.user._id,
            products,
            totalamount: Number(totalamount),
            address,
            paymentId
        });

        try {
            await sendEmail(
                req.user.email,
                "Order Confirmation",
                `Your order with ID ${order._id} has been placed successfully. Total Amount: ${totalamount}. Thank you for shopping with us!`
            );
        } catch (emailError) {
            console.error('Order confirmation email failed:', emailError.message);
        }

        res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};


// 2. Get My Orders
const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        }).populate('products.productId', 'name price');

        res.status(200).json(orders);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};


// 3. Get Order By ID
const getOrdersById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('user', 'name email')
            .populate('products.product', 'name price');

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json(order);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};


// 4. Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            'pending',
            'paid',
            'shipped',
            'delivered'
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        order.status = status;
        await order.save();

        res.status(200).json({
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createOrder,
    myOrders,
    getOrdersById,
    updateOrderStatus
};
