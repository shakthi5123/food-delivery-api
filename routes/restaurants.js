import express from "express"
const router = express.Router()


let restaurants = {
    1: { name : "Annapoorna", location : "Govandi"},
    2: { name : "Jhakas", location : "T-junction"}
}

// GET all the restaurants
router.get("/", (req, res) => {
    res.json(restaurants)
})

//Add a new restaurant
router.post("/", (req, res) => {
    const newId = Date.now()
    restaurants[newId] = req.body
    res.status(201).json({ id: newId, ...req.body})
})

//Update restaurant details
router.patch("/:id", (req, res) => {
    const id = req.params.id
    if(!restaurants[id]) return res.status(404).send("Restaurants Not Found");

    restaurants[id] = {...restaurants[id], ...req.body }
    res.json(restaurants[id])
    
})

//Remove a restaurant

router.delete("/:id", (req, res) => {
    const id = req.params.id;
    if(!restaurants[id]) return res.status(404).send("Restaurants Not Found");

    delete restaurants[id]
    res.send(`Restuarant with ID ${id} has been cancelled`)
})

export default router