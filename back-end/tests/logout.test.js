import request from "supertest";
import app from "../app.js";

describe("POST /api/students/logout", () => {
    test("clears the authentication cookie", async () => {
        const response = await request(app).post("/api/students/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({
            success: true,
            message: "Logout successful"
        });
        expect(response.headers["set-cookie"][0]).toMatch(/^token=;/);
        expect(response.headers["set-cookie"][0]).toContain("Path=/");
    });
});
