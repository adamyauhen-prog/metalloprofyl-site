import { asset } from "@/lib/paths";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <p>© 2018 ООО &quot;ГлубокоеМеталлоПрофиль&quot;.</p>
        <div className="social" aria-label="Социальные сети">
          <img src={asset("/images/social-vk.png")} alt="ВКонтакте" width={28} height={28} />
          <img src={asset("/images/social-facebook.png")} alt="Facebook" width={28} height={28} />
          <img src={asset("/images/social-linkedin.png")} alt="LinkedIn" width={28} height={28} />
        </div>
      </footer>
      <div className="bottom-photo" aria-hidden="true" />
    </>
  );
}
