const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {

// 1. Testea que la ruta GET /cafes devuelve un status code 200 y el tipo de dato recibido es un array con por lo menos 1 objero
it("Get devuelve status code 200 y un array con por lo menos un objeto", async () => {
const response = await request(server).get("/cafes");

expect(response.statusCode).toBe(200);
expect(response.body).toBeInstanceOf(Array);
expect(response.body.length).toBeGreaterThan(1);
})

// 2. Comprueba que se obtiene un código 404 al intentar eliminar un café con un id que no existe.
it("Delete devuelve status code 404 si el id no existe", async () => {

    //autorizaicón
    const jwt = "token";
    const idFalso = 99999; // sólo hay 4 id's pero mejor dejar un numero grande just in case

    const response = await request(server)
        .delete(`/cafes/${idFalso}`)
        .set("Authorization", jwt)
        .send();

    expect(response.statusCode).toBe(404);

})

// 3. Prueba que la ruta POST /cafes agrega un nuevo café y devuelve un código 201.
it("Post devuelve status code 201 al agregar un nuevo café", async () => {

    const id = Date.now(); // para asegurarme de que el id sea único
    const cafe = {id, nombre: "Cafe nuevo de prueba"};

    const response = await request(server)
    .post("/cafes")
    .send(cafe);

    expect(response.statusCode).toBe(201);
    expect(response.body).toContainEqual(expect.objectContaining(cafe)); // mejor solución el usar objectContaining porque no lo vuelve tan restrictivo y hace el código más flexible a cambios en la base de datos

})

// 4. Prueba que la ruta PUT /cafes devuelve un status code 400 si intentas actualizar un café enviando un id en los parámetros que sea diferente al id dentro del payload.
it("Put devuelve status code 400 si el id del parámetro es diferente al id del payload", async () => {

    const id = 1;
    const cafePayload = {id: 2, nombre: "Cafe modificado"};

    const response = await request(server)
    .put(`/cafes/${id}`) // el id del parámetro es diferente al id del payload
    .send(cafePayload);

    expect(response.statusCode).toBe(400);

})

});
