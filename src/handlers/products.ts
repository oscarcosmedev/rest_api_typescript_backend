import { Request, Response } from "express"
import Product from "../models/Products.model"

// Obtener productos - GET
export const getProducts = async (req: Request, res: Response) => {
    const products = await Product.findAll({
        order: [
            // ['price', 'ASC'],
            ['id', 'DESC']
        ],
        attributes: {
            exclude: ['createdAt', 'updatedAt']
        }
    })

    res.json({ data: products })
}

// Obtener producto por id - GET
export const getProductById = async (req: Request<{ id: string }>, res: Response) => {
    // console.log(req.params.id)
    const { id } = req.params
    const product = await Product.findByPk(id)

    if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" })
    }
    res.json({ data: product })
}

// Crear productos - POST
export const createProducts = async (req: Request, res: Response) => {
    const product = await Product.create(req.body)
    res.status(201).json({ data: product })
    // console.log(req.body)
}

// Actualizar productos - PUT
export const updateProduct = async (req: Request<{ id: string }>, res: Response) => {
    // Capturar el id del producto desde los parámetros de la petición (url)
    const { id } = req.params
    // Buscar el producto por id en la base de datos
    const product = await Product.findByPk(id)

    if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" })
    }

    // Actualizar producto
    await product.update(req.body)
    await product.save()

    res.json({ data: product })
}

export const updateAvailability = async (req: Request<{ id: string }>, res: Response) => {

    const { id } = req.params
    const product = await Product.findByPk(id)

    if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" })
    }

    // Actualizar producto
    product.availability = !product.dataValues.availability
    await product.save()

    // console.log(product.dataValues.availability)
    res.json({ data: product })
}

export const deleteProduct = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    const product = await Product.findByPk(id)

    if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" })
    }

    await product.destroy()
    res.json({ data: "Producto eliminado exitosamente" })
}