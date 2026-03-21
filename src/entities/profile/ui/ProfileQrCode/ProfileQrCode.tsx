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

  const profilePath = `/profile/${profile?.id}`;
  const profileURL = `${window.location.origin}${profilePath}`;

  return (
    <div className={styles.container}>
      <div className={styles.qrCodeContainer}>
        <QRCode value={profileURL} size={128} />
      </div>

      <Link to={profilePath} className={styles.showCardButton}>
        <ExternalLink className={styles.buttonIcon} />
        <span>Показать визитку</span>
      </Link>
    </div>
  );
};
