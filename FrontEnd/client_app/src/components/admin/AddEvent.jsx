import React, { useState } from "react";
import axios from "axios";
import AdminHeader from "./AdminHeader";

const AddEvent = () => {
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
  });
  const [items, setItems] = useState([{ name: "", priority: "", itemLink: "", image: null }]);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index, e) => {
    const newItems = [...items];
    const { name, value, files } = e.target;
    newItems[index][name] = files ? files[0] : value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { name: "", priority: "", itemLink: "", image: null }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("category", form.category);
    formData.append("description", form.description);

    items.forEach((item, index) => {
      formData.append(`items[${index}][name]`, item.name);
      formData.append(`items[${index}][priority]`, item.priority);
      formData.append(`items[${index}][itemLink]`, item.itemLink);
      if (item.image) {
        formData.append(`items[${index}][image]`, item.image);
      }
    });

    try {
      const res = await axios.post("http://localhost:4000/admin/events", formData);
      console.log("✅ Success:", res.data);
      alert("Event added!");
    } catch (error) {
      console.error("❌ Error submitting:", error);
    }
  };

  return (
    <div className="container mt-5">
      <AdminHeader/>
      <h2 className="mb-4" style={{marginTop:"70px"}}>Add New Event</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          {/* <label className="form-label">Event Name</label>
         <input className="form-control" name="name" value={form.name} onChange={handleFormChange} placeholder="Event Name" /> */}

          <select className="form-select" aria-label="Default select example" name="category" value={form.category} onChange={handleFormChange}>
            <option value="">Select Category</option>
            <option value="wedding">Wedding</option>
            <option value="conference">Conference</option>
            <option value="party">Party</option>
            
            <option value="concert">Concert</option>
            <option value="camping">Camping</option>
            <option value="puja">Puja</option>
            <option value="fashion show">Fashion Show</option>
            <option value="conference">Conference</option>
            


          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Event Name</label>
          <input className="form-control" name="name" value={form.name} onChange={handleFormChange} placeholder="Event Name" />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" name="description" value={form.description} onChange={handleFormChange} placeholder="Description" rows="3" />
        </div>

        <h4 className="mt-4">Items</h4>
        {items.map((item, index) => (
          <div key={index} className="border rounded p-3 mb-3">
            <div className="mb-2">
              <label className="form-label">Item Name</label>
              <input className="form-control" name="name" value={item.name} onChange={(e) => handleItemChange(index, e)} placeholder="Item Name" />
            </div>

            <div className="mb-2">
              <label className="form-label">Priority</label>
              <input className="form-control" name="priority" value={item.priority} onChange={(e) => handleItemChange(index, e)} placeholder="Priority" />
            </div>

            <div className="mb-2">
              <label className="form-label">Item Link</label>
              <input className="form-control" name="itemLink" value={item.itemLink} onChange={(e) => handleItemChange(index, e)} placeholder="Item Link" />
            </div>

            <div className="mb-2">
              <label className="form-label">Image</label>
              <input className="form-control" type="file" name="image" onChange={(e) => handleItemChange(index, e)} />
            </div>
          </div>
        ))}

        <div className="mb-3">
          <button type="button" className="btn btn-outline-primary me-2" onClick={addItem}>
            Add Another Item
          </button>
          <button type="submit" className="btn btn-success">
            Submit Event
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEvent;
