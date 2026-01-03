import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// CREATE a booking
export const createBooking = async (req, res) => {
    try {
        const { carId, startDate, endDate } = req.body;

        if (!carId || !startDate || !endDate) {
            return res.status(400).json({ message: "carId, startDate and endDate are required" });
        }

        const car = await Car.findById(carId);
        if (!car) return res.status(404).json({ message: "Car not found" });

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (isNaN(start) || isNaN(end)) {
            return res.status(400).json({ message: "Invalid startDate or endDate" });
        }

        const diffTime = end.getTime() - start.getTime();
        let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays < 1) diffDays = 1;

        const priceperday = Number(car.priceperday);
        if (isNaN(priceperday)) {
            return res.status(500).json({ message: "Car priceperday is invalid" });
        }

        if(car.Status === "Unavailable"){
            return res.status(400).json({message: "Car is currently Unavailable"})
        }

        const totalPrice = diffDays * priceperday;

        const booking = new Booking({
            user: req.user.id,
            car: carId,
            startDate: start,
            endDate: end,
            totalPrice
        });

        await booking.save();

        // Optional: mark car unavailable
        car.Status = "Unavailable";
        await car.save();

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// GET bookings (customer sees own, admin sees all)
// GET bookings (customer sees own, admin sees all)
export const getBookings = async (req, res) => {
    try {
        let bookings;

        if (req.user.role === "admin") {
            bookings = await Booking.find()
                .populate("user", "name email")
                .populate("car", "brand model priceperday image Status");
        } else {
            bookings = await Booking.find({ user: req.user.id })
                .populate("car", "brand model priceperday image Status");
        }

        // Remove any bookings with missing cars
        const validBookings = [];
        for (const booking of bookings) {
            if (!booking.car) {
                console.log(`Deleting booking ${booking._id} because car does not exist.`);
                await Booking.findByIdAndDelete(booking._id);
            } else {
                validBookings.push(booking);
            }
        }

        res.json(validBookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// CANCEL booking
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: "Booking not found" });

        // Only owner or admin can cancel
        if (req.user.role !== "admin" && booking.user.toString() !== req.user.id)
            return res.status(403).json({ message: "Not authorized" });

        booking.status = "Cancelled";
        await booking.save();

        // Optional: make car available again
        const car = await Car.findById(booking.car);
        car.Status = "Available";
        await car.save();

        res.json({ message: "Booking cancelled", booking });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// CONFIRM booking (admin only)
export const confirmBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: "Booking not found" });

        booking.status = "Approved";
        await booking.save();

        res.json({ message: "Booking Approved", booking });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
