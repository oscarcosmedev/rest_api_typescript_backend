import { Router } from "express"
import { body, param } from "express-validator"
import { createProducts, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from "./handlers/products"
import { handleInputErrors } from "./middleware"

const router = Router()

// Routing
router.get("/", getProducts)

router.get("/:id",
    param('id')
        .isInt().withMessage('El id debe ser un número entero'),

    handleInputErrors,
    getProductById
)

router.post("/",
    // Validaciones
    body('name')
        .notEmpty().withMessage('El nombre del producto es requerido')
        .isLength({ min: 3 }).withMessage('El nombre debe tener al menos 3 caracteres'),
    body('price')
        .isNumeric().withMessage('El precio debe ser un número')
        .notEmpty().withMessage('El precio del producto es requerido')
        .custom(value => value > 0).withMessage('Precio no válido'),

    handleInputErrors,
    createProducts
)

router.put("/:id",
    param('id')
        .isInt().withMessage('El id debe ser un número entero'),
    body('name')
        .notEmpty().withMessage('El nombre del producto es requerido'),
    body('price')
        .isNumeric().withMessage('El precio debe ser un número')
        .notEmpty().withMessage('El precio del producto es requerido')
        .custom(value => value > 0).withMessage('Precio no válido'),
    body('availability')
        .isBoolean().withMessage('Valor para disponibilidad no válido'),

    handleInputErrors,
    updateProduct
)

router.patch("/:id",
    param('id')
        .isInt().withMessage('El id debe ser un número entero'),

    handleInputErrors,
    updateAvailability
)

router.delete("/:id",
    param('id')
        .isInt().withMessage('El id debe ser un número entero'),
    handleInputErrors,
    deleteProduct
)

export default router
