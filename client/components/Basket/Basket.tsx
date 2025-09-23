import Link from "next/link";
import Image from "next/image";
import styles from "./Basket.module.scss";

type BasketProps = {
    count: number;
    show: boolean;
};

export default function Basket({ count, show }: BasketProps) {

    return (
        <div className={styles.basket}>
            <Link href="/cart" className={styles.cartIcon}>
                <Image
                    src="/basket.svg"
                    alt="Basket"
                    width={24}
                    height={24}
                    priority
                />
            </Link>
            {show && <span className={styles.basketCount} title="Basket items">{count}</span>}
        </div>
    );
}
