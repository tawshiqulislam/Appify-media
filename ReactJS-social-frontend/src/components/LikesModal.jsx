export default function LikesModal({ users = [], onClose }) {
  const safeUsers = Array.isArray(users) ? users : [];

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{
        position: "fixed",
        top: "-50px",
        left: 0,
        width: "100%",
        height: "120vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 1050,
        overflowY: "auto",
    }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Liked by</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body">
            {safeUsers.length === 0 && <p>No likes yet.</p>}

            {safeUsers.map(user => (
              <div key={user.id} className="d-flex align-items-center mb-2">
                <img
                  src={user.avatar || "/assets/images/profile.png"}
                  alt="avatar"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    marginRight: 12
                  }}
                />
                <span>{user.first_name} {user.last_name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
