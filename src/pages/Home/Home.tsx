import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWallet } from "../../wallet/walletContext";
<<<<<<< HEAD
import { useUser } from "../../context/UserContext";
import { FiEdit, FiUser, FiX } from "react-icons/fi";

interface DataItem {
  id: number;
  title: string;
  status: string;
  expanded?: boolean;
}

=======
import { FiUser, FiX } from "react-icons/fi";
import useHome from "../../hooks/useHome";
import "./Home.css";
import useTaco from "../../hooks/useTaco";
import { fromHexString } from "@nucypher/shared";
import { fromBytes } from "@nucypher/taco";
>>>>>>> bb6a033940d6aafe2e0ef007085dab04e02a68b0

const Home: React.FC = () => {
  const { data, activeTab, handleAddClick, handlesetActiveTabClick } = useHome();
  const { signer, provider } = useWallet();
  console.log("this is wallet" ,signer);
  const navigate = useNavigate();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [decryptedMessages, setDecryptedMessages] = useState<Record<number, string>>({});
  const [decrypting, setDecrypting] = useState(false);

  const ritualId = process.env.REACT_APP_TACO_RITUAL_ID as unknown as number;
  const domain = process.env.REACT_APP_TACO_DOMAIN as string;
  const { isInit, decryptDataFromBytes } = useTaco({
    domain,
    provider,
    ritualId,
  });

  if (!isInit || !provider) {
    return <div>Loading...</div>;
  }
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const handleEdit = (id: string) => {
    navigate(`/edit/${id}`);
  };

  const toggleExpand = (index: number, value: string) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
      if (!decryptedMessages[index]) {
        decryptMessage(index, value);
      }
    }
  };

  const decryptMessage = async (index: number, encryptedText: string) => {
    if (!encryptedText || !provider || !signer) return;
    try {
      setDecrypting(true);
      console.log("Decrypting message...");
      const decryptedBytes = await decryptDataFromBytes(
        fromHexString(encryptedText),
        signer
      );
      if (decryptedBytes) {
        const decrypted = fromBytes(decryptedBytes);
        setDecryptedMessages((prev) => ({ ...prev, [index]: decrypted }));
      }
    } catch (e) {
      console.error("Error decrypting:", e);
    } finally {
      setDecrypting(false);
    }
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
<<<<<<< HEAD
      

=======
>>>>>>> bb6a033940d6aafe2e0ef007085dab04e02a68b0
      <div className="tabs-row">
        <button
          className={`tab-button ${activeTab === "mydata" ? "active" : ""}`}
          onClick={() => handlesetActiveTabClick("mydata")}
        >
          My Data
        </button>
        <button
          className={`tab-button ${activeTab === "shared" ? "active" : ""}`}
          onClick={() => handlesetActiveTabClick("shared")}
        >
          Shared With Me
        </button>
      </div>

      <div className="tab-content">
<<<<<<< HEAD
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
=======
        <div className="data-list">
          {data.length > 0 ? (
            data.map((item, i) => (
              <div
                key={i}
                className="data-item"
                onClick={() => toggleExpand(i, item.value)}
              >
                <p className="item-title">{item.key}</p>
                <p
                  className="item-status"
                  data-status={
                    item.sharedWith.length > 0 ? "Shared" : "Private"
                  }
                >
                  {item.sharedWith.length > 0 ? "Shared" : "Private"}
                </p>
                {expandedIndex === i && (
                  <div className="expanded-box">
                    <p className="password-text">
                      Password:{" "}
                      {decrypting ? (
                        <span className="decrypting-animation">
                          Decrypting
                          <span className="dots">
                            <span>.</span>
                            <span>.</span>
                            <span>.</span>
                          </span>
                        </span>
                      ) : (
                        decryptedMessages[i] || "Failed to decrypt"
                      )}
                    </p>
>>>>>>> bb6a033940d6aafe2e0ef007085dab04e02a68b0

                    <div className="button-group">
                      <button
                        className="copy-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (decryptedMessages[i])
                            handleCopy(decryptedMessages[i]);
                        }}
                      >
                        Copy
                      </button>
                      <button
                        className="edit-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(item.id);
                        }}
                      >
                        Edit
                      </button>
                    </div>
                    {item.sharedWith.length > 0 && (
                      <div className="shared-section">
                        {" "}
                        <h4 className="shared-title">Shared With:</h4>
                        <div className="shared-users">
                          {item.sharedWith.map((user, index) => (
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
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="no-data-message">No data available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
