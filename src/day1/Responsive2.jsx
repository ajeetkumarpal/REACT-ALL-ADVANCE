function ResponsiveTwo() {
  return (
    <div style={{ 
      fontFamily: "Arial", 
      background: "#f4f4f4", 
      minHeight: "100vh" 
    }}>

      {/* ========== NAVBAR ========== */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "clamp(10px, 3vw, 20px)",           // ← GAP CLAMP
        justifyContent: "space-between",
        alignItems: "center",
        padding: "clamp(10px, 4vw, 20px)",        // ← PADDING CLAMP
        background: "#222",
        color: "white"
      }}>
        <h2 style={{ 
          margin: 0, 
          fontSize: "clamp(18px, 5vw, 28px)"      // ← FONT CLAMP
        }}>
          Admin Panel
        </h2>

        <div style={{ 
          display: "flex", 
          gap: "clamp(8px, 2vw, 15px)",          // ← GAP CLAMP
          flexWrap: "wrap",
          alignItems: "center"
        }}>
          <input 
            placeholder="Search..." 
            style={{ 
              padding: "clamp(6px, 2vw, 10px)",   // ← PADDING CLAMP
              width: "clamp(120px, 40vw, 250px)", // ← WIDTH CLAMP (min,preferred,max)
              borderRadius: "clamp(4px, 1vw, 8px)", // ← BORDER CLAMP
              border: "none",
              outline: "none",
              fontSize: "clamp(12px, 3vw, 14px)"   // ← FONT CLAMP
            }} 
          />
          <button style={{ 
            padding: "clamp(6px, 2vw, 10px) clamp(12px, 4vw, 20px)", // ← PADDING CLAMP
            background: "#444", 
            color: "white", 
            border: "none",
            borderRadius: "clamp(4px, 1vw, 8px)",
            cursor: "pointer",
            fontSize: "clamp(12px, 3vw, 14px)",    // ← FONT CLAMP
            whiteSpace: "nowrap"
          }}>
            Profile
          </button>
        </div>
      </div>

      {/* ========== MAIN LAYOUT ========== */}
      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "clamp(15px, 3vw, 30px)",           // ← GAP CLAMP
        padding: "clamp(15px, 4vw, 30px)",       // ← PADDING CLAMP
        maxWidth: "1400px",
        margin: "0 auto"
      }}>

        {/* ========== SIDEBAR ========== */}
        <div style={{
          flex: "1",
          minWidth: "clamp(180px, 25vw, 250px)",  // ← WIDTH CLAMP
          background: "#fff",
          padding: "clamp(10px, 3vw, 20px)",      // ← PADDING CLAMP
          borderRadius: "clamp(8px, 2vw, 12px)",  // ← BORDER CLAMP
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          height: "fit-content"
        }}>
          <p style={{ 
            padding: "clamp(8px, 2vw, 12px)", 
            margin: 0, 
            cursor: "pointer", 
            borderRadius: "clamp(4px, 1vw, 6px)",
            background: "#f0f0f0",
            fontSize: "clamp(14px, 3vw, 16px)"     // ← FONT CLAMP
          }}>📊 Dashboard</p>
          <p style={{ 
            padding: "clamp(8px, 2vw, 12px)", 
            margin: "clamp(8px, 2vw, 12px) 0 0 0", 
            cursor: "pointer", 
            borderRadius: "clamp(4px, 1vw, 6px)",
            fontSize: "clamp(14px, 3vw, 16px)"     // ← FONT CLAMP
          }}>📦 Orders</p>
          <p style={{ 
            padding: "clamp(8px, 2vw, 12px)", 
            margin: "clamp(8px, 2vw, 12px) 0 0 0", 
            cursor: "pointer", 
            borderRadius: "clamp(4px, 1vw, 6px)",
            fontSize: "clamp(14px, 3vw, 16px)"     // ← FONT CLAMP
          }}>🛍️ Products</p>
          <p style={{ 
            padding: "clamp(8px, 2vw, 12px)", 
            margin: "clamp(8px, 2vw, 12px) 0 0 0", 
            cursor: "pointer", 
            borderRadius: "clamp(4px, 1vw, 6px)",
            fontSize: "clamp(14px, 3vw, 16px)"     // ← FONT CLAMP
          }}>👥 Users</p>
        </div>

        {/* ========== CONTENT ========== */}
        <div style={{
          flex: "4",
          minWidth: "clamp(250px, 60vw, 800px)"    // ← WIDTH CLAMP
        }}>

          {/* ========== STATS CARDS ========== */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(clamp(160px, 25vw, 250px), 1fr))", // ← MINMAX CLAMP
            gap: "clamp(12px, 2vw, 20px)"          // ← GAP CLAMP
          }}>
            <div style={{ 
              background: "#d1c4e9", 
              padding: "clamp(15px, 3vw, 25px)",    // ← PADDING CLAMP
              borderRadius: "clamp(8px, 2vw, 12px)", 
              textAlign: "center", 
              fontWeight: "bold", 
              fontSize: "clamp(16px, 4vw, 20px)"    // ← FONT CLAMP
            }}>
              💰 Sales
              <div style={{ 
                fontSize: "clamp(20px, 5vw, 32px)",  // ← FONT CLAMP
                marginTop: "clamp(5px, 1vw, 10px)"   // ← MARGIN CLAMP
              }}>$12,345</div>
            </div>
            <div style={{ 
              background: "#b2dfdb", 
              padding: "clamp(15px, 3vw, 25px)", 
              borderRadius: "clamp(8px, 2vw, 12px)", 
              textAlign: "center", 
              fontWeight: "bold", 
              fontSize: "clamp(16px, 4vw, 20px)"
            }}>
              👥 Users
              <div style={{ 
                fontSize: "clamp(20px, 5vw, 32px)",
                marginTop: "clamp(5px, 1vw, 10px)"
              }}>1,234</div>
            </div>
            <div style={{ 
              background: "#ffe0b2", 
              padding: "clamp(15px, 3vw, 25px)", 
              borderRadius: "clamp(8px, 2vw, 12px)", 
              textAlign: "center", 
              fontWeight: "bold", 
              fontSize: "clamp(16px, 4vw, 20px)"
            }}>
              📦 Orders
              <div style={{ 
                fontSize: "clamp(20px, 5vw, 32px)",
                marginTop: "clamp(5px, 1vw, 10px)"
              }}>567</div>
            </div>
            <div style={{ 
              background: "#ffcdd2", 
              padding: "clamp(15px, 3vw, 25px)", 
              borderRadius: "clamp(8px, 2vw, 12px)", 
              textAlign: "center", 
              fontWeight: "bold", 
              fontSize: "clamp(16px, 4vw, 20px)"
            }}>
              📈 Profit
              <div style={{ 
                fontSize: "clamp(20px, 5vw, 32px)",
                marginTop: "clamp(5px, 1vw, 10px)"
              }}>$5,678</div>
            </div>
          </div>

          {/* ========== ACTIVITY + FORM ========== */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(clamp(250px, 40vw, 500px), 1fr))", // ← MINMAX CLAMP
            gap: "clamp(15px, 3vw, 25px)",        // ← GAP CLAMP
            marginTop: "clamp(20px, 4vw, 30px)"    // ← MARGIN CLAMP
          }}>

            {/* ACTIVITY LIST */}
            <div style={{
              background: "#fff",
              padding: "clamp(15px, 3vw, 25px)",   // ← PADDING CLAMP
              borderRadius: "clamp(8px, 2vw, 12px)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{ 
                margin: "0 0 clamp(12px, 2vw, 20px) 0", 
                borderBottom: "2px solid #f0f0f0", 
                paddingBottom: "clamp(8px, 2vw, 12px)",
                fontSize: "clamp(18px, 4vw, 22px)"   // ← FONT CLAMP
              }}>📋 Recent Activity</h3>
              <p style={{ 
                padding: "clamp(8px, 2vw, 12px) 0", 
                margin: 0, 
                borderBottom: "1px solid #f0f0f0",
                fontSize: "clamp(14px, 3vw, 16px)"   // ← FONT CLAMP
              }}>✅ User A placed order</p>
              <p style={{ 
                padding: "clamp(8px, 2vw, 12px) 0", 
                margin: 0, 
                borderBottom: "1px solid #f0f0f0",
                fontSize: "clamp(14px, 3vw, 16px)"   // ← FONT CLAMP
              }}>✅ User B signed up</p>
              <p style={{ 
                padding: "clamp(8px, 2vw, 12px) 0", 
                margin: 0,
                fontSize: "clamp(14px, 3vw, 16px)"   // ← FONT CLAMP
              }}>✅ User C updated profile</p>
            </div>

            {/* ADD PRODUCT FORM */}
            <div style={{
              background: "#fff",
              padding: "clamp(15px, 3vw, 25px)",   // ← PADDING CLAMP
              borderRadius: "clamp(8px, 2vw, 12px)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{ 
                margin: "0 0 clamp(12px, 2vw, 20px) 0", 
                borderBottom: "2px solid #f0f0f0", 
                paddingBottom: "clamp(8px, 2vw, 12px)",
                fontSize: "clamp(18px, 4vw, 22px)"   // ← FONT CLAMP
              }}>➕ Add Product</h3>
              
              <input 
                placeholder="Product Name" 
                style={{ 
                  width: "100%", 
                  padding: "clamp(8px, 2vw, 12px)",   // ← PADDING CLAMP
                  marginBottom: "clamp(10px, 2vw, 15px)", // ← MARGIN CLAMP
                  borderRadius: "clamp(4px, 1vw, 8px)",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                  fontSize: "clamp(14px, 3vw, 16px)"   // ← FONT CLAMP
                }} 
              />
              
              <input 
                placeholder="Price" 
                type="number"
                style={{ 
                  width: "100%", 
                  padding: "clamp(8px, 2vw, 12px)",   // ← PADDING CLAMP
                  marginBottom: "clamp(10px, 2vw, 15px)", // ← MARGIN CLAMP
                  borderRadius: "clamp(4px, 1vw, 8px)",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                  fontSize: "clamp(14px, 3vw, 16px)"   // ← FONT CLAMP
                }} 
              />

              <button style={{ 
                width: "100%", 
                padding: "clamp(10px, 2.5vw, 14px)",  // ← PADDING CLAMP
                background: "#222", 
                color: "white",
                border: "none",
                borderRadius: "clamp(4px, 1vw, 8px)",
                cursor: "pointer",
                fontSize: "clamp(14px, 3vw, 16px)",   // ← FONT CLAMP
                fontWeight: "bold"
              }}>
                Add Product
              </button>
            </div>

          </div>

          {/* ========== ORDERS TABLE ========== */}
          <div style={{ 
            marginTop: "clamp(20px, 4vw, 30px)",    // ← MARGIN CLAMP
            background: "#fff", 
            padding: "clamp(15px, 3vw, 25px)",      // ← PADDING CLAMP
            borderRadius: "clamp(8px, 2vw, 12px)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ 
              margin: "0 0 clamp(12px, 2vw, 20px) 0", 
              borderBottom: "2px solid #f0f0f0", 
              paddingBottom: "clamp(8px, 2vw, 12px)",
              fontSize: "clamp(18px, 4vw, 22px)"     // ← FONT CLAMP
            }}>📊 Orders Table</h3>

            <div style={{ overflowX: "auto" }}>
              <table style={{ 
                width: "100%", 
                borderCollapse: "collapse",
                minWidth: "400px"
              }}>
                <thead>
                  <tr style={{ background: "#f8f8f8" }}>
                    <th style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 12px)",  // ← PADDING CLAMP
                      textAlign: "left",
                      fontSize: "clamp(14px, 3vw, 16px)"  // ← FONT CLAMP
                    }}>ID</th>
                    <th style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 12px)",
                      textAlign: "left",
                      fontSize: "clamp(14px, 3vw, 16px)"
                    }}>Product</th>
                    <th style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 12px)",
                      textAlign: "left",
                      fontSize: "clamp(14px, 3vw, 16px)"
                    }}>Customer</th>
                    <th style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 12px)",
                      textAlign: "left",
                      fontSize: "clamp(14px, 3vw, 16px)"
                    }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",  // ← PADDING CLAMP
                      fontSize: "clamp(13px, 2.5vw, 14px)" // ← FONT CLAMP
                    }}>#001</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>iPhone 15</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>John Doe</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      color: "green",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>✅ Delivered</td>
                  </tr>
                  <tr>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>#002</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>MacBook Pro</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>Jane Smith</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      color: "orange",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>⏳ Pending</td>
                  </tr>
                  <tr>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>#003</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>AirPods Pro</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>Mike Johnson</td>
                    <td style={{ 
                      border: "1px solid #ddd", 
                      padding: "clamp(8px, 2vw, 10px)",
                      color: "blue",
                      fontSize: "clamp(13px, 2.5vw, 14px)"
                    }}>🚚 Shipping</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>

      {/* ========== FOOTER ========== */}
      <div style={{
        marginTop: "clamp(30px, 5vw, 50px)",      // ← MARGIN CLAMP
        background: "#222",
        color: "white",
        textAlign: "center",
        padding: "clamp(15px, 3vw, 25px)",        // ← PADDING CLAMP
        fontSize: "clamp(12px, 3vw, 14px)"        // ← FONT CLAMP
      }}>
        © 2024 Admin Panel | All Rights Reserved
      </div>

    </div>
  );
}

export default ResponsiveTwo;