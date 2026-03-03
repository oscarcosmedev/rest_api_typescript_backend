# 📚 Guía de Testing con Jest

## 🎯 Configuración Actual

Jest está configurado y listo para usar. Las dependencias instaladas son:
- `jest` - Framework de testing
- `@types/jest` - Tipos TypeScript para Jest
- `ts-jest` - Para ejecutar tests en TypeScript
- `supertest` - Para testear APIs HTTP
- `@types/supertest` - Tipos TypeScript para Supertest

## 🚀 Comandos Disponibles

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (se re-ejecutan al guardar)
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

## 📝 Estructura de un Test Básico

```typescript
describe('Nombre del grupo de tests', () => {
    it('debe hacer algo específico', () => {
        // Arrange (Preparar)
        const resultado = 1 + 1
        
        // Assert (Verificar)
        expect(resultado).toBe(2)
    })
})
```

## 🔍 Matchers Comunes de Jest

```typescript
// Igualdad exacta
expect(valor).toBe(2)

// Igualdad de objetos/arrays
expect(objeto).toEqual({ nombre: 'test' })

// Verificar que existe
expect(valor).toBeDefined()
expect(valor).not.toBeNull()

// Verificar propiedades
expect(objeto).toHaveProperty('nombre')

// Verificar arrays
expect(array).toHaveLength(3)
expect(array).toContain('item')

// Verificar números
expect(numero).toBeGreaterThan(5)
expect(numero).toBeLessThan(10)

// Verificar strings
expect(texto).toMatch(/patrón/)
```

## 🌐 Testing de APIs con Supertest

### Ejemplo Básico

```typescript
import request from 'supertest'
import server from '../server'

describe('GET /api/products', () => {
    it('debe retornar status 200', async () => {
        const response = await request(server).get('/api/products')
        
        expect(response.status).toBe(200)
    })
})
```

### Ejemplo con POST

```typescript
describe('POST /api/products', () => {
    it('debe crear un producto', async () => {
        const response = await request(server)
            .post('/api/products')
            .send({
                name: 'Producto Test',
                price: 100
            })
        
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data.name).toBe('Producto Test')
    })
})
```

### Verificar Validaciones

```typescript
it('debe retornar error si falta el nombre', async () => {
    const response = await request(server)
        .post('/api/products')
        .send({ price: 100 })
    
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
})
```

## 🔄 Hooks de Jest

```typescript
describe('Mi grupo de tests', () => {
    // Se ejecuta UNA VEZ antes de todos los tests
    beforeAll(() => {
        console.log('Preparando suite de tests')
    })
    
    // Se ejecuta ANTES de cada test
    beforeEach(() => {
        console.log('Preparando test individual')
    })
    
    // Se ejecuta DESPUÉS de cada test
    afterEach(() => {
        console.log('Limpiando después del test')
    })
    
    // Se ejecuta UNA VEZ después de todos los tests
    afterAll(() => {
        console.log('Finalizando suite de tests')
    })
    
    it('test 1', () => { /* ... */ })
    it('test 2', () => { /* ... */ })
})
```

## 🎓 Ejercicios Sugeridos

### Nivel 1: Tests Básicos
1. ✅ Test simple de suma (ya lo tienes)
2. Test de validación de strings
3. Test de arrays

### Nivel 2: Tests de API
1. Test GET /api/products - verificar que retorna 200
2. Test GET /api/products - verificar que retorna un array
3. Test GET /api/products/:id - verificar error 404 para ID inexistente

### Nivel 3: Tests con Validaciones
1. Test POST /api/products - crear producto válido
2. Test POST /api/products - error cuando falta el nombre
3. Test POST /api/products - error cuando el precio es 0

### Nivel 4: Tests Completos
1. Test PUT /api/products/:id - actualizar producto
2. Test PATCH /api/products/:id - cambiar disponibilidad
3. Test DELETE /api/products/:id - eliminar producto

## 💡 Consejos

1. **Nombra tus tests descriptivamente**: El nombre debe explicar qué se está probando
2. **Un test, una cosa**: Cada test debe verificar una sola funcionalidad
3. **Usa beforeEach/afterEach**: Para preparar y limpiar datos entre tests
4. **Tests independientes**: Un test no debe depender de otro
5. **Limpia después**: Si creas datos en la BD, elimínalos después del test

## 📖 Recursos

- [Documentación oficial de Jest](https://jestjs.io/docs/getting-started)
- [Documentación de Supertest](https://github.com/visionmedia/supertest)
- [Matchers de Jest](https://jestjs.io/docs/expect)

## 🐛 Solución de Problemas

### Error: "Cannot find module"
- Verifica que las rutas de import sean correctas
- Asegúrate de que `ts-jest` esté configurado

### Tests muy lentos
- Aumenta el timeout: `jest.setTimeout(10000)`
- Verifica conexiones a base de datos

### Tests fallan aleatoriamente
- Asegúrate de que los tests sean independientes
- Limpia datos entre tests con `afterEach`
