import express from "express"
const router = express.Router()


let menu = {
    1: { item : "Rice Plate", price : 70},
    2: { item : "Noodles", price : 120}
}

// GET all the Menu
router.get("/", (req, res) => {
    res.json(menu)
})

//Add a new Menu
router.post("/", (req, res) => {
    const newId = Date.now()
    menu[newId] = req.body
    res.status(201).json({...menu[newId], ...req.body})
})

//Update Menu details
router.patch("/:id", (req, res) => {
    const id = req.params.id
    if(!menu[id]) return res.status(404).send("Menu Not Found");

    menu[id] = {...menu[id], ...req.body }
    res.json(menu[id])
    
})

//Remove a Menu

router.delete("/:id", (req, res) => {
    const id = req.params.id;
    if(!menu[id]) return res.status(404).send("Menu Not Found");

    delete menu[id]
    res.send(`Menu item ${id} has been deleted`)
})

export default router
