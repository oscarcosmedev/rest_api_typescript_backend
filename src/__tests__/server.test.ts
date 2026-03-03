import request from "supertest"
import server, { connectDB } from "../server"
import db from "../config/db"

describe('GET /api', () => {
    it('should send back a JSON response', async () => {
        const res = await request(server).get('/api')

        expect(res.status).toBe(200)
        expect(res.headers['content-type']).toMatch(/json/)
        expect(res.body.message).toBe('Desde API REST')

        // console.log(res.headers['content-type'])
        // console.log(res.body.message)
        expect(res.status).not.toBe(404)
        expect(res.body.message).not.toBe('desde api rest')
    })
})


// jest.mock('../config/db')
// describe('connectDB', () => {
//     it('Should handle database connection error', async () => {
//         jest.spyOn(db, 'authenticate')
//             .mockRejectedValueOnce(new Error('Error al conectar a la base de datos'))

//         const consoleSpy = jest.spyOn(console, 'error')
//         await connectDB()

//         expect(consoleSpy).toHaveBeenCalledWith(
//             expect.stringContaining('Error al conectar a la base de datos'),
//             expect.anything()
//         )
//     })
// })