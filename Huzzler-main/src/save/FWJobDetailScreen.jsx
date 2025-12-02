import React, { useState } from "react";
import { IoCalendarOutline, IoLocationOutline, IoPeopleOutline, IoTimeOutline, IoCloseOutline } from "react-icons/io5";
import save from '../assets/save2.png';
import saved from '../assets/save.png';
import share from '../assets/share.png';
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function ProjectDetailsModel() {

  const [isSaved, setIsSaved] = useState(false);  // 🔥 FIXED
  const navigate = useNavigate();


  return (
    <div
      style={{
        width: "100%",
        height: "130vh",
        background: "#ffffff88",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backdropFilter: "blur(10px)",
        padding: "0px",
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          marginTop: "-140px",
          width: "100%",
          maxWidth: "1100px",
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          padding: "38px 32px",
          position: "relative",
          overflowX: "hidden",
        }}
      >
        {/* SAVE / SAVED ICONS */}
        <div style={{ display: "flex", gap: 18, alignItems: "center", marginLeft: "970px" }}>

          {!isSaved ? (
            <img
              src={save}
              alt="save"
              style={{ width: 24, height: 24, cursor: "pointer" }}
              onClick={() => setIsSaved(true)}
            />
          ) : (
            <img
              src={saved}
              alt="saved"
              style={{ width: 24, height: 24, cursor: "pointer" }}
              onClick={() => setIsSaved(false)}
            />
          )}

          <img
            src={share}
            alt="share"
            style={{ width: 24, height: 24, cursor: "pointer" }}
          />

          <IoCloseOutline
            onClick={() => navigate("/freelance-dashboard/freelancermyworks")}
            size={26}
            color="#444"
            style={{ cursor: "pointer" }}
          />
        </div>


        {/* Title + Applied Badge */}
        <div
          style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: 36, marginTop: "-10px", fontWeight: 400, color: "#111" }}>
            ZUNTRA DIGITAL PVT
          </h1>

          <div
            style={{
              background: "#E1FFC2",
              padding: "6px 15px",
              borderRadius: "100px",
              fontSize: 16,
              color: "#67CC44",
              fontWeight: 400,
              whiteSpace: "nowrap", // 🔥 avoids text stretch
            }}
          >
            Applied
          </div>
        </div>

        <p style={{ marginTop: -6, fontSize: 20, fontWeight: 400, color: "#777" }}>
          UIUX Designer
        </p>

        {/* Budget - Timeline - Location */}
        <div
          style={{
            display: "flex",
            marginTop: 20,
            gap: 35,
            alignItems: "center",
            flexWrap: "wrap",   // 🔥 prevents overflow
          }}
        >
          <div>
            <p style={{ color: "#666", fontSize: 14 }}>Budget</p>
            <p style={{ fontSize: 15, fontWeight: 600 }}>₹1000 - ₹6000</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <IoCalendarOutline size={18} color="#444" style={{ marginTop: "30px" }} />
            <div>
              <p style={{ fontSize: 14, color: "#666" }}>Timeline</p>
              <p style={{ fontSize: 15, fontWeight: 600 }}>2 - 3 weeks</p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <IoLocationOutline size={18} color="#444" style={{ marginTop: "30px" }} />
            <div>
              <p style={{ fontSize: 14, color: "#666" }}>Location</p>
              <p style={{ fontSize: 15, fontWeight: 600 }}>Remote</p>
            </div>
          </div>
        </div>

        {/* Applicants & Days */}
        <div
          style={{
            marginTop: 15,
            display: "flex",
            gap: 25,
            color: "#555",
            fontSize: 14,
            flexWrap: "wrap",   // 🔥 overflow fix
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <IoPeopleOutline />
            <span>10 Applicants</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <IoTimeOutline />
            <span>5 days ago</span>
          </div>
        </div>

        {/* Skills */}
        <h3 style={{ marginTop: 25, marginBottom: 10, fontSize: 20, color: "#0A0A0A" }}>
          Skills Required
        </h3>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            "UI Design",
            "Web Design",
            "UX",
            "Figma",
            "Visual Design",
            "Interactive Design",
            "Adobe XD",
          ].map((s, i) => (
            <div
              key={i}
              style={{
                background: "#FFF7A6",  // 🔥 fixed invalid color "FFF085B2"
                padding: "6px 14px",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 400,
                color: "#000",
                whiteSpace: "nowrap", // 🔥 no overflow
              }}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Description */}
        <h3 style={{ marginTop: 25, marginBottom: 10, fontSize: 20, color: "#0A0A0A" }}>
          Project Description
        </h3>

        <p style={{ fontSize: 15, lineHeight: "22px", color: "#444" }}>
          We are seeking an experienced UI/UX designer to create modern...
        </p>

        <p
          style={{ marginTop: 12, fontSize: 16, fontWeight: 400, color: "#0A0A0A" }}
        >
          **Project Requirements:**
        </p>

        <ul style={{ marginTop: 10, fontSize: 15, color: "#444", lineHeight: "24px" }}>
          <li>Modern and clean design aesthetic</li>
          <li>Mobile-first approach (iOS and Android)</li>
          <li>Interactive prototypes</li>
          <li>Design system/component library</li>
          <li>User flow diagrams</li>
          <li>Responsive layouts</li>
        </ul>

        {/* Delete Button */}
        <div style={{ marginTop: 35 }}>
          <button
            style={{
              width: "100%",
              padding: "14px 0",
              background: "#9810FAE5",
              borderRadius: 18,
              border: "none",
              color: "#fff",
              fontSize: 18,
              cursor: "pointer",
            }}
          >
            Delete Request
          </button>
        </div>
      </div>
    </div>
  );
}
