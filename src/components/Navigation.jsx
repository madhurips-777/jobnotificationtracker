import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Saved', path: '/saved' },
        { name: 'Digest', path: '/digest' },
        { name: 'Settings', path: '/settings' },
        { name: 'Proof', path: '/proof' },
        { name: 'Test', path: '/jt/07-test' },
        { name: 'Ship', path: '/jt/08-ship' },
    ];

    return (
        <nav style={{
            padding: 'var(--space-m) 0',
            borderBottom: '1px solid var(--border-color)',
            marginBottom: 'var(--space-l)'
        }}>
            <div className="container flex-center gap-m">
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '14px',
                            fontWeight: location.pathname === link.path ? '600' : '400',
                            color: location.pathname === link.path ? 'var(--accent-color)' : 'var(--text-secondary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em'
                        }}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default Navigation;
