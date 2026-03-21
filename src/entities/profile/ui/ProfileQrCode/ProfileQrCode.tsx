// логика qr кода для профиля
import type { FC } from "react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { QRCode } from "react-qr-code";
import { Link } from "@tanstack/react-router";
import { useGetProfileQuery } from "@/entities/profile/model/queries";
import styles from "./styles.module.scss";
import { ExternalLink } from "lucide-react";

export const ProfileQrCode: FC = () => {
  const { data: profile } = useGetProfileQuery();

  const visitCardPath = `/auth/visit-card/${profile?.id}`;
  const visitCardURL = `${window.location.origin}${visitCardPath}`;

  return (
    <div className={styles.container}>
      <div className={styles.qrCodeContainer}>
        <QRCode value={visitCardURL} size={128} />
      </div>

      <Link to={visitCardPath} className={styles.showCardButton}>
        <ExternalLink className={styles.buttonIcon} />
        <span>Показать визитку</span>
      </Link>
    </div>
  );
};
