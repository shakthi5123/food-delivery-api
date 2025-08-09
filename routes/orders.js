import express from "express"
const router = express.Router()


let orders = {
    1: { item : "Rice Plate", price : 70},
    2: { item : "Noodles", price : 120}
}

// GET all the orders
router.get("/", (req, res) => {
    res.json(orders)
})

//Add a new orders
router.post("/", (req, res) => {
    const newId = Date.now()
    orders[newId] = req.body
    res.status(201).json({...orders[newId], ...req.body})
})

//Update orders details
router.patch("/:id", (req, res) => {
    const id = req.params.id
    if(!orders[id]) return res.status(404).send("orders Not Found");

    orders[id] = {...orders[id], ...req.body }
    res.json(orders[id])
    
})

//Remove a orders

router.delete("/:id", (req, res) => {
    const id = req.params.id;
    if(!orders[id]) return res.status(404).send("orders Not Found");

    delete orders[id]
    res.send(`Order ${id} cancelled`)
})


export default router
