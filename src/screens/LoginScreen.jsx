function LoginScreen() {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Welcome back</h2>
      <input style={styles.input} placeholder="Email" type="email" />
      <input style={styles.input} placeholder="Password" type="password" />
      <button style={styles.button}>Log in</button>
      <p style={styles.link}>Don't have an account? Sign up</p>
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', padding: '40px 24px', height: '100%' },
  title: { fontSize: 26, fontWeight: '600', marginBottom: 32 },
  input: { padding: '14px 16px', marginBottom: 16, borderRadius: 10, border: '1px solid #ddd', fontSize: 16 },
  button: { padding: '14px', background: '#6C63FF', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: '600', cursor: 'pointer' },
  link: { textAlign: 'center', marginTop: 20, color: '#6C63FF', fontSize: 14 }
};

export default LoginScreen;