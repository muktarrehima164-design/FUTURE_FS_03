function MenuCard({ item }) {
  return (
    <div className="card card-surface h-100 border-0 overflow-hidden menu-card">
      <img
        src={item.image}
        alt={item.name}
        className="card-img-top"
        style={{ height: '220px', objectFit: 'cover' }}
        loading="lazy"
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h5 className="card-title mb-0">{item.name}</h5>
          <span className="fw-bold" style={{ color: 'var(--color-amber)', whiteSpace: 'nowrap' }}>
            {item.price} ETB
          </span>
        </div>
        <p className="text-muted-custom mb-3">{item.description}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="small text-muted-custom">{item.category}</span>
          <span
            className="badge rounded-pill"
            style={{
              backgroundColor: item.available ? '#e8f2e9' : '#f8e8e8',
              color: item.available ? '#4f7a57' : '#b25555'
            }}
          >
            {item.available ? 'Available' : 'Unavailable'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
