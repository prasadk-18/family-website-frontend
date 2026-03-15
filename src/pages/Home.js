import { useEffect, useState } from "react";
import { getMembers } from "../services/api";
import MemberCard from "../components/MemberCard";

function Home() {

  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getMembers()
      .then(res => {
        setMembers(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load members:", err);
        setLoading(false);
      });

  }, []);

  const filteredMembers = members.filter(member =>
    member?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1 className="page-title">Family Members</h1>

      {/* SEARCH BAR */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search family members..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LOADING STATE */}
      {loading && (
        <p>Loading members...</p>
      )}

      {/* MEMBERS GRID */}
      {!loading && (
        <div className="members-grid">

          {filteredMembers.length === 0 && (
            <p>No members found.</p>
          )}

          {filteredMembers.map(member => (
            <MemberCard
              key={member.id}
              member={member}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Home;