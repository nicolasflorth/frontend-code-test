import Link from "next/link";
import Image from "next/image";
import Basket from "../Basket/Basket";
import styles from "./Header.module.scss";

type HeaderProps = {
    basketCount: number;
    showBasket: boolean;
};

export default function Header({ basketCount, showBasket }: HeaderProps) {

    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Image
                    src="/octopus-logo.svg"
                    alt="Octopus Energy"
                    width={140}
                    height={40}
                    priority
                />
            </Link>
            <Basket count={basketCount} show={showBasket} />
        </header>
    );
}
