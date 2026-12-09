import request from "supertest";
import app from "../app.js";

import{
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";
import { updateStudent } from "../controller/studentController.js";
beforeAll(async()=>{
    await connectTestDB();
});
beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async()=>{
    await closeTestDB();
});
describe("Student API Testing",()=>{
    test("GET students",async()=>{
        const response =await request(app)
        .get("/api/students");
        expect(response.statusCode).toBe(200);
    });
    //test case 2
    test("POST student",async()=>{
        const newStudent={
            name:"mano",
            email:"mano@gmail.com",
            department:"CSE",
            age:22,
            password:"password123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students")
        .send(newStudent);
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
    })
      //test case 3
    test("PUT student",async()=>{
        const newStudent={
            name:"mano",
            email:"mano@gmail.com",
            department:"CSE",
            age:22,
            password:"password123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students/")
        .send(newStudent);
        let studentId=response.body.student._id;
         const updatedStudent={
            name:"suba",
            email:"suba@gmail.com",
            department:"CSE",
            age:22,
            password:"password123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        //update student
        const respons=await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent)

        expect(respons.statusCode).toBe(200);
        
    })

});
// //Runs before all tests
// beforeAll(async () => {
//     await connectDB();
// },15000)

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })
// const agent =request.agent(app);
// let studentId;
// //unique email for every test run
// const testStudent={
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"computer science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };
// beforeAll(async()=>{

//     const login =await agent
//     .post("/api/students/login")
//     .set("Content-type","application/json; charset=utf-8")
//     .send({
//         email:process.env.TEST_email,
//         password:process.env.TEST_PASSWORD
//     });
//     console.log("Login status:",login.status);
//     console.log("Login response:",login.body);
//     expect (login.status).toBe(200);
// },30000)

// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000)
// describe("Student CRUD Testing",()=>{
//     //Crete student
//     test("POST-Add student",async()=>{
//         const response=await agent
//         .post("/api/students")
//         .send(testStudent);
//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");
//         studentId=response.body.student._id;
//     });
// })


// describe("Student API Testing",()=>{

//     //Test 1: Public API
//     test("GET /api/student should return success",async()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API routes")
//     });

//     //Test 2:API route for Studentroutes
//     test("GET /api/students should return 401",async()=>{
//         const response = await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     })
// });