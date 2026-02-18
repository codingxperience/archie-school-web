import styles from "./ParentPortalGateway.module.css";

interface ParentPortalGatewayProps {
  portalUrl: string;
}

export function ParentPortalGateway({ portalUrl }: ParentPortalGatewayProps) {
  return (
    <section className={styles.gateway}>
      <h2>Parent Portal Access</h2>
      <p>
        Access attendance, fee statements, progress reports, and school notices through our secure parent portal.
      </p>
      <a href={portalUrl} className="button-primary" target="_blank" rel="noreferrer">
        Open Parent Portal
      </a>
    </section>
  );
}
