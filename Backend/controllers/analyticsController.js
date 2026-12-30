const order = require("../model/Order");
const User = require("../model/User");
const Product = require("../model/Product");   


const getAdminStats = async (req, res) => { 
    try {   
       
        const [totalUsers, totalOrders, totalProducts, revenueResult] = await Promise.all([
            User.countDocuments({ role: 'user' }),
            order.countDocuments({}),
            Product.countDocuments({}),
            order.aggregate([
                { $group: { _id: null, total: { $sum: '$totalamount' } } }
            ])
        ]);

        res.status(200).json({
            totalUsers,
            totalOrders,
            totalProducts,
            totalRevenue: revenueResult[0]?.total || 0
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }   
};

module.exports = { getAdminStats };

