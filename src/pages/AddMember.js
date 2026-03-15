import { useState } from "react";
import { addMember } from "../services/api";

function AddMember() {
  const [member, setMember] = useState({
    name: "",
    dob: "",
    age: "",
    phone: "",
    bloodGroup: "",
    photoUrl: "",
    additionalInfo: ""
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setMember({ ...member, [name]: name === "age" ? parseInt(value) : value });
  };

  // handle file input
  const handleFileChange = (e) => {
    setPhotoFile(e.target.files[0]);
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      let photoUrl = member.photoUrl;

      if (photoFile) {
        setUploading(true);

        const formData = new FormData();
        formData.append("file", photoFile);
        formData.append("upload_preset", "family"); // your unsigned preset

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dpbgjctwq/image/upload",
          { method: "POST", body: formData }
        );

        const data = await res.json();
        photoUrl = data.secure_url;
        setUploading(false);
      }

      // Send member + photoUrl to backend
      const res = await addMember({ ...member, photoUrl });
      console.log("Saved:", res.data);
      alert("Member added successfully!");

      // Reset form
      setMember({
        name: "",
        dob: "",
        age: "",
        phone: "",
        bloodGroup: "",
        photoUrl: "",
        additionalInfo: ""
      });
      setPhotoFile(null);
    } catch (err) {
      console.error("Error saving member:", err);
      setUploading(false);
      alert("Failed to add member. Check console for details.");
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Add Family Member</h1>

      <div className="form-container">
        <form onSubmit={submit}>

          {["name","dob","age","phone","bloodGroup"].map((field) => (
            <div className="form-group" key={field}>
              <label>{field.replace(/([A-Z])/g, " $1").toUpperCase()}</label>
              <input
                type={field === "dob" ? "date" : field === "age" ? "number" : "text"}
                name={field}
                value={member[field]}
                onChange={handleChange}
                placeholder={`Enter ${field.replace(/([A-Z])/g, " $1").toLowerCase()}`}
                required={field === "name"}
              />
            </div>
          ))}

          <div className="form-group">
            <label>ADDITIONAL INFO</label>
            <textarea
              name="additionalInfo"
              value={member.additionalInfo}
              onChange={handleChange}
              placeholder="Enter any additional info (occupation,study...)"
            ></textarea>
          </div>

          <div className="form-group">
            <label>PHOTO</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
            {photoFile && (
              <img
                src={URL.createObjectURL(photoFile)}
                alt="Preview"
                style={{ width: 120, height: 120, borderRadius: "50%", marginTop: "10px" }}
              />
            )}
          </div>

          <button type="submit" className="primary-btn" disabled={uploading}>
            {uploading ? "Uploading..." : "Add Member"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddMember;