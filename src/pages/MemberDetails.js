import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMember, updateMember } from "../services/api";

function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    getMember(id).then(res => {
      setMember(res.data);
      setFormData(res.data); // populate form data for editing
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMember(id, formData).then(res => {
      setMember(res.data);
      setIsEditing(false);
    });
  };

  return (
    <div className="container">

      <div className="member-details-card">

        {isEditing ? (
          // EDIT FORM
          <form className="edit-form" onSubmit={handleSubmit}>
            {/* Profile Picture */}
            <div className="form-item">
              <label>Photo URL</label>
              <input
                type="text"
                name="photoUrl"
                value={formData.photoUrl || ""}
                onChange={handleChange}
              />
            </div>

            {/* Name */}
            <div className="form-item">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
              />
            </div>

            {/* Age */}
            <div className="form-item">
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={formData.age || ""}
                onChange={handleChange}
              />
            </div>

            {/* Phone */}
            <div className="form-item">
              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone || ""}
                onChange={handleChange}
              />
            </div>

            {/* Blood Group */}
            <div className="form-item">
              <label>Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                value={formData.bloodGroup || ""}
                onChange={handleChange}
              />
            </div>

            {/* Additional Info */}
            <div className="form-item">
              <label>Additional Info</label>
              <textarea
                name="additionalInfo"
                value={formData.additionalInfo || ""}
                onChange={handleChange}
              />
            </div>

            {/* Form Buttons */}
            <div className="form-buttons">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          // DISPLAY MEMBER DETAILS
          <>
            {/* Profile Picture */}
            <img
              className="details-photo"
              src={member.photoUrl || "/default-profile.png"}
              alt={member.name || "Member"}
            />

            {/* Name */}
            <h2 className="details-name">{member.name?.toUpperCase()}</h2>

            {/* Details Grid */}
            <div className="details-grid">
              <div className="details-item">
                <span>DOB</span>
                <p>{member.dob || "-"}</p>
              </div>
              <div className="details-item">
                <span>Age</span>
                <p>{member.age || "-"}</p>
              </div>
              <div className="details-item">
                <span>Phone</span>
                <p>{member.phone || "-"}</p>
              </div>
              <div className="details-item">
                <span>Blood Group</span>
                <p>{member.bloodGroup || "-"}</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="details-extra">
              <span>Additional Info</span>
              <p>{member.additionalInfo || "No additional info provided."}</p>
            </div>

            {/* Edit Button */}
            <br></br>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              ✏️Edit Details
            </button>
          </>
        )}
      </div>

    </div>
  );
}

export default MemberDetails;