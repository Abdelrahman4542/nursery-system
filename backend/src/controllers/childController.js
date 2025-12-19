import Child from "../models/Child.js";

export const addChild = async (req, res) => {
  try {
    const child = await Child.create(req.body);
    res.status(201).json(child);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getChildren = async (req, res) => {
  const children = await Child.find();
  res.json(children);
};

export const updateChild = async (req, res) => {
  const child = await Child.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(child);
};

export const deleteChild = async (req, res) => {
  await Child.findByIdAndDelete(req.params.id);
  res.json({ message: "Child deleted" });
};
