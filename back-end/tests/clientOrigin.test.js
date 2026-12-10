import request from "supertest";

const frontendUrl = "https://mern-fullstack-gpnx.vercel.app/login";
const frontendOrigin = new URL(frontendUrl).origin;
process.env.CLIENT_URL = frontendUrl;

const { default: app } = await import("../app.js");

describe("CORS client origin", () => {
    test("allows the frontend origin when CLIENT_URL includes a path", async () => {
        const response = await request(app)
            .options("/api/students/register")
            .set("Origin", frontendOrigin)
            .set("Access-Control-Request-Method", "POST");

        expect(response.headers["access-control-allow-origin"]).toBe(frontendOrigin);
    });
});
