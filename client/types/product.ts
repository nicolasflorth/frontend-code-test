export type Product = {
	id: string;
	name: string;
	subtitle: string;
	price: string;
	description: string;
	image: string;
	specs: Record<string, string>;
};

export type ProductProps = {
	product: Product;
};