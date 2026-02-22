import Navigation from './Navigation';

const Layout = ({ children }) => {
    return (
        <>
            <Navigation />
            <main className="container" style={{ flex: 1 }}>
                {children}
            </main>
            <footer style={{
                padding: 'var(--space-xl) 0',
                textAlign: 'center',
                borderTop: '1px solid var(--border-color)',
                marginTop: 'var(--space-xl)',
                fontSize: '12px',
                color: 'var(--text-secondary)'
            }}>
                <div className="container">
                    &copy; 2026 Job Notification Tracker. KodNest Premium. v1.1.0
                </div>
            </footer>
        </>
    );
};

export default Layout;
