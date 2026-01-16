import request from "supertest";
import app from "../src/app.js";
import pool from "../src/db/pool.js";

describe("Auth API", () => {

  afterAll(async () => {
    await pool.end(); // close DB connection
  });
  const email = `user_${Date.now()}@test.com`;
  const password  =`password${Date.now()}`;

  test("Register user successfully", async () => {
    const res = await request(app)
      .post("/api/v1/auth/register")
      .set("Idempotency-Key", Date.now().toString())
      .send({
        email: email,
        password: password
      });

    expect(res.statusCode).toBe(201);
  });

 test("Login works for valid credentials", async () => {
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({
      email: email,
      password: password
    });

  expect(res.statusCode).toBe(200);
  expect(res.body.accessToken).toBeDefined();
});

  test("Profile fails without token",async()=>{
    const res = await request(app)
    .get("/api/v1/auth/profile")

    expect(res.statusCode).toBe(401)
  });

test("Profile works with token", async () => {
  const login = await request(app)
    .post("/api/v1/auth/login")
    .send({
      email: email,
      password: password
    });

  const token = login.body.accessToken;

  const res = await request(app)
    .get("/api/v1/auth/profile")
    .set("Authorization", `Bearer ${token}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.email).toBe(email);
});


});
