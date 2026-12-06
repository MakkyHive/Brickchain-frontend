
import { useState } from "react";

const API_URL = `${import.meta.env.VITE_API_URL}/properties`;

function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    property_value: "",
    total_units: "",
    unit_price: "",
    available_units: "",
    status: "active",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (image) {
      data.append("image", image);
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(API_URL, {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to add property."
        );
      }

      setMessage("Property added successfully!");

      setFormData({
        title: "",
        description: "",
        location: "",
        property_value: "",
        total_units: "",
        unit_price: "",
        available_units: "",
        status: "active",
      });

      setImage(null);
      event.target.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="add-property-page">
      <h1>Add a Property</h1>
      <p>Enter the property details and upload an image.</p>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Property title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Property description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          name="property_value"
          type="number"
          placeholder="Property value"
          value={formData.property_value}
          onChange={handleChange}
          required
        />

        <input
          name="total_units"
          type="number"
          placeholder="Total units"
          value={formData.total_units}
          onChange={handleChange}
          required
        />

        <input
          name="unit_price"
          type="number"
          placeholder="Price per unit"
          value={formData.unit_price}
          onChange={handleChange}
          required
        />

        <input
          name="available_units"
          type="number"
          placeholder="Available units"
          value={formData.available_units}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <label>Property image</label>

        <input
          type="file"
          accept="image/*"
          onChange={(event) =>
            setImage(event.target.files[0])
          }
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding property..." : "Add Property"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </main>
  );
}

export default AddProperty;
