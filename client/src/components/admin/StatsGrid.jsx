function StatsGrid({ stats }) {
  const cards = [
    { label: 'New Inquiries', value: stats?.newInquiries ?? '—' },
    { label: 'Pending Reservations', value: stats?.pendingReservations ?? '—' },
    { label: 'Menu Items', value: stats?.menuItems ?? '—' },
    { label: 'Available Items', value: stats?.availableItems ?? '—' }
  ];

  return (
    <div className="row g-3 mb-4">
      {cards.map((card) => (
        <div className="col-6 col-lg-3" key={card.label}>
          <div className="card-surface p-4 h-100">
            <p className="text-muted-custom mb-1">{card.label}</p>
            <h3 className="mb-0">{card.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsGrid;
