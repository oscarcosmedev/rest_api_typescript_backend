import express from "express"
import colors from "colors"
import cors, { type CorsOptions } from "cors"
import morgan from "morgan"
import router from "./router"
import db from "./config/db"

// Conectar a la base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        await db.sync()
        // console.log(colors.bgGreen.black("Conexión a la base de datos exitosa"))
    } catch (error) {
        console.error(colors.bgRed.white("Error al conectar a la base de datos"), error)
    }
}
connectDB()

// Crear servidor - instanciar express
const server = express()

// Permitir conexiones
const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (origin === process.env.CLIENT_URL) {
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

// Leer datos de formularios
server.use(express.json())

// Logger para ver las peticiones en consola
server.use(morgan('dev'))

// Routing
server.use("/api/products", router)

server.get('/api', (req, res) => {
    res.json({ message: "Desde API REST" })
})

export default server