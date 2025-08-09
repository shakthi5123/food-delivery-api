import express from "express"
import restaurantsRoutes from "./routes/restaurants.js"
import menuRoutes from "./routes/menu.js"
import ordersRoutes from "./routes/orders.js"

const app = express();
const port = 3000

app.use(express.json())
app.use("/restaurants", restaurantsRoutes)
app.use("/menu", menuRoutes)
app.use("/orders", ordersRoutes)

app.listen(port, () => {
    console.log(`Food Delivery API running on http://localhost:${port}`)
})