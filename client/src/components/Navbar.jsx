const Navbar = () => {
  return (
    <div style={{ height: '60px', backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', width: '100%' }}>
      <h3 style={{ margin: 0, color: '#333' }}>Welcome Back! 👋</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <span style={{ backgroundColor: '#eef2f3', padding: '5px 10px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>💻 Developer Mode</span>
      </div>
    </div>
  );
};

export default Navbar;