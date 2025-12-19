import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "../models/Admin.js";

dotenv.config();

const admins = [
  {
    username: "admin",
    email: "admin@nursery.com",
    password: "123456"
  },
  {
    username: "hasnaa",
    email: "hasnaa@nursery.com",
    password: "147258369"
  }
];

const seedAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const admin of admins) {
      const exists = await Admin.findOne({ email: admin.email });
      if (!exists) {
        const hashedPassword = await bcrypt.hash(admin.password, 10);
        await Admin.create({
          username: admin.username,
          email: admin.email,
          password: hashedPassword,
          role: "admin"
        });
        console.log(`Admin ${admin.email} created`);
      } else {
        console.log(`Admin ${admin.email} already exists`);
      }
    }

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmins();
