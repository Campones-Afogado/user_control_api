import express from "express";
import {PrismaClient} from "@prisma/client";

const prisma = new PrismaClient();

const app = express();
const users = [];

app.use(express.json());

app.post("/users", async (req, res) => {
  await prisma.user.create({
    data: {
      name: req.body.name,
      age: req.body.age,
      email: req.body.email,
      hobby: req.body.hobby
    }
  }).then(() => {
    res.status(201).json({ message: "User created successfully" });
  });
  res.status(201).json({ message: "User created successfully" });
});

app.put("/users/:id", async (req, res) => {
  await prisma.user.update({
    where: {
      id: req.params.id
    },
    data: {
      name: req.body.name,
      age: req.body.age,
      email: req.body.email,
      hobby: req.body.hobby
    }
  }).then(() => {
    res.status(201).json({ message: "User updated successfully" });
  });
  res.status(201).json({ message: "User created successfully" });
});

app.get("/users", async (req, res) => {
  let users;

  if (req.query.name) {
    users = await prisma.user.findMany({
      where: {
        name: req.query.name
      }
    });
  } else {
    users = await prisma.user.findMany();
  }

  res.status(200).json(users);
});

app.delete("/users/:id", async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id
    }
  }).then(() => {
    res.status(200).json({ message: "User deleted successfully" });
  });
});

app.listen(3000);
