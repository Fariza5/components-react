function Menu({ links }) {
  const menuItems = links || ["Home", "Courses", "About", "Contact"];

  return (
    <nav>
      <ul style={{
        listStyleType: 'none',
        padding: 0,
        display: 'flex',
        gap: '20px',
        backgroundColor: '#eee',
        padding: '10px',
        borderRadius: '5px'
      }}>
        {menuItems.map((link, index) => (
          <li key={index}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Menu;
