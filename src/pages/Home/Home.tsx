import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { useWallet } from "../../wallet/walletContext";
import { useUser } from "../../context/UserContext";
import { FiEdit, FiUser, FiX } from "react-icons/fi";

interface DataItem {
  id: number;
  title: string;
  status: string;
  expanded?: boolean;
}


const Home: React.FC = () => {
  const { signer   } = useWallet();
  console.log("this wallet for user", signer);

  const myDataList: DataItem[] = [
    { id: 1, title: "Facebook Pass", status: "Private" },
    { id: 2, title: "Gmail Password", status: "Private" },
  ];

  const sharedDataList: DataItem[] = [
    { id: 3, title: "ID", status: "Shared by Joe" },
    { id: 4, title: "Netflix Login", status: "Shared by Amy" },
  ];

  const [activeTab, setActiveTab] = useState<string>("mydata");
  const navigate = useNavigate();

  const handleAddClick = (): void => {
    navigate("/add");
  };

  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };
  

  return (
    <div className="home-container">
      <div className="test">
              {/* ========= For Test ========== */}
      <button className="add-button" onClick={() => navigate("/encyptyingg")}>
      For Encyptying Test
        </button>
      {/* ========= For Test ========== */}
      </div>

      <div className="top-bar">
        <button className="add-button" onClick={handleAddClick}>
          + Add
        </button>
        
      </div>
      

      <div className="tabs-row">
        <button
          className={`tab-button ${activeTab === "mydata" ? "active" : ""}`}
          onClick={() => setActiveTab("mydata")}
        >
          My Data
        </button>
        <button
          className={`tab-button ${activeTab === "shared" ? "active" : ""}`}
          onClick={() => setActiveTab("shared")}
        >
          Shared With Me
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "mydata" && (
          <div className="data-list">
          {(activeTab === "mydata" ? myDataList : sharedDataList).map((item) => (
            <div 
              key={item.id} 
              className={`data-item ${expandedId === item.id ? 'expanded' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              <div className="item-main">
                <p className="item-title">{item.title}</p>
                <p className="item-status" data-status={item.status}>
                  {item.status}
                </p>
              </div>
              {expandedId === item.id && (
                <div className="item-hidden-content">
                  <div className="hidden-content-inner">
                    <label>Password:</label>
                    <div className="password-field">••••••••</div>
                    <div>
                    <button 
                      className="copy-button"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      Copy
                    </button>
                    <button
        className="edit-button"
        onClick={(e) => {
          e.stopPropagation();

        }}
      >
        <FiEdit className="edit-icon" />
        Edit
      </button>
      <div className="shared-section">
  <h4 className="shared-title">Shared With:</h4>
  <div className="shared-users">
    {['John Doe', 'Jane Smith', 'Mike Johnson'].map((user, index) => (
      <div className="shared-user" key={index}>
        <FiUser className="user-icon" />
        <span>{user}</span>
        <FiX 
          className="remove-icon" 
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
      </div>
    ))}
  </div>
</div>
                    </div>
                    
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        )}

        {activeTab === "shared" && (
          <div className="data-list">
            {sharedDataList.map((item) => (
              <div key={item.id} className="data-item">
                <p className="item-title">{item.title}</p>
                <p className="item-status" data-status={item.status}>
                  {item.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;