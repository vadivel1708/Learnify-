// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Profile = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const stored = localStorage.getItem('currentUser');
//     if (!stored) {
//       navigate('/login');
//       return;
//     }
//     setUser(JSON.parse(stored));
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     window.dispatchEvent(new Event('authChange'));
//     navigate('/');
//   };

//   if (!user) return null;

//   return (
//     <div style={{ maxWidth: '500px', margin: '80px auto', padding: '30px', borderRadius: '10px', background: '#f9f9f9' }}>
//       <h2>My Profile</h2>
//       <p><strong>Username:</strong> {user.userName}</p>
//       <p><strong>Email/Mobile:</strong> {user.mailOrMobile}</p>
//       <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
//         Logout
//       </button>
//     </div>
//   );
// };

// export default Profile;




import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = ({onLogout}) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('currentUser');
    if (!stored) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(stored));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    window.dispatchEvent(new Event('authChange'));
    navigate('/');
  };

  if (!user) return null;

  const initials = user.userName
    ? user.userName.trim().slice(0, 2).toUpperCase()
    : '??';

  // Derive a stable pseudo "member ID" from the username
  const memberId = user.userName
    ? String(
        Array.from(user.userName).reduce((acc, ch) => acc + ch.charCodeAt(0), 0) * 37
      ).slice(-6)
    : '000000';

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        background: '#F6F5F2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: '#FFFFFF',
          borderRadius: '18px',
          overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(27,27,31,0.10)',
          border: '1px solid #E8E5DE',
        }}
      >
        {/* Top wordmark strip */}
        <div
          style={{
            padding: '18px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px dashed #D8D3C8',
          }}
        >
          <span
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              fontSize: '16px',
              letterSpacing: '0.5px',
              color: '#1B1B1F',
            }}
          >
            Learnify
          </span>
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: '12px',
              color: '#8A8578',
            }}
          >
            Member Card
          </span>
        </div>

        {/* Main body: photo + details */}
        <div style={{ display: 'flex', padding: '28px' }}>
          {/* Avatar block */}
          <div
            style={{
              width: '88px',
              height: '88px',
              flexShrink: 0,
              borderRadius: '12px',
              background: '#EDEBFB',
              border: '1px solid #DDD8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Georgia, serif',
              fontSize: '28px',
              fontWeight: 700,
              color: '#4F46E5',
            }}
          >
            {initials}
          </div>

          {/* Details */}
          <div style={{ marginLeft: '22px', flex: 1 }}>
            <h2
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: '24px',
                fontWeight: 700,
                color: '#1B1B1F',
                margin: '0 0 4px',
              }}
            >
              {user.userName}
            </h2>
            <p
              style={{
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontSize: '13px',
                color: '#8A8578',
                margin: '0 0 16px',
              }}
            >
              {user.mailOrMobile}
            </p>

            <div
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                borderRadius: '5px',
                background: '#EDEBFB',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.5px',
                color: '#4F46E5',
              }}
            >
              ACTIVE LEARNER
            </div>
          </div>
        </div>

        {/* Ticket-stub divider with cutout circles */}
        <div style={{ position: 'relative', margin: '0 28px' }}>
          <div
            style={{
              borderTop: '1px dashed #D8D3C8',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '-40px',
              top: '-10px',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#F6F5F2',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: '-40px',
              top: '-10px',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#F6F5F2',
            }}
          />
        </div>

        {/* Bottom: member ID + logout */}
        <div
          style={{
            padding: '20px 28px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontSize: '10px',
                letterSpacing: '1px',
                color: '#B4AFA2',
                marginBottom: '2px',
              }}
            >
              MEMBER ID
            </div>
            <div
              style={{
                fontFamily: '"Courier New", monospace',
                fontSize: '14px',
                letterSpacing: '2px',
                color: '#1B1B1F',
              }}
            >
              LF-{memberId}
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid #1B1B1F',
              background: 'transparent',
              color: '#1B1B1F',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;