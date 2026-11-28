import { Link } from "@chakra-ui/react";

import { CONTACT_URL, SITE_NAME } from "@shared/config";

import styles from "./site-footer.module.scss";

interface SiteFooterProps {
  contactLabel: string;
}

export function SiteFooter({ contactLabel }: SiteFooterProps) {
  const year = new Date().getUTCFullYear();

  return (
    <footer className={styles.footer}>
      <small className={styles.copyright}>
        © {year} {SITE_NAME}
      </small>
      <Link className={styles.contact} href={CONTACT_URL}>
        {contactLabel}
      </Link>
    </footer>
  );
}
