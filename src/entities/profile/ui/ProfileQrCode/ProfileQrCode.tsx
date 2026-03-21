// логика qr кода для профиля
import type { FC } from "react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { QRCode } from "react-qr-code";
import { useGetProfileQuery } from "@/entities/profile/model/queries";
import styles from "./styles.module.scss";

export const ProfileQrCode: FC = () => {
  const { data: profile } = useGetProfileQuery();

  const profileURL = `${window.location.origin}/profile/${profile?.id}`;

  return (
    <div className={styles["qrCodeContainer"]}>
      <QRCode value={profileURL} size={128} />
    </div>
  );
};
