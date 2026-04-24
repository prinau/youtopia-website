import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from './_back_button.module.css';

import button from '../../../public/icons/arrow_left_dark.svg'

export default function BackButton() {
  const router = useRouter();

  // create a variable that checks if the current page is the homepage
  const isHome = router.pathname === "/";

  if (!isHome) {
    return (
      <Link href="/">
        {/* <button type="button" className={styles.back_button}>
          ←
        </button> */}
        <input type='image' src={button.src} alt='back_button' className={styles.back_button}/>
      </Link>
    )
  }
}