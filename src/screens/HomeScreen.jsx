function HomeScreen() {
  const items = ['Morning run', 'Team standup', 'Grocery shopping', 'Read for 30 mins'];
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Good morning, Alex 👋</h2>
      <div style={styles.card}>
        <p style={styles.cardText}>You have 4 tasks today</p>
      </div>
      {items.map((item, i) => (
        <div key={i} style={styles.item}>
          <span style={styles.dot} />
          <p style={styles.itemText}>{item}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: '40px 24px' },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 20 },
  card: { background: '#6C63FF', borderRadius: 14, padding: '20px', marginBottom: 24 },
  cardText: { color: '#fff', fontSize: 16, margin: 0 },
  item: { display: 'flex', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f0f0f0' },
  dot: { width: 10, height: 10, borderRadius: '50%', background: '#6C63FF', marginRight: 14, flexShrink: 0 },
  itemText: { margin: 0, fontSize: 15 }
};

export default HomeScreen;