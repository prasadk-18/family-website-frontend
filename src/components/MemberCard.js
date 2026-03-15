import { useNavigate } from "react-router-dom";

function MemberCard({ member }) {

  const navigate = useNavigate();

  const handleClick = () => {
    if (!member?.id) return;
    navigate(`/member/${member.id}`);
  };

  return (

    <div className="member-card" onClick={handleClick}>

      <img
        src={member.photoUrl || "https://www.vecteezy.com/vector-art/26434417-default-avatar-profile-icon-vector-of-social-media-user-photo"}
        alt={member.name}
        className="member-photo"
      />

      <div className="member-info">

  <h3>👤 {member.name || "Unknown"}</h3>

  <p>🎂 DOB: {member.dob || "-"}</p>

  <p>📞 Phone: {member.phone || "N/A"}</p>

  <p>🩸 Blood: {member.bloodGroup || "-"}</p>

      </div>

    </div>

  );
}

export default MemberCard;