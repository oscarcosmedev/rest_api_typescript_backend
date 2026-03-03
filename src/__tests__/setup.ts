// ARCHIVO DE CONFIGURACIÓN INICIAL PARA TESTS (OPCIONAL)
// Este archivo se ejecuta ANTES de todos los tests

import dotenv from 'dotenv'

// Cargar variables de entorno
dotenv.config()

// Configurar timeout global (10 segundos)
jest.setTimeout(10000)

// Hook que se ejecuta UNA VEZ antes de todos los tests
beforeAll(async () => {
    console.log('🧪 Iniciando suite de tests...')
})

// Hook que se ejecuta UNA VEZ después de todos los tests
afterAll(async () => {
    console.log('✅ Tests completados')
})
