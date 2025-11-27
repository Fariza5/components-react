function PrimaryButton({ label, type = 'primary' }) {
  const styles = {
    primary: {
      backgroundColor: '#007bff',
      color: 'white',
    },
    secondary: {
      backgroundColor: '#6c757d',
      color: 'white',
    }
  };

  return (
    <button style={{ ...styles[type], margin: '5px' }}>
      {label}
    </button>
  );
}

export default PrimaryButton;
