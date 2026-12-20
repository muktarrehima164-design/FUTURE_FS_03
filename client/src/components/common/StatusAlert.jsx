function StatusAlert({ status }) {
  if (!status?.message) return null;

  const type = status.type === 'success' ? 'success' : 'danger';

  return (
    <div className={`alert alert-${type}`} role="alert">
      {status.message}
    </div>
  );
}

export default StatusAlert;
