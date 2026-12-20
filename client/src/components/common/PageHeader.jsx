function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}

export default PageHeader;
