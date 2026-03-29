    function ProfileScreen() {
  return (
    <div style={styles.container}>
      <div style={styles.avatarBox}>
        <div style={styles.avatar}>A</div>
        <h2 style={styles.name}>Alex Johnson</h2>
        <p style={styles.email}>alex@example.com</p>
      </div>
      {['Edit profile', 'Notifications', 'Privacy', 'Log out'].map((item, i) => (
        <div key={i} style={styles.row}>
          <p style={styles.rowText}>{item}</p>
          <span style={styles.arrow}>›</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: '40px 24px' },
  avatarBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 },
  avatar: { width: 80, height: 80, borderRadius: '50%', background: '#6C63FF', color: '#fff', fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  name: { fontSize: 20, fontWeight: '600', margin: '0 0 4px' },
  email: { color: '#888', fontSize: 14, margin: 0 },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #f0f0f0' },
  rowText: { margin: 0, fontSize: 15 },
  arrow: { color: '#ccc', fontSize: 22 }
};

export default ProfileScreen;