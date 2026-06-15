const restaurantInfo = {
    name: "Spice Garden Restaurant",
    address: "MP Nagar, Bhopal",
    phone: "9876543210",
    timings: "11 AM - 11 PM (All days)",
    upi: "spicegarden@upi",
    menu: {
        starters: [
            { name: "Paneer Tikka", price: 280, veg: true },
            { name: "Chicken Tikka", price: 320, veg: false },
            { name: "Veg Spring Roll", price: 180, veg: true },
        ],
        mainCourse: [
            { name: "Paneer Butter Masala", price: 220, veg: true },
            { name: "Dal Makhani", price: 180, veg: true },
            { name: "Butter Chicken", price: 300, veg: false },
            { name: "Shahi Paneer", price: 240, veg: true },
        ],
        breads: [
            { name: "Naan", price: 40, veg: true },
            { name: "Tandoori Roti", price: 30, veg: true },
        ],
        rice: [
            { name: "Veg Biryani", price: 180, veg: true },
            { name: "Chicken Biryani", price: 250, veg: false },
        ],
        drinks: [
            { name: "Lassi", price: 80, veg: true },
            { name: "Cold Drink", price: 60, veg: true },
        ]
    }
};

module.exports = restaurantInfo;