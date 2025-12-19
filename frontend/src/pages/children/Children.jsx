import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUserPlus, FaChild } from "react-icons/fa";
import { toast } from "react-toastify";

import Layout from "../../components/layout/Layout";
import { getChildren, addChild } from "../../services/childService";

const Children = () => {
  const [children, setChildren] = useState([]);

  const [form, setForm] = useState({
    fullName: "",
    age: "",
    parentName: "",
    parentPhone: ""
  });

  const loadChildren = async () => {
    const res = await getChildren();
    setChildren(res.data);
  };

  useEffect(() => {
    loadChildren();
  }, []);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.fullName.trim()) {
      toast.error("Child name is required");
      return;
    }

    try {
      await addChild(form);
      toast.success("Child added successfully ✅");
      setForm({
        fullName: "",
        age: "",
        parentName: "",
        parentPhone: ""
      });
      loadChildren();
    } catch (error) {
      toast.error("Failed to add child");
    }
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="mb-4">Children Management</h3>

        {/* Add Child Form */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h5 className="mb-3">
              <FaUserPlus className="me-2" />
              Add New Child
            </h5>

            <form onSubmit={handleAdd} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Child Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  value={form.fullName}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  name="age"
                  className="form-control"
                  value={form.age}
                  onChange={onChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Parent Name</label>
                <input
                  type="text"
                  name="parentName"
                  className="form-control"
                  value={form.parentName}
                  onChange={onChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Parent Phone</label>
                <input
                  type="text"
                  name="parentPhone"
                  className="form-control"
                  value={form.parentPhone}
                  onChange={onChange}
                />
              </div>

              <div className="col-12">
                <button className="btn btn-success">
                  <FaUserPlus className="me-1" /> Add Child
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Children Count */}
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <FaChild size={40} className="text-primary me-3" />
                <div>
                  <h6 className="text-muted mb-1">Total Children</h6>
                  <h3 className="mb-0">{children.length}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Children Table */}
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h5 className="mb-3">Children List</h5>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Parent</th>
                    <th>Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {children.map((child, index) => (
                    <tr key={child._id}>
                      <td>{index + 1}</td>
                      <td>{child.fullName}</td>
                      <td>{child.age || "-"}</td>
                      <td>{child.parentName || "-"}</td>
                      <td>{child.parentPhone || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {children.length === 0 && (
                <p className="text-muted text-center mt-3">
                  No children added yet
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
};

export default Children;
