function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function InquiryRows({ rows, onStatusChange }) {
  if (!rows.length) {
    return <p className="text-muted-custom mb-0">No inquiries yet.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-sm align-middle mb-0">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Message</th>
            <th>Received</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <strong>{row.fullName}</strong><br />
                <a href={`tel:${row.phone}`}>{row.phone}</a>
              </td>
              <td style={{ maxWidth: '360px' }}>{row.message}</td>
              <td>{formatDate(row.createdAt)}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={row.status}
                  onChange={(e) => onStatusChange(row.id, e.target.value)}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReservationRows({ rows, onStatusChange }) {
  if (!rows.length) {
    return <p className="text-muted-custom mb-0">No reservations yet.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-sm align-middle mb-0">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Date/Time</th>
            <th>Party</th>
            <th>Note</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <strong>{row.fullName}</strong><br />
                <a href={`tel:${row.phone}`}>{row.phone}</a>
              </td>
              <td>{row.date} · {row.time}</td>
              <td>{row.partySize}</td>
              <td style={{ maxWidth: '240px' }}>{row.note || '—'}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={row.status}
                  onChange={(e) => onStatusChange(row.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RequestTable({ type, rows, onStatusChange }) {
  return (
    <div className="card-surface p-4 h-100">
      <h5 className="mb-3">{type === 'inquiries' ? 'Recent Inquiries' : 'Recent Reservations'}</h5>
      {type === 'inquiries' ? (
        <InquiryRows rows={rows} onStatusChange={onStatusChange} />
      ) : (
        <ReservationRows rows={rows} onStatusChange={onStatusChange} />
      )}
    </div>
  );
}

export default RequestTable;
