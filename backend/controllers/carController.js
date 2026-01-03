import Car from "../models/Car.js";

// GET all cars
export const getCars = async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET single car
export const getCarById = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ message: "Car not found" });
        res.json(car);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// CREATE car (Admin only)
export const createCar = async (req, res) => {
    try {
        const { brand, model, priceperday } = req.body;

        // req.files contains uploaded files
        const image = req.files.map(file => `/uploads/${file.filename}`);

        const car = new Car({ brand, model, priceperday, image });
        await car.save();
        res.status(201).json(car);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


// UPDATE car (Admin only)
export const updateCar = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ message: "Car not found" });

        const { brand, model, priceperday, status } = req.body;
        if (brand) car.brand = brand;
        if (model) car.model = model;
        if (priceperday) car.priceperday = priceperday;
        if (status) car.status = status;

        if (req.files && req.files.length > 0) {
            car.images = req.files.map(file => file.path);
        }

        await car.save();
        res.json(car);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// DELETE car (Admin only)
export const deleteCar = async (req, res) => {
    try {
        const car = await Car.findByIdAndDelete(req.params.id); // <- deletes in one step
        if (!car) return res.status(404).json({ message: "Car not found" });

        res.json({ message: "Car deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
