import Link from "next/link";

interface NavLinkProps {
    href: string;
    className?: string;
    children: React.ReactNode;
}

interface NavLinksProps {
    nagivationLinks: { name: string; href: string }[];
    className?: string;
    renderLink: (link: { name: string; href: string }) => React.ReactNode;
}

export const NavLinks = ({ nagivationLinks, renderLink, className }: NavLinksProps) => {
    return (
        <nav>
            <ul className={`books:flex books:space-x-4 ${className || ''}`}>
                {nagivationLinks.map((link) => (
                    <li key={link.name}>
                        {renderLink(link)}
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export const NavLink = ({ href, className, children }: NavLinkProps) => {
    return (
        <Link href={href} className={`books:text-gray-800 books:hover:text-gray-600 books:dark:text-white books:dark:hover:text-gray-300 ${className || ''}`}>
            {children}
        </Link>
    )
}