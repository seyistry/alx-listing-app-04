export interface ButtonProps {
	label: string;
	onClick?: () => void;
	disabled?: boolean;
	type?: 'button' | 'submit' | 'reset';
	className?: string;
}

export interface CardProps {
	title: string;
	description?: string;
	imageUrl?: string;
	onClick?: () => void;
	className?: string;
	children?: React.ReactNode;
}

export interface PropertyProps {
    name:     string;
    address:  Address;
    rating:   number;
    category: string[];
    price:    number;
    offers:   Offers;
    image:    string;
    discount: string;
}

export interface Address {
    state:   string;
    city:    string;
    country: string;
}

export interface Offers {
    bed:       string;
    shower:    string;
    occupants: string;
}